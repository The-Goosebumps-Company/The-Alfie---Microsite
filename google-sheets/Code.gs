/**
 * The Bench → Google Sheet.
 *
 * Paste this whole file into the sheet's Apps Script editor (Extensions → Apps Script),
 * run `setup` once, then deploy it as a web app (see google-sheets/README.md).
 *
 * Every sign-up from the microsite arrives here. The script checks it again (never trust the
 * browser), refuses duplicate emails, hands out the next Reserve No. and adds one row.
 * It answers in the same shape as the site's own /api/register, so the site needs no other
 * changes.
 */

const TAB = 'The Bench';
const TIME_ZONE = 'Africa/Johannesburg';
const FIRST_RESERVE = 500; // the first guest is Reserve No. 0500
const MIN_AGE = 18;

const HEADERS = [
  'Joined (SAST)',
  'Reserve No.',
  'First name',
  'Surname',
  'Email',
  'Mobile',
  'Date of birth',
  'Age at sign-up',
  'Sports',
  'Fan type',
  'Email updates',
  'SMS updates',
  'Privacy agreed',
  'Consent wording version',
  'Source',
  'QR / box',
];
const COL = { reserve: 2, firstName: 3, surname: 4, email: 5 }; // 1-based

// The four fan types the form offers (keys as the site sends them).
const FAN_TYPES = {
  passionate: 'The Die-Hard',
  connoisseur: 'The Good-Life Fan',
  social: 'The Organiser',
  uninitiated: 'Here for the Vibe',
};

const NAME = /^[\p{L}\p{M}][\p{L}\p{M}' .\-’]{0,59}$/u;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE = /^\+[1-9][0-9]{6,14}$/;
const TAG = /^[a-z0-9_-]{1,40}$/i;

/** Run once from the editor: creates the tab, headers and formatting. Safe to run again. */
function setup() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(TAB);
  if (!sheet) {
    const first = ss.getSheets()[0];
    // Reuse the blank starter tab rather than leaving an empty "Sheet1" behind.
    sheet = ss.getSheets().length === 1 && first.getLastRow() === 0 ? first.setName(TAB) : ss.insertSheet(TAB);
  }
  sheet.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]).setFontWeight('bold').setBackground('#003a2a').setFontColor('#ffffff');
  sheet.setFrozenRows(1);
  // Plain text everywhere, so numbers like 0500 and +27… are kept exactly as written.
  sheet.getRange(2, 1, sheet.getMaxRows() - 1, HEADERS.length).setNumberFormat('@');
  sheet.autoResizeColumns(1, HEADERS.length);
  const props = PropertiesService.getScriptProperties();
  if (!props.getProperty('NEXT_RESERVE')) props.setProperty('NEXT_RESERVE', String(FIRST_RESERVE));
}

/** Opening the web-app address in a browser shows this: a quick "is it live?" check. */
function doGet() {
  return json({ ok: true, service: 'The Bench' });
}

function doPost(e) {
  let body;
  try {
    body = JSON.parse(e.postData.contents);
  } catch (err) {
    return json({ ok: false, error: 'server' });
  }
  if (!body || typeof body !== 'object') return json({ ok: false, error: 'server' });

  // Honeypot: people never see this field, bots fill it in.
  if (body.website) return json({ ok: false, error: 'server' });

  const check = clean(body);
  if (check.age) return json({ ok: false, error: 'age' });
  if (check.errors) return json({ ok: false, errors: check.errors });
  const d = check.data;

  // One sign-up at a time, so two people can never get the same Reserve No.
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(20000);
  } catch (err) {
    return json({ ok: false, error: 'server' });
  }
  try {
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(TAB);
    if (!sheet) return json({ ok: false, error: 'server' });

    // Already on The Bench? Only hand back the number if the name matches too, so typing
    // someone else's email doesn't reveal their name or number.
    const found = sheet.getRange(2, COL.email, Math.max(sheet.getLastRow() - 1, 1), 1)
      .createTextFinder(d.email).matchEntireCell(true).findNext();
    if (found) {
      const row = sheet.getRange(found.getRow(), 1, 1, HEADERS.length).getDisplayValues()[0];
      const match = same(row[COL.firstName - 1], d.firstName) && same(row[COL.surname - 1], d.surname);
      return json({ ok: true, existing: true, reserve: match ? { number: row[COL.reserve - 1], firstName: row[COL.firstName - 1] } : null });
    }

    const props = PropertiesService.getScriptProperties();
    const n = Number(props.getProperty('NEXT_RESERVE') || FIRST_RESERVE);
    props.setProperty('NEXT_RESERVE', String(n + 1));
    const reserve = String(n).padStart(4, '0');

    // Written as plain text, so 0500 keeps its zeros and +27… isn't turned into a number.
    const row = [
      Utilities.formatDate(new Date(), TIME_ZONE, 'yyyy-MM-dd HH:mm:ss'),
      reserve,
      d.firstName,
      d.surname,
      d.email,
      d.mobile,
      d.dateOfBirth,
      String(d.age),
      d.sports.join(', '),
      d.fanType,
      d.emailOptIn ? 'Yes' : 'No',
      d.smsOptIn ? 'Yes' : 'No',
      'Yes',
      d.consentTextVersion,
      d.source,
      d.box,
    ];
    const target = sheet.getRange(sheet.getLastRow() + 1, 1, 1, row.length);
    target.setNumberFormat('@');
    target.setValues([row]);

    return json({ ok: true, existing: false, reserve: { number: reserve, firstName: d.firstName } });
  } finally {
    lock.releaseLock();
  }
}

