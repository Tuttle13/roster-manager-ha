## 0.7.5
- Every flying shift now starts with a sign-on period in the calendar. If the roster has a report time (Rpt), it is used as before; if it has none, the flight event begins 60 min before the first departure instead of at departure, so the duty never looks shorter than it is.
- International duties sign on 90 min before instead: any duty with a sector to or from NAN (Nadi) or DPS (Bali), including one further along the day (MEL→SYD→NAN).
- Settings → Calendars now has "Sign-on (min)", "International sign-on (min)" and "International ports", so the 60/90 times and the port list are yours to change. The assumed sign-on is labelled "(assumed …)" in the event description; real roster times are never overwritten.
- Automatic and manual sync use the same rule. Note: the first sync after updating rewrites the start of existing flight events that had no report time.
- Overnight duties stay one event: a duty that runs past midnight is a single calendar event even when Sabre lists the sectors after midnight under the next roster day. Sectors only merge while the duty is still open (no sign-off yet, no new report time), they chain on at the same airport, there's no layover in between, and the whole duty still fits inside 14 hours — a later duty that doesn't meet that starts its own event.
- PDO duty codes now always land on the VA Days Off calendar. They used to slip into VA Ground whenever Sabre's description for the code tripped another rule.
- The automatic Friday run now saves the roster in the app itself, whatever happens next: a successful run syncs with no taps and is marked "synced" in Capture history; if the calendar sync fails, the roster is still waiting in the app to review and sync by hand (with retries, and a phone notification when one is configured). Periods with nothing published yet are no longer saved as empty rosters.

## 0.7.4
- Reconciles versions after a parallel 0.7.3: this release contains the 0.7.0-0.7.2 fixes AND the Pilot Logbook feed, so Home Assistant will update (0.7.4 > 0.7.3).
- Pilot Logbook feed wired in: the addon pushes upcoming flights (route, UTC times, aircraft, flight time) to a pilot_logbook Home Assistant integration on start-up, when a capture changes, and every 6h. Settings shows its status with a "Send to logbook now" button.

## 0.7.2
- Fix crash on some iPads/older webviews: "crypto.randomUUID is not a function". Now uses a fallback that works everywhere.
- Importing a period with no roster (e.g. a future roster not yet published) now says "nothing reported" cleanly instead of erroring, and offers an empty roster to fill by hand.
- Main screen shows an Automatic capture card: On/Off and the next scheduled download.

## 0.7.1
- Manual duty editor now has a Flight time field (so hand-entered flights carry FT too, and you can make a quick test flight).
- Authenticator key: a dedicated "Save key" button and a Saved/Not set status, so the key is actually stored (Check key alone never saved it).
- Clearer capture steps when Microsoft asks for MFA: says whether it switched to a code, couldn't switch, or has no key saved.
- Tip: set your Microsoft default sign-in method to "Authenticator app or hardware token - code" so it shows a code box directly.

## 0.7.0
- Flying event details are now cleanly machine-parseable: each sector line ends with its planned flight time, e.g. "VA313  MEL 08:10 -> BNE 09:20  73H  FT 02:10". The old combined flight-time block is gone. Same layout for day duties and trips. (For the logbook app to autofill route + flight time mid-flight.)

## 0.6.1
- Authenticator key field now accepts the whole otpauth:// setup URL (or the bare key); a numeric code is correctly rejected.

## 0.6.0
- Automatic Friday capture: on each publication day (every 4 weeks) the app fetches the new 28-day roster on its own, retrying every 20 minutes if Sabre is crashing, then adds it to Google Calendar and backs it up — fully unattended. It only adds/updates, never deletes. Overnight pause and a give-up window are configurable.
- Optional phone notifications via a Home Assistant notify service (roster added / needs attention).
- "Run the automatic capture now" button. The manual Capture tab (custom dates, review, sync) is unchanged.
- Server-side sync reuses the same parser and event logic as the panel.

## 0.5.0
- Optional automatic Authenticator code: store your Microsoft authenticator setup key (encrypted, excluded from backups) and the app generates the verification code itself, so a capture never needs your phone. Also switches a number-match prompt to a verification code when needed. Leave it unset to keep using your phone. Note: this keeps both factors on the server and is likely against employer IT policy.
- Settings → Work logins → "Automatic Authenticator code" with a Check key button.

## 0.4.2
- Event descriptions no longer end with the "Managed by Roster Manager" line.
- Fix: the "Found N items" footer under Sabre's roster table no longer creates an extra all-day "Duty" event on the last day.
- Layover events are a short block (30 min after sign-off, 3 hours) so they don't fill the calendar; the title still shows the real layover length, and the description has sign-off and next report times. "Whole layover" is available in Settings.

## 0.4.1
- Remembers the Microsoft/Sabre sign-in between captures (Virgin has no "Stay signed in"): sign-in cookies are kept encrypted between runs, like a browser that never closes. Authenticator should only be needed when Virgin's own sign-in expires.
- The hidden browser identifies as normal desktop Chrome.

## 0.4.0
- Separate Google calendars per event type, so each can have its own colour (e.g. in Pocket Informant): VA Day Duty, VA Trips (incl. layovers), VA Standby, VA Days Off (days off, blank, annual leave, sick), VA Sim, VA Ground.
- Events already in the old single "VA Roster" calendar are moved into the right calendars on the next sync (no duplicates).
- Sick leave shows as 🤒 Sick Leave.

## 0.3.1
- Handles Microsoft's "Pick an account" screen (chooses your work account, or "Use another account").

## 0.3.0
- Calendar events now follow Roster Buster's layout: one ✈️ event per flight duty (e.g. "✈️ MEL BNE SYD OOL", report → sign off), 💼 Layover (h:mm hours) with the hotel name and phone, 🏠 Day off - DDO / 🏠 Blank day (all day), ⏱️ Standby Duty, 🌴 Annual Leave.
- Duties are classified from Sabre's own Duty Codes table (handles PDO, ALVA, SBY05/07 and future codes); LO rows feed the layover instead of becoming events.
- Settings: home base (MEL), icons on/off, flight events as report→sign off or first departure→last arrival.

## 0.2.0
- Capture now goes all the way: Notice Board (auto-acknowledged only when empty; otherwise shows you the notices first) → Reports → Roster Report → enters the dates → Query → reads every page.
- Roster reader for the Sabre Roster Report: flights, standby, training, days off, blank days, report/sign-off times, overnight sectors, aircraft, position, hotel, remarks.
- Roster cycle built in (28 days from 21 Dec 2026, published 10 days before): the Capture screen defaults to the newest published roster; Home shows the next publication date.

## 0.1.1
- Fix: Microsoft login got stuck after entering the email (ignored Microsoft's hidden off-screen fields).
- Shorter, readable error messages.

## 0.1.0
- First version: on-demand Sabre capture with Microsoft + Sabre login, Authenticator number shown in the panel, remembered sign-in, diagnostics download.
- Review/edit roster, Google Calendar sync (no duplicates, approve removals), Google Drive backups.
- Roster reading for the real Sabre page still to come (needs diagnostics from a first run).
