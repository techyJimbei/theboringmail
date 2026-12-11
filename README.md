# The Boring Mail

## Run it on your computer
Needs Node 22.12 or newer.

    npm install
    npm run dev        # open the address it prints

## Change things
- Words, price, dates, links, past issues: `src/content.js`
- Pictures: drop files in `public/images/`, then update the path in `src/content.js`
- Loader and logo: `public/images/loader.svg` and `logo.svg` (also change the name in
  `Loader.jsx`, `App.jsx`, `Envelope.jsx` and `index.html` if you switch to a PNG/JPG)
- Colours and fonts: top of `src/styles.css`

| Picture | Shape | Suggested size |
|---|---|---|
| loader, logo, sticker | square | 600 x 600 |
| issue covers | 4:5 | 800 x 1000 |
| hero letter | about 4:5 | 720 x 920 |
| hero postcard | 7:5 | 840 x 600 |
| desk pieces | keep the placeholder's shape | 800 px wide |
| your photo | 5:6 | 900 x 1080 |

Keep each file under about 300 KB so phones load it quickly.

## Pages
Home `/#home`, Shop `/#shop`, About `/#about`, FAQs `/#faqs`, Cart `/#cart`, Checkout `/#checkout`.
Page code is in `src/pages/`. Past editions and the subscription are in `src/content.js`.

## Orders (your backend is a Google Sheet)
1. Make a new Google Sheet. Extensions > Apps Script. Paste `google-sheet/Code.gs`, save.
2. Run the `setup` function once and allow access. It makes an "Orders" tab.
3. Deploy > New deployment > Web app. Execute as: Me. Access: Anyone.
4. Put the URL ending in `/exec` into `orders.sheetUrl`, and your UPI ID into `orders.upiId`.
5. Place a real ₹1 test order (set one price to 1 in BOTH files) and check the row, the email and your bank.

**When you change a price or add an edition, change it in both `src/content.js` and `Code.gs`,**
then in Apps Script: Deploy > Manage deployments > edit > Version: New version.

### Daily routine
| status | what you do |
|---|---|
| Awaiting payment | Nothing. They entered an address but have not confirmed payment. Check your bank for the order ID if money arrived. |
| Check payment | Find the UTR and amount in your bank statement, then set **Paid**. |
| Paid | Pack it, set **Packed**. |
| Packed | Post it, add the tracking number if any, set **Posted**. |

A UTR typed on a website proves nothing by itself. Always match it in your bank before posting.
The sheet holds home addresses, so do not share it publicly.

## UPI
A personal UPI ID works for scanning the QR or typing the ID. A "Pay with a UPI app" button
generally needs a business/merchant UPI ID; then set `merchantUpi: true`.

## Put it online (Cloudflare Pages)
1. `npm run build` creates a `dist` folder.
2. Sign up at dash.cloudflare.com. Workers & Pages > Create application > Get started >
   Drag and drop your files. Name it, drag in `dist`, Deploy.
3. You get a free `something.pages.dev` address. Test on your phone.
4. Buy theboringmail.com (Cloudflare: Domain Registration > Register domains).
5. In your Pages project: Custom domains > Set up a domain. HTTPS is automatic.
6. Optional: Email > Email Routing forwards hello@theboringmail.com to your Gmail.

To update later: edit, `npm run build`, then "Create new deployment" and drag `dist` again.

## Before you share the link
- [ ] Search `TODO` in `src/content.js`
- [ ] Rewrite the policy drafts so they match what you really do
- [ ] Add your sheet URL and UPI ID, then place a real test order
- [ ] Replace the placeholder pictures
- [ ] Policy pages have their own links: /#shipping /#refunds /#privacy /#terms /#contact
