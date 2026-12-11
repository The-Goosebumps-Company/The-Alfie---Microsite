# The Bench → Google Sheet

Every sign-up on the microsite is saved as a row in the Google Sheet
**"The Alfie - Microsite responses"**. A small Apps Script attached to the sheet
(`Code.gs` in this folder) receives each sign-up, checks it again, refuses duplicate
emails, hands out the next Reserve No. (starting at 0500) and adds the row.

## One-time setup (about 10 minutes, in the company Google account)

1. Open the sheet, then **Extensions → Apps Script**.
2. Delete everything in the editor, paste in the whole of `Code.gs`, and click **Save**.
3. In the function menu at the top, choose **`setup`** and click **Run**.
   Google asks you to authorise the script the first time: choose your account, then
   **Advanced → Go to (project name) → Allow**. This is your own script asking to edit your
   own sheet.
   The tab is renamed **The Bench** and the column headers appear.
4. Click **Deploy → New deployment**. Click the gear next to "Select type", choose **Web app**:
   - Description: `The Bench`
   - Execute as: **Me**
   - Who has access: **Anyone**
   Then click **Deploy** and copy the **Web app URL** (it ends in `/exec`).
5. Send that URL to the developer. It goes in `sheetsUrl` in `src/config.ts`; once pushed, the
   live site saves every sign-up and the "Preview" banner disappears.

"Anyone" only means the site's visitors can *send* a sign-up to the script. Nobody can read the
sheet through it. Only people the sheet itself is shared with can see the data.

## Changing the script later

Paste the new code, then **Deploy → Manage deployments → ✏️ Edit → Version: New version →
Deploy**. Editing this way keeps the same URL, so the site doesn't need changing.
(**New deployment** would create a different URL.)

## Good practice (POPIA)

- Share the sheet only with the people who need the guest list. Never "Anyone with the link".
- Don't copy the data into other files or chats. Download as Excel only when needed
  (**File → Download → Microsoft Excel**) and delete the download afterwards.
- If a guest asks to be removed, delete their row.

## Tracking where guests come from

Add `?src=` and `?box=` to the QR or link, e.g.
`…/The-Alfie---Microsite/?src=wrap&box=window-1`. They appear in the **Source** and
**QR / box** columns. Without them, Source shows `direct`.
