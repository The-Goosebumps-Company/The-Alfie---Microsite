import { Placeholder } from "@/components/Placeholder";
import { config } from "@/config";

export const metadata = { title: "Privacy Policy · The Alfie" };

// DRAFT privacy notice for The Bench, structured around POPIA section 18 (what a person must be
// told when their information is collected). Needs legal sign-off and the TBC items filled in
// before launch: the responsible party, the Information Officer, and who data is shared with.
export default function Privacy() {
  const h = "mt-8 font-heading text-[18px] uppercase tracking-[0.08em] text-white";
  return (
    <Placeholder title="Privacy Policy">
      <p className="text-[13px] text-mint">Draft for review. Not yet final.</p>

      <h2 className={h}>Who we are</h2>
      <p>
        {config.responsibleParty} (TBC: registered company name and address) is the responsible party for the
        information you give us on The Bench. Our Information Officer can be reached at {config.privacyEmail}.
      </p>

      <h2 className={h}>What we collect</h2>
      <p>
        Your name, email address, date of birth (to confirm you’re 18 or older), and, if you choose to give them,
        your mobile number, the sports you follow and what kind of fan you are. We also record when you joined, where
        you found The Bench, and which updates you agreed to receive.
      </p>

      <h2 className={h}>Why we use it</h2>
      <p>
        To keep your place on The Bench, contact you if you’re called up to book, and understand who our guests are.
        If you ticked Email or SMS, we’ll also send you news, updates and first access to bookings on that channel.
      </p>

      <h2 className={h}>Who sees it</h2>
      <p>
        The Alfie team and the service providers who host and send our messages, under agreements that keep it
        confidential. (TBC: whether Marble Hospitality Group, G&amp;G The Goosebumps Company or Heineken receive any
        information, and for what.) We never sell your information.
      </p>

      <h2 className={h}>How long we keep it</h2>
      <p>For as long as The Bench runs, or until you ask us to delete it. (TBC: retention period.)</p>

      <h2 className={h}>Your rights</h2>
      <p>
        You can ask to see, correct or delete your information, withdraw your consent, or unsubscribe at any time
        by using the link in any message or emailing {config.privacyEmail}. You may also complain to the Information
        Regulator of South Africa (inforegulator.org.za).
      </p>
    </Placeholder>
  );
}