/** The same rules as the site's own form check (src/lib/validate.ts), run again here. */
function clean(b) {
  const errors = {};
  const tidy = (v) => (typeof v === 'string' ? v.trim().replace(/\s+/g, ' ') : '');

  const firstName = tidy(b.firstName);
  const surname = tidy(b.surname);
  if (!firstName) errors.firstName = 'required';
  else if (!NAME.test(firstName)) errors.firstName = 'name';
  if (!surname) errors.surname = 'required';
  else if (!NAME.test(surname)) errors.surname = 'name';

  const email = typeof b.email === 'string' ? b.email.trim().toLowerCase() : '';
  if (!email) errors.email = 'required';
  else if (email.length > 254 || !EMAIL.test(email) || safe(email) !== email) errors.email = 'email';

  const mobile = typeof b.mobile === 'string' && b.mobile ? b.mobile.trim() : '';
  if (mobile && !PHONE.test(mobile)) errors.mobile = 'mobile';

  const smsOptIn = b.smsOptIn === true;
  if (smsOptIn && !mobile) errors.smsOptIn = 'smsMobile';
  if (b.privacyAccepted !== true) errors.privacyAccepted = 'consent';

  // Age: the date of birth from the age gate, checked again here.
  const dob = typeof b.dateOfBirth === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(b.dateOfBirth) ? b.dateOfBirth : '';
  const age = dob ? ageOn(dob) : -1;
  if (age < MIN_AGE || age > 120) return { age: true };

  if (Object.keys(errors).length) return { errors };

  const sports = (Array.isArray(b.sports) ? b.sports : [])
    .filter((s) => typeof s === 'string')
    .map((s) => safe(s.trim()).trim().slice(0, 30))
    .filter(Boolean)
    .slice(0, 12);
  const fanType = FAN_TYPES[b.fanType] || '';
  const tag = (v, fallback) => (typeof v === 'string' && TAG.test(v) ? v.toLowerCase() : fallback);

  return {
    data: {
      firstName, surname, email, mobile, dateOfBirth: dob, age, sports, fanType,
      emailOptIn: b.emailOptIn === true,
      smsOptIn,
      consentTextVersion: typeof b.consentTextVersion === 'string' ? b.consentTextVersion.slice(0, 40) : '',
      source: tag(b.src, 'direct'),
      box: tag(b.box, ''),
    },
  };
}

function ageOn(isoDob) {
  const today = Utilities.formatDate(new Date(), TIME_ZONE, 'yyyy-MM-dd').split('-').map(Number);
  const [y, m, d] = isoDob.split('-').map(Number);
  let age = today[0] - y;
  if (today[1] < m || (today[1] === m && today[2] < d)) age -= 1;
  return age;
}

function same(a, b) {
  return String(a).toLowerCase() === String(b).toLowerCase();
}

/** Stops anything a guest types from being read as a spreadsheet formula. */
function safe(v) {
  return String(v == null ? '' : v).replace(/^[=+\-@\t\r]+/, '');
}

function json(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
