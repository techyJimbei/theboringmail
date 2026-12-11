/* ─────────────────────────────────────────────────────────────
   EVERYTHING YOU NEED TO EDIT LIVES IN THIS FILE.
   Words, prices, images, dates and where orders go.
   Images sit in  public/images/  and are written here as "/images/name.svg"
   Lines marked  TODO  are placeholders: check them before going live.
   ───────────────────────────────────────────────────────────── */

export const site = {
  name: "The Boring Mail",
  headline: "Boring not-so-boring",
  intro:
    "Once a month a plain envelope reaches your door, with the next chapter of an ongoing story, art prints, stickers, paper keepsakes and handmade treats inside.",
  instagram: "https://instagram.com/theboringmail", // TODO
  email: "theboringmails@gmail.com", // TODO: create this address or use your Gmail
};

export const orders = {
  // Google Sheet web app URL (see google-sheet/Code.gs). Saves every order.
  sheetUrl: "https://script.google.com/macros/s/AKfycbxnqb73rubw4KhtrT2ISlPm6ArdJ-xAYUpRRh6DMseaXq60elYr6IH7PUDWB5mkfbYn/exec",
  upiId: "ishrut.malviya29@okhdfcbank", // TODO: your UPI ID, e.g. "yourname@okaxis"
  upiName: "Shruti Malviya", // TODO: name shown to the payer
  // Set to true only if the ID above is a BUSINESS/merchant UPI ID (PhonePe Business,
  // Google Pay for Business, Paytm for Business). It adds a "Pay with a UPI app" button.
  merchantUpi: false,
  windowNote: "Subscribe by the 15th to get this month's envelope.", // TODO
};

/* Every product in the shop. Keep ids and prices the same in google-sheet/Code.gs */
export const subscription = {
  id: "monthly",
  name: "Monthly subscription",
  tier: "Tier 1 · Full bundle",
  month: "Next envelope",
  price: 499, // TODO: confirm Tier 1 price
  image: "/images/hero-postcard.svg",
  inside: [
    "story chapter 3",
    "1 art print",
    "3 stickers",
    "post-credits",
    "monthly activity",
    "mini calendar",
    "1 personal letter",
    "1 handmade crochet keychain",
  ],
};

// Newest first. Add January at the top when it's ready.
export const editions = [
  {
    id: "dec-2026-t1",
    month: "December",
    year: 2026,
    tier: "Tier 2 · Full bundle",
    name: "December issue — Tier 2",
    price: 399,
    image: "/images/issue-december-tier2.svg",
    inside: [
      "story chapter 3",
      "1 art print",
      "post-credits",
      "monthly activity",
      "mini calendar",
      "3 stickers",
      "1 personal letter",
      "1 crochet keychain",
    ],
    current: true,
    soldOut: false,
  },
  {
    id: "dec-2026-t2",
    month: "December",
    year: 2026,
    tier: "Tier 1 · Story edition",
    name: "December issue — Tier 1",
    price: 349,
    image: "/images/issue-december-tier1.svg",
    inside: [
      "story chapter 3",
      "1 art print",
      "post-credits",
      "monthly activity",
      "mini calendar",
    ],
    current: true,
    soldOut: false,
  },
  {
    id: "nov-2026",
    month: "November",
    year: 2026,
    tier: "Chapter 2",
    name: "November issue · Chapter 2",
    price: 399, // TODO
    image: "/images/issue-november.svg",
    inside: [
      "story chapter 2",
      "post-credits",
      "1 art print",
      "3 stickers",
      "1 crochet keychain",
      "monthly activity",
      "Bookmark"
    ],
    soldOut: false,
  },
  {
    id: "oct-2026",
    month: "October",
    year: 2026,
    tier: "Chapter 1",
    name: "October issue · Chapter 1",
    price: 399, // TODO
    image: "/images/issue-october.svg",
    inside: [
      "story chapter 1",
      "post-credits",
      "1 art print",
      "3 stickers",
      "1 crochet keychain",
      "monthly activity",
      "Bookmark"
    ],
    soldOut: true,
  },
];

export const products = [subscription, ...editions];

export const heroArt = {
  letter: "/images/hero-letter.svg",
  chapter: "/images/item-chapter.svg",
  postcard: "/images/hero-postcard-vertical.svg",
  sticker: "/images/hero-sticker.svg",
};

