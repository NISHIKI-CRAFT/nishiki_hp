import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Support | NISHIKI TIMEFLOW",
  description:
    "Help for NISHIKI TIMEFLOW: calendar access, events, widgets, appearance, and supported devices.",
};

export default function TimeflowSupport() {
  return (
    <div className="legal">
      <header className="legal-top">
        <div className="legal-wrap">
          <Link href="/" className="legal-home">← NISHIKI CRAFT</Link>
        </div>
      </header>

      <main className="legal-main legal-wrap">
        <div className="legal-eyebrow">NISHIKI TIMEFLOW · SUPPORT</div>
        <h1>NISHIKI TIMEFLOW Support</h1>
        <p className="legal-intro">
          NISHIKI TIMEFLOW lets you view and manage your existing calendars
          on a continuous timeline. Events are saved to the calendar you choose
          in Apple Calendar on your iPhone or iPad.
        </p>

        <article>
          <section>
            <h2>Getting started</h2>
            <p>
              NISHIKI TIMEFLOW asks for calendar access when you save an event
              or open calendar settings. This permission is needed to display
              and save events. Choose <strong>Allow</strong> to use the
              calendars available on your device.
            </p>
            <p>
              The app can still launch if you do not allow access, but events
              will not be displayed or saved. To enable access later, tap the
              <strong> Open Settings</strong> button shown in the app, then turn
              on calendar access for NISHIKI TIMEFLOW in Settings.
            </p>
          </section>

          <section>
            <h2>Using TIMEFLOW</h2>
            <p>
              Open the top-right menu and choose <strong>User Guide</strong>
              for illustrated instructions on navigating the timeline, adding
              and editing events, managing calendars, and adding widgets.
            </p>
            <p>
              To add an event, tap an empty area in the day view or the
              displayed <strong>+</strong> button. Tap an existing event to
              edit it. When you are finished, tap the checkmark
              <strong> Save</strong> button in the editor. Dismissing the
              keyboard does not save the event.
            </p>
            <p>
              The editor requires an event title. Timed events use a start
              time without a separate end-time field. All-day events can span
              multiple days. For recurring events, choose the applicable
              series scope before saving or deleting.
            </p>
          </section>

          <section>
            <h2>Showing and managing calendars</h2>
            <p>
              Open <strong>Calendar Settings</strong> from the top-right menu
              to choose which calendars appear and which day starts the week.
              Calendar sharing and account sync are managed through Apple
              Calendar and your calendar account settings.
            </p>
          </section>

          <section>
            <h2>Widgets</h2>
            <p>
              Touch and hold the Home Screen, open the widget gallery, and
              search for TIMEFLOW. Choose a layout to see today&rsquo;s events,
              what&rsquo;s next, or the month ahead. If events are missing,
              first check that they are visible in TIMEFLOW and that calendar
              access is enabled.
            </p>
          </section>

          <section>
            <h2>Appearance</h2>
            <p>
              Open <strong>Appearance</strong> from the top-right menu and
              choose Light, Dark, or System to follow your device&rsquo;s
              appearance setting.
            </p>
          </section>

          <section>
            <h2>If events are not showing</h2>
            <ol>
              <li>Check that calendar access for NISHIKI TIMEFLOW is enabled in Settings.</li>
              <li>Check that the calendar you want to see is enabled in the app&rsquo;s Calendar Settings.</li>
              <li>Check that the event appears in the Apple Calendar app.</li>
              <li>If you use an account such as iCloud or Google, check that sync is enabled for that account.</li>
            </ol>
            <p>
              NISHIKI TIMEFLOW reads events through Apple&rsquo;s calendar system.
              Account sync follows the settings of your device and the calendar
              service you use.
            </p>
          </section>

          <section>
            <h2>Data and privacy</h2>
            <p>
              The app does not use a dedicated server to store events, analytics
              SDKs, or crash reporting tools. It uses Apple EventKit to read and
              write events to the calendar you choose.
            </p>
            <p>
              If you sync calendars through an account such as iCloud or Google,
              that sync follows the account&rsquo;s settings. See the
              <Link href="/apps/timeflow/privacy-policy"> NISHIKI TIMEFLOW Privacy Policy</Link>
              for information about personal information and data handling.
            </p>
          </section>

          <section>
            <h2>Compatibility and features</h2>
            <ul>
              <li>iPhone with iOS 17 or later</li>
              <li>iPad with iPadOS 17 or later</li>
              <li>Adaptive two-pane layout on iPad and iPhone Duo when sufficient screen width is available</li>
              <li>Home Screen widgets and Light, Dark, and System appearance settings</li>
            </ul>
            <p>
              TIMEFLOW does not offer a dedicated Apple Watch app. Manage
              calendar invitations and RSVPs in Apple Calendar.
            </p>
          </section>

          <section>
            <h2>Contact support</h2>
            <p>
              For questions or bug reports, email{" "}
              <a href="mailto:hello@nishikicraft.com?subject=NISHIKI%20TIMEFLOW%20%E2%80%94%20Support">
                hello@nishikicraft.com
              </a>.
            </p>
            <p>
              Include what happened, the steps you took, your device and iOS or iPadOS version, and
              the app version. Please do not send personal information such as
              event titles or notes.
            </p>
          </section>
        </article>
        <p><Link href="/apps/timeflow/privacy-policy">NISHIKI TIMEFLOW Privacy Policy</Link></p>
      </main>

      <footer className="legal-footer">
        <div className="legal-wrap">© 2026 NISHIKI CRAFT</div>
      </footer>
    </div>
  );
}
