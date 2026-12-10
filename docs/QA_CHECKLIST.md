# POSECLIP · Design QA checklist

Run it on every screen before calling the screen done. Compare the build side by side with its design file (open `design/<Screen>.dc.html` in Safari at 390 × 844 and the app in the iPhone 16 simulator) and screenshot both.

## 1. Navigation and flow
- [ ] Every button, icon, row, chip and widget does what the design's `href` or `onClick` does (see "Goes to" in `SCREENS.md`).
- [ ] Back and close return to the screen the user came from.
- [ ] No dead ends: every screen has a way out.
- [ ] Deep links and notifications open the right screen with the right content.

## 2. Safe areas
- [ ] Nothing under the Dynamic Island or the status bar (test on a 16 Pro and an SE).
- [ ] Nothing in the bottom 34 pt. The last row of every list scrolls clear of the tab bar or bottom bar.
- [ ] Landscape is locked (portrait-only app) unless a screen says otherwise.
- [ ] The keyboard never covers the field being typed in or the main button.

## 3. Spacing and hierarchy
- [ ] 16-pt side margins, and spacing matches the design within 2 pt.
- [ ] Type size, weight, line height and letter-spacing match. Nothing under 11 pt.
- [ ] Nothing cramped or overlapping at the largest Dynamic Type size we support.
- [ ] Long names, prices and translated text wrap or truncate cleanly.

## 4. Apple HIG
- [ ] All tap targets 44 × 44 pt, checked with the Accessibility Inspector.
- [ ] VoiceOver reads every control with a clear label and role.
- [ ] Reduce Motion and Reduce Transparency respected.
- [ ] Haptics only on meaningful moments.

## 5. Visual QA
- [ ] Colors, radii, shadows and icons match the tokens and the screen.
- [ ] Motion uses the three springs, and presses respond on touch-down.
- [ ] Loading, empty, offline, error and retry states exist (see the app states board).
- [ ] Copy is word for word from the design, in US English, with no typos.

## Known items for the developer
- Memorial rule: when the memorial box on the pieces screen (`Tag`) is ticked, the next screen (`Posting`) must say the look was saved privately, not "in your followers’ feeds". The server also keeps any look private whose caption or tags mention RIP, a death or a celebration of life.
- Share, photo picker and camera use the phone's own system sheets and APIs (see `CANVAS_NOTES.md`).
- Pro checkout finishes on poseclip.com (Stripe), not App Store purchase. Confirm with counsel and App Review before launch.
- Sample photos in the design aren't included (`/_blob/` paths). Use placeholders.
- iPhone Duo (`Duo*`) and 4K (`TV*`) boards come after launch. Staff and security dashboards are a separate web app.
