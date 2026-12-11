/**
 * The Boring Mail: order backend. Lives inside your Google Sheet.
 * 1. Extensions > Apps Script, paste this file, save.
 * 2. Choose the function "setup" at the top and press Run (allow access).
 * 3. Deploy > New deployment > Web app. Execute as: Me. Who has access: Anyone.
 * 4. Copy the /exec URL into orders.sheetUrl in src/content.js
 * After editing this file: Deploy > Manage deployments > edit > New version.
 */

// Must match the ids and prices in src/content.js
const PRODUCTS = {
  monthly: { name: "Monthly subscription (Tier 1)", price: 499 },
  "dec-2026-t1": { name: "December 2026 · Tier 1", price: 399 },
  "dec-2026-t2": { name: "December 2026 · Tier 2", price: 349 },
  "nov-2026": { name: "November 2026 (Chapter 2)", price: 399 },
  "oct-2026": { name: "October 2026 (Chapter 1)", price: 399 },
};
const EMAIL_ME = true; // email you when someone says they have paid

const HEAD = [
  "sno",
  "date",
  "order id",
  "status",
  "total",
  "Edition taken",
  "UTR",
  "name",
  "email",
  "phone",
  "address",
  "city",
  "state",
  "pincode",
  "tracking number",
  "notes",
];
const STATUSES = ["Awaiting payment", "Check payment", "Paid", "Packed", "Posted", "Cancelled"];
const col = (name) => HEAD.indexOf(name) + 1;

function monthTabName(date) {
  return Utilities.formatDate(date || new Date(), Session.getScriptTimeZone(), "MMMM yyyy");
}

function getMonthSheet(date) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const name = monthTabName(date);
  let sheet = ss.getSheetByName(name);
  if (!sheet) {
    sheet = ss.insertSheet(name);
    sheet.getRange(1, 1, 1, HEAD.length).setValues([HEAD]).setFontWeight("bold");
    sheet.setFrozenRows(1);
    const rule = SpreadsheetApp.newDataValidation().requireValueInList(STATUSES, true).build();
    sheet.getRange(2, col("status"), 999, 1).setDataValidation(rule);
  }
  return sheet;
}

function setup() {
  getMonthSheet(new Date());
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);
    const data = JSON.parse(e.postData.contents);
    if (!/^TBM-[A-Z0-9]{4,10}$/.test(data.ref)) return reply({ ok: false, error: "bad_ref" });
    if (data.action === "create") return create(getMonthSheet(new Date()), data);
    if (data.action === "paid") return paid(data);
    return reply({ ok: false, error: "bad_action" });
  } catch (err) {
    console.error(err);
    return reply({ ok: false, error: "failed" });
  } finally {
    lock.releaseLock();
  }
}

// the leading quote stops anyone sneaking a formula into your sheet
const safe = (v) => "'" + String(v == null ? "" : v).slice(0, 300);

function findRow(sheet, name, value) {
  const last = sheet.getLastRow();
  if (last < 2) return 0;
  const values = sheet.getRange(2, col(name), last - 1, 1).getValues();
  const i = values.findIndex((r) => String(r[0]).replace(/^'/, "") === value);
  return i < 0 ? 0 : i + 2;
}

function findOrderAcrossSheets(ref) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const current = getMonthSheet(new Date());
  const row = findRow(current, "order id", ref);
  if (row) return { sheet: current, row };

  for (const sheet of ss.getSheets()) {
    if (sheet.getName() === current.getName()) continue;
    if (sheet.getLastRow() < 2) continue;
    if (String(sheet.getRange(1, col("order id")).getValue()) !== "order id") continue;
    const r = findRow(sheet, "order id", ref);
    if (r) return { sheet, row: r };
  }
  return null;
}

function create(sheet, d) {
  const needed = ["name", "email", "phone", "address", "city", "state", "pincode"];
  if (needed.some((k) => !String(d[k] || "").trim())) return reply({ ok: false, error: "missing" });
  if (!Array.isArray(d.items) || !d.items.length) return reply({ ok: false, error: "empty" });

  // the total is worked out here, never trusted from the website
  let total = 0;
  const lines = [];
  for (const item of d.items) {
    const p = Object.prototype.hasOwnProperty.call(PRODUCTS, item.id) && PRODUCTS[item.id];
    if (!p || !Number.isInteger(item.qty) || item.qty < 1 || item.qty > 10) return reply({ ok: false, error: "bad_item" });
    total += p.price * item.qty;
    lines.push(item.qty + " x " + p.name);
  }

  const existing = findRow(sheet, "order id", d.ref);
  if (existing && sheet.getRange(existing, col("status")).getValue() !== STATUSES[0]) return reply({ ok: false, error: "closed" });

  const targetRow = existing || sheet.getLastRow() + 1;
  const sno = existing ? sheet.getRange(existing, col("sno")).getValue() : Math.max(1, targetRow - 1);
  const row = [
    sno,
    new Date(),
    safe(d.ref),
    STATUSES[0],
    total,
    safe(lines.join(", ")),
    "",
  ].concat(needed.map((k) => safe(d[k])), ["", ""]);

  sheet.getRange(targetRow, 1, 1, HEAD.length).setValues([row]);
  return reply({ ok: true, total: total });
}

function paid(d) {
  if (!/^\d{12}$/.test(d.utr)) return reply({ ok: false, error: "bad_utr" });
  const hit = findOrderAcrossSheets(d.ref);
  if (!hit) return reply({ ok: false, error: "not_found" });
  const { sheet, row } = hit;
  const status = sheet.getRange(row, col("status")).getValue();
  // never move an order you have already handled back to "Check payment"
  if (status !== STATUSES[0] && status !== STATUSES[1]) return reply({ ok: true });

  const other = findRow(sheet, "UTR", d.utr);
  if (other && other !== row) sheet.getRange(row, col("notes")).setValue("Same UTR as row " + other + ". Check carefully.");
  sheet.getRange(row, col("UTR")).setValue(safe(d.utr));
  sheet.getRange(row, col("status")).setValue(STATUSES[1]);

  if (EMAIL_ME) {
    try {
      const total = sheet.getRange(row, col("total")).getValue();
      MailApp.sendEmail(
        Session.getEffectiveUser().getEmail(),
        "Boring Mail order " + d.ref + " (Rs " + total + ")",
        "Check your bank for Rs " + total + ", UTR " + d.utr + ".\n\n" + SpreadsheetApp.getActiveSpreadsheet().getUrl()
      );
    } catch (err) {
      console.error(err); // the order is saved even if the email fails
    }
  }
  return reply({ ok: true });
}

function reply(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
