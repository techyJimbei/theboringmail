import { orders } from "./content";

// Sends data to the Google Sheet. Returns the script's answer, or throws.
export async function send(payload) {
  if (!orders.sheetUrl) return { ok: true, preview: true };
  // text/plain keeps this a "simple" request, which Google Apps Script accepts
  const res = await fetch(orders.sheetUrl, {
    method: "POST",
    headers: { "Content-Type": "text/plain" },
    body: JSON.stringify(payload),
  });
  const out = await res.json();
  if (!out.ok) throw new Error(out.error || "failed");
  return out;
}
