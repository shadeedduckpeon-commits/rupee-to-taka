# Rupee to Taka

A one-screen iPhone web app that converts Nepali rupees (NPR) to Bangladeshi taka (BDT), and back.

- Fetches the latest mid-market rate when online (open.er-api.com, with currency-api as backup).
- Works offline: the app itself is stored on the phone, and the last rate is saved with its date.
- Lakh and crore number grouping, copy button, remembers your last amount and direction.
- **Transactions:** tap *Add transaction* to turn a conversion into a record. Change the amount you actually
  received (the app shows how far your rate was from mid-market), add a note and the date. History is grouped
  by day; tap an entry to edit or delete it. *Export* saves the history as a CSV file.
  Transactions are stored only on the phone (in the browser's local storage) and never sent anywhere.
- **Totals:** a card per direction (rupees to taka, taka to rupees) with the total received, total given,
  average rate and how far that was from mid-market. Each saved transaction is added to it.
- **Calculator:** any amount can be a sum such as `500 + 1,200 − 300`. Use the + − × ÷ = keys (they appear
  while typing an amount, and are always shown when recording a transaction). × and ÷ are worked out before
  + and −. The sum is saved with the transaction and shown in the history and the CSV export.

## Install on iPhone

1. Open the site in Safari.
2. Tap Share, then **Add to Home Screen**.
3. Open it once while online so it saves itself for offline use.

## Files

- `index.html`: the whole app (HTML, CSS, JavaScript)
- `sw.js`: service worker that keeps the app available offline
- `manifest.webmanifest`, `icons/`: home-screen name and icon
- `fonts/geist.woff2`: Geist typeface, under the SIL Open Font License (`fonts/OFL.txt`)

Rates are mid-market and update once a day; banks and money changers usually pay a few percent less.
