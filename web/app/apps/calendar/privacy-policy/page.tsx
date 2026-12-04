import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy | NISHIKI Calendar",
  description:
    "How NISHIKI Calendar accesses and handles calendar events on your iPhone.",
};

export default function CalendarPrivacyPolicy() {
  return (
    <div className="legal">
      <header className="legal-top">
        <div className="legal-wrap">
          <Link href="/" className="legal-home">← NISHIKI CRAFT</Link>
        </div>
      </header>
      <main className="legal-main legal-wrap">
        <div className="legal-eyebrow">NISHIKI CALENDAR · PRIVACY</div>
        <h1>Privacy Policy</h1>
        <p className="legal-intro">
          This policy explains how NISHIKI Calendar accesses and handles
          calendar information on your iPhone.
        </p>

        <article>
          <section>
            <h2>1. Calendar information accessed by the app</h2>
            <p>
              NISHIKI Calendar requests full calendar access to read and write
              events in calendars available on your iPhone using Apple EventKit.
              The app handles event titles, notes, dates and times, all-day
              status, and repeat settings to display and edit events. It also
              handles calendar names, account or source names, calendar
              identifiers, and colors to display, filter, and manage calendars.
            </p>
            <p>
              Calendar access is requested when you save an event or open
              calendar settings. It is required to display and save events. You
              can revoke or change access in iPhone Settings at any time.
            </p>
          </section>
          <section>
            <h2>2. How calendar information is used</h2>
            <p>
              Calendar information is used to display your timelines and to add,
              edit, or delete events in the calendar you select. Events are
              saved to calendars on your iPhone, including calendars provided
              by accounts configured on the device.
            </p>
          </section>
          <section>
            <h2>3. On-device settings, storage, and deletion</h2>
            <p>
              The app stores your last-used view and the identifiers of
              calendars you choose to hide in local settings on your device.
              These settings are separate from event details.
            </p>
            <p>
              Deleting NISHIKI Calendar removes its local settings from the
              device. Copies included in device backups may be handled according
              to your backup settings and the relevant service&rsquo;s policies.
            </p>
            <p>
              Event details are read and written through EventKit to the
              calendars on your iPhone. NISHIKI Calendar does not operate a
              separate event database or server. Events remain in the calendar
              where they are saved and can be edited or deleted in NISHIKI
              Calendar or another calendar app with access to that calendar.
            </p>
          </section>
          <section>
            <h2>4. Calendar accounts and syncing</h2>
            <p>
              If your iPhone calendar is connected to a service such as iCloud
              or Google, that service may sync calendar information according
              to your account settings and the service provider&rsquo;s
              policies. NISHIKI Calendar does not control that syncing.
            </p>
          </section>
          <section>
            <h2>5. Third-party services, analytics, and crash reporting</h2>
            <p>
              NISHIKI Calendar does not integrate third-party analytics or
              crash-reporting SDKs. The app does not send event details to a
              NISHIKI CRAFT server. If you use calendar accounts such as iCloud
              or Google, those providers handle syncing under their own
              settings and privacy policies.
            </p>
          </section>
          <section>
            <h2>6. Withdrawing access and managing your data</h2>
            <p>
              You can revoke calendar access at any time in iPhone Settings.
              You can edit or delete events in NISHIKI Calendar or in another
              app that has access to the calendar where they are saved.
            </p>
            <p>
              Local settings are stored on your device and are not kept in a
              NISHIKI CRAFT server. Calendar events are retained or deleted
              according to the settings of the calendar and account where they
              are stored.
            </p>
          </section>
          <section>
            <h2>7. Changes to this policy</h2>
            <p>
              This policy may be updated to reflect changes in applicable laws
              or in the app. Updates will be posted on this page.
            </p>
          </section>
          <section>
            <h2>8. Operator and contact</h2>
            <p>Operated by NISHIKI CRAFT.</p>
            <p>
              For questions, email{" "}
              <a href="mailto:hello@nishikicraft.com">hello@nishikicraft.com</a>.
            </p>
          </section>
        </article>

        <p className="legal-updated">Effective date: December 4, 2026</p>
        <p><Link href="/apps/calendar/support">NISHIKI Calendar Support</Link></p>
      </main>
      <footer className="legal-footer">
        <div className="legal-wrap">© 2026 NISHIKI CRAFT</div>
      </footer>
    </div>
  );
}
