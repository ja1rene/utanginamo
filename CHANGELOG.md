# Changelog
## 3.9.0
- Fixed: truncated figures in the desktop side column, button touching card edge, faint theme toggle, loan filter semantics, sort box contrast in dark mode.
- Checked in headless Chromium: six main screens, offline reload, 3.3.0 upgrade with a test record, automated axe scan.
- Not checked: physical phones, Safari, Firefox, Edge, install prompt, manual security audit.

## 3.8.0
- Security: the safety copy made before "Replace all" is now password-encrypted (where the browser supports encryption).
- Dashboard: money collected over the last 6 months (voided payments excluded).
- Service worker cache v14.

## Not verified / not done
- No real-browser or device testing (contrast, layout, offline, install, upgrade).
- No full security or accessibility audit. Reports and Settings keep their existing layouts.

## 3.7.0
- Settings: "Check a Backup File" opens (and decrypts) a backup, runs the restore checks and shows record counts without touching the database.
- Service worker cache v13.

## 3.6.0
- Borrower profile and loan details: two columns on screens 900px and wider (summary beside history). Phone layout unchanged.
- Service worker cache v12. No database or finance changes.

## 3.5.0
- Loans: sort by urgency, balance, borrower or newest; count and outstanding total for the current filter and search.
- Payment preview says when a payment pays off the loan.
- Service worker cache v11. No database or finance changes.

## 3.4.0 (from 3.3.0)
- New light (ivory, forest, gold) and dark palettes; forest "Owed to you" panel; framed cards.
- Theme applied before first paint; quick light/dark toggle in the top bar; browser bar colour follows it.
- Security: borrower photos are only rendered if they are inline raster images; restore rejects record IDs containing markup characters.
- Service worker cache v10.
- No changes to finance.js, db.js or the database schema. No migration needed.

## Still to do from the overhaul brief
Screen-by-screen layout redesign (borrowers, loans, payments, reports, settings), dashboard charts,
extra search/filter/sort, backup verification UI, deeper security and accessibility review,
browser testing on real devices.
