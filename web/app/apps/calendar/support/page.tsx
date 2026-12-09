import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Support | NISHIKI Calendar",
  description:
    "Help for NISHIKI Calendar: calendar access, timeline views, events, and calendar settings.",
};

export default function CalendarSupport() {
  return (
    <div className="legal">
      <header className="legal-top">
        <div className="legal-wrap">
          <Link href="/" className="legal-home">← NISHIKI CRAFT</Link>
        </div>
      </header>

      <main className="legal-main legal-wrap">
        <div className="legal-eyebrow">NISHIKI CALENDAR · SUPPORT</div>
        <h1>NISHIKI Calendar Support</h1>
        <p className="legal-intro">
          NISHIKI Calendar lets you view and manage events saved in your iPhone
          calendars using day, week, and month timelines. Events are saved to a
          calendar available on your iPhone.
        </p>

        <article>
          <section>
            <h2>Getting started</h2>
            <p>
              NISHIKI Calendar asks for calendar access when you save an event
              or open calendar settings. This permission is needed to display
              and save events. Choose <strong>Allow</strong> to use the
              calendars available on your iPhone.
            </p>
            <p>
              The app can still launch if you do not allow access, but events
              will not be displayed or saved. To enable access later, tap the
              <strong> Open Settings</strong> button shown in the app, then turn
              on calendar access for NISHIKI Calendar in iPhone Settings.
            </p>
          </section>

          <section>
            <h2>Switching views and moving through dates</h2>
            <p>NISHIKI Calendar has three views:</p>
            <ul>
              <li><strong>Day:</strong> review events for one day.</li>
              <li><strong>Week:</strong> review events for a week. The first day of the week follows your iPhone calendar settings.</li>
              <li><strong>Month:</strong> see dates on a monthly calendar. Select a date to open that day.</li>
            </ul>
            <p>
              Tap one of the three markers at the right edge of the screen, or
              drag them up or down, to switch views. You can also pinch on the
              timeline to move to an adjacent view.
            </p>
            <p>
              Swipe up or down on the timeline to move through dates. When
              today is off screen, a <strong>Now</strong> button appears in the
              header. Tap it to return to today.
            </p>
          </section>

          <section>
            <h2>Adding an event</h2>
            <p>
              Tap an empty date or a displayed <strong>+</strong> button to open
              the input card. Set the event details, then tap <strong>Add</strong>
              to save. You can also confirm with the keyboard&rsquo;s Done key.
              Tapping outside the card saves it if a title has been entered; if
              the title is empty, the card closes without saving.
            </p>
            <ul>
              <li><strong>Title:</strong> enter a name for the event. A title is required.</li>
              <li><strong>Notes:</strong> add extra details. Web links in notes appear as links on the card and can be opened.</li>
              <li><strong>Date:</strong> choose a date with the date picker.</li>
              <li><strong>Time:</strong> choose <strong>Time</strong>, then set the hour and minute. Minutes are set in 15-minute increments.</li>
              <li><strong>All-day event:</strong> choose <strong>All day</strong>. You can set an all-day event across multiple dates.</li>
              <li><strong>Repeat:</strong> choose daily, weekly, monthly, or yearly, then set an end date or choose <strong>Never</strong>.</li>
              <li><strong>Calendar:</strong> when more than one editable calendar is available, choose one at the top of the card. The iPhone default calendar is selected initially.</li>
            </ul>
            <h3>Event duration</h3>
            <p>
              The current input card does not have a field for an end time or
              duration for timed events. All-day events can span multiple days.
            </p>
          </section>

          <section>
            <h2>Editing an event</h2>
            <p>
              Tap an event to open its details or editing card, depending on
              the selection and the current view. In week and month views, you
              may first need to select the date with the event and then move to
              the day view.
            </p>
            <p>
              In the editing card, you can change the title, notes, date, time,
              all-day setting, repeat schedule, and destination calendar. Tap
              <strong> Save</strong> to save your changes.
            </p>
            <p>When saving a repeating event, choose how much of the series to update:</p>
            <ul>
              <li><strong>Save this event:</strong> change only the selected event.</li>
              <li><strong>Save all future events:</strong> change the selected event and future events in the series.</li>
            </ul>
            <p>
              Changes to the repeat schedule or destination calendar apply to
              that event and future events in the series.
            </p>
          </section>

          <section>
            <h2>Deleting and undoing an event</h2>
            <p>
              Delete an event with the trash button in its editing card. After
              deleting a single event, <strong>Return</strong> appears at the
              bottom of the screen for about three seconds. Tap it during that
              time to undo the deletion.
            </p>
            <p>
              When deleting a repeating event, choose whether to delete only
              this event or this event and future events. Deleting this event
              and future events cannot be undone with the in-app
              <strong> Return</strong> action.
            </p>
          </section>

          <section>
            <h2>Showing and managing calendars</h2>
            <p>
              Tap the filter button in the header to open calendar settings.
              You can show or hide calendars individually, or use
              <strong> All calendars</strong> to show or hide them together.
            </p>
            <p>
              Depending on the available accounts and calendars, you may be able
              to add calendars or change their names and colors, or delete
              them. Deleting a subscribed calendar unsubscribes from it. Use
              Apple Calendar to configure sharing for supported calendars;
              sharing availability depends on the account and calendar.
            </p>
            <p>
              Calendar colors are settings used by other calendar apps.
              NISHIKI Calendar&rsquo;s timeline is monochrome.
            </p>
          </section>

          <section>
            <h2>If events are not showing</h2>
            <ol>
              <li>Check that calendar access for NISHIKI Calendar is enabled in iPhone Settings.</li>
              <li>Check that the calendar you want to see is enabled in the app&rsquo;s filter settings.</li>
              <li>Check that the event appears in the iPhone Calendar app.</li>
              <li>If you use an account such as iCloud or Google, check that sync is enabled for that account.</li>
            </ol>
            <p>
              NISHIKI Calendar reads events through the iPhone calendar system.
              Account sync follows the settings of your iPhone and the calendar
              service you use.
            </p>
          </section>

          <section>
            <h2>Data and privacy</h2>
            <p>
              The app does not use a dedicated server to store events, analytics
              SDKs, or crash reporting tools. It uses Apple EventKit to read and
              write events to the iPhone calendar you choose.
            </p>
            <p>
              If you sync calendars through an account such as iCloud or Google,
              that sync follows the account&rsquo;s settings. See the
              <Link href="/apps/calendar/privacy-policy"> NISHIKI Calendar Privacy Policy</Link>
              for information about personal information and data handling.
            </p>
          </section>

          <section>
            <h2>Compatibility and features</h2>
            <ul>
              <li>iOS 17 or later</li>
              <li>iPhone</li>
              <li>Portrait orientation</li>
              <li>Japanese and English</li>
            </ul>
            <p>
              Search, notifications, widgets, and screens for iPad or Apple
              Watch are not supported. You also cannot manage event invitations
              or RSVP in the app.
            </p>
          </section>

          <section>
            <h2>Contact support</h2>
            <p>
              For questions or bug reports, email{" "}
              <a href="mailto:hello@nishikicraft.com?subject=NISHIKI%20Calendar%20%E2%80%94%20Support">
                hello@nishikicraft.com
              </a>.
            </p>
            <p>
              Include what happened, the steps you took, your iOS version, and
              the app version. Please do not send personal information such as
              event titles or notes.
            </p>
          </section>
        </article>
        <p><Link href="/apps/calendar/privacy-policy">NISHIKI Calendar Privacy Policy</Link></p>
      </main>

      <footer className="legal-footer">
        <div className="legal-wrap">© 2026 NISHIKI CRAFT</div>
      </footer>
    </div>
  );
}