export const items = [
  {
    id: "chapter",
    name: "Story chapter",
    note: "One chapter each month from an ongoing story, currently on Chapter 3 in December.",
    image: "/images/item-chapter.svg",
  },
  {
    id: "print",
    name: "One art print",
    note: "An original art print for your wall, books or journals.",
    image: "/images/item-print.svg",
  },
  {
    id: "stickers",
    name: "Three stickers",
    note: "Three cute die-cut stickers for laptops, bottles and notebooks. Created, cut and packed by hand.",
    image: "/images/item-stickers.svg",
  },
  {
    id: "letter",
    name: "One letter (Tier 2)",
    note: "Personalised letter written to be read slowly, with your phone somewhere else.",
    image: "/images/item-letter.svg",
  },
  {
    id: "activity",
    name: "Monthly activity (Front)",
    note: "A hands-on page to keep in your diaries or journals",
    image: "/images/item-activity.svg",
  },
  {
    id: "activity-back",
    name: "Monthly activity (Back)",
    note: "Sudoku to tease your brain",
    image: "/images/item-activity-back.svg",
  },
  {
    id: "calendar",
    name: "Mini calendar (Front)",
    note: "Front of the pocket-sized monthly calendar card for your desk or pinboard.",
    image: "/images/item-calender.svg",
  },
  {
    id: "calendar-back",
    name: "Mini calendar (Back)",
    note: "Back of the calendar card,  space for important dates, notes and slow days.",
    image: "/images/item-calender-back.svg",
  },
  {
    id: "keychain",
    name: "Crochet keychain (Tier 2)",
    note: "A handmade crochet keychain crafted by human hands",
    image: "/images/item-keychain.svg",
  },
];

export const steps = [
  { title: "You order", text: "Pick an edition, fill in your address and pay by UPI." },
  { title: "We make it", text: "Your story chapter, prints, paper goods and crochet charms are created and packed by hand." }, // TODO
  { title: "We post it", text: "It leaves in the second-third week of the month." }, // TODO
  { title: "You open it", text: "Usually 3 to 8 days later, depending on your pin code." }, // TODO
];

// The About page. TODO: these are drafts written as you; rewrite them in your own words.
export const about = {
  image: "/images/maker.svg",
  title: "Hello, it's Shruti.",
  intro: [
    'I am the "IT" corporate girlie who is trying to make time for art and crafts. I am an android engineer by profession but the demons inside me are so artistic they manipulated me into starting a snail mail club.',
    'So, here it is "The Boring Mail", made by a boring human being for boring human beings, who loves reading or are trying their best to getting into a habit of reading. And since i am only a 7 years old by heart i prefer reading the books with pictures, so my mails comes with stationary and goodies to keep you going.',
  ],
  sections: [
    { heading: "Why I started", text: ["I missed getting things that were not notifications. In October 2026 I packed the first envelopes with Chapter 1 and posted them."] },
    { heading: "What I'm making", text: ["Every month carries the next chapter of a story I'm writing (Chapter 3 is out in December), paired with an art print, stickers, post-credits, a monthly activity and calendar — plus a personal letter and handmade crochet keychain in Tier 1."] },
    { heading: "Where I want it to go", text: ["A small circle of people who look forward to their letterbox again, and have one slow evening a month because of it."] },
  ],
  signature: "the person behind the envelopes",
  gallery: [
    { image: "/images/about-1.svg", alt: "Packing envelopes at the desk" },
    { image: "/images/about-2.svg", alt: "Art prints and stickers" },
    { image: "/images/about-3.svg", alt: "Ready for the post office" },
  ],
};

export const faqs = [
  // TODO: check every answer
  { q: "What if i have not read the previous chapters?", a: "The Chapters are not written as a continous story, and if even if you start from between you are good. But you can always get the previous editions to read more" },
  { q: "Is this a subscription that renews by itself?", a: "No. You pay for one month at a time and nothing is charged automatically." },
  { q: "When will my first envelope arrive?", a: "Order the subscription by the 15th and it is posted in the second-third week of the next month. Delivery usually takes 3 to 8 days." },
  { q: "Do you post outside India?", a: "Not yet." },
  { q: "My envelope has not arrived. What now?", a: "Email us with your order number and pin code and we will sort it out." },
  { q: "Can I buy an older issue?", a: "Yes. Past chapters and editions are in the shop while copies last." },
  { q: "How do I pay?", a: "By UPI. Scan the QR code or pay to our UPI ID, then enter the transaction reference number so we can match your payment." },
];

// DRAFTS. Read and edit these; payment gateways usually require these pages.
export const policies = {
  Shipping: "Envelopes are posted within India in the first week of each month. Delivery usually takes 3 to 8 working days. Shipping is included in the price.",
  Privacy: "We collect your name, email, phone number and address only to post your mail and contact you about your order. We do not sell or share them, except with the services needed to take payment and deliver your envelope. Email us to have your details deleted.",
  Terms: "By ordering you confirm that your details are correct. All artwork and writing remains ours and may not be reproduced or resold.",
  Contact: "Email us and we will reply within 3 working days.",
};
