import { useEffect, useState } from "react";
import QRCode from "qrcode";
import { orders, site } from "../content";
import { useCart, label } from "../cart";
import { load, save } from "../storage";
import { send } from "../api";

const FIELDS = [
  { name: "name", label: "Full name", autoComplete: "name" },
  { name: "email", label: "Email", type: "email", autoComplete: "email" },
  { name: "phone", label: "Phone", type: "tel", autoComplete: "tel", pattern: "[0-9+ \\-]{10,15}", title: "10 to 15 digits" },
  { name: "address", label: "House, street and area", autoComplete: "street-address", wide: true, area: true },
  { name: "city", label: "City", autoComplete: "address-level2" },
  { name: "state", label: "State", autoComplete: "address-level1" },
  { name: "pincode", label: "Pin code", autoComplete: "postal-code", pattern: "[1-9][0-9]{5}", title: "6 digit pin code", inputMode: "numeric" },
];

const newRef = () => "TBM-" + Date.now().toString(36).slice(-4).toUpperCase() + Math.random().toString(36).slice(2, 4).toUpperCase();
const signature = (lines) => lines.map((l) => `${l.id}x${l.qty}@${l.price}`).join(",");

export default function Checkout() {
  const { lines, total, clear } = useCart();
  // Saved so that nothing is lost if the phone reloads the page after switching to a UPI app
  const [saved, setSaved] = useState(() => load("tbm-checkout"));
  const [editing, setEditing] = useState(false);
  const [done, setDone] = useState(null);

  useEffect(() => save("tbm-checkout", saved), [saved]);

  if (done) return <Done order={done} />;

  if (!lines.length)
    return (
      <section className="section page empty">
        <h1>Nothing to pay for yet</h1>
        <a className="btn btn-red" href="#shop">
          Visit the shop
        </a>
      </section>
    );

  const sameCart = saved?.signature === signature(lines);
  const paying = sameCart && !editing;

  return (
    <section className="section page checkout">
      <h1>{paying ? "Pay by UPI" : "Where should it go?"}</h1>
      <ol className="progress">
        <li aria-current={paying ? undefined : "step"}>Your details</li>
        <li aria-current={paying ? "step" : undefined}>Payment</li>
      </ol>
      <div className="checkout-layout">
        {paying ? (
          <Pay
            order={saved}
            onEdit={() => setEditing(true)}
            onPaid={() => {
              setDone(saved);
              setSaved(null);
              clear();
              window.scrollTo(0, 0);
            }}
          />
        ) : (
          <Details
            initial={saved?.details}
            onSubmit={async (details) => {
              const ref = sameCart ? saved.ref : newRef();
              const out = await send({ action: "create", ref, ...details, items: lines.map((l) => ({ id: l.id, qty: l.qty })) });
              // the sheet's own prices win, in case someone tampered with the page
              setSaved({ ref, details, signature: signature(lines), total: out.total ?? total });
              setEditing(false);
              window.scrollTo(0, 0);
            }}
          />
        )}
        <aside className="summary">
          <h2>Your order</h2>
          <ul>
            {lines.map((l) => (
              <li key={l.id}>
                <span>
                  {l.qty} × {label(l)}
                </span>
                <span>₹{l.price * l.qty}</span>
              </li>
            ))}
          </ul>
          <p className="total">
            <span>Total</span>
            <strong>₹{paying ? saved.total : total}</strong>
          </p>
          <a href="#cart">Change the cart</a>
        </aside>
      </div>
    </section>
  );
}

function Details({ initial, onSubmit }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function submit(e) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    if (data.website) return; // spam trap
    delete data.website;
    setBusy(true);
    setError("");
    try {
      await onSubmit(data);
    } catch {
      setError(`Your details did not save. Check your connection and try again, or email ${site.email}.`);
    }
    setBusy(false);
  }

  return (
    <form className="address" onSubmit={submit}>
      {FIELDS.map(({ name, label, wide, area, ...rest }) => (
        <label key={name} className={wide ? "wide" : ""}>
          <span>{label}</span>
          {area ? (
            <textarea name={name} rows="2" required maxLength="300" defaultValue={initial?.[name]} {...rest} />
          ) : (
            <input name={name} required maxLength="100" defaultValue={initial?.[name]} {...rest} />
          )}
        </label>
      ))}
      <input className="trap" name="website" tabIndex="-1" autoComplete="off" aria-hidden="true" />
      {error && (
        <p className="error wide" role="alert">
          {error}
        </p>
      )}
      <button className="btn btn-red wide" disabled={busy}>
        {busy ? "Saving…" : "Continue to payment"}
      </button>
    </form>
  );
}

function Pay({ order, onPaid, onEdit }) {
  const [qr, setQr] = useState("");
  const [copied, setCopied] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const params = `pa=${encodeURIComponent(orders.upiId)}&pn=${encodeURIComponent(orders.upiName)}&am=${order.total.toFixed(2)}&cu=INR&tn=${order.ref}`;
  const link = `upi://pay?${params}`;
  const upiApps = [
    { name: "Google Pay", href: `tez://upi/pay?${params}` },
    { name: "PhonePe", href: `phonepe://pay?${params}` },
    { name: "Paytm", href: `paytmmp://pay?${params}` },
    { name: "BHIM", href: `bhim://pay?${params}` },
    { name: "Other UPI app", href: link },
  ];

  const isMobile = typeof window !== "undefined" && (window.matchMedia("(pointer: coarse)").matches || /Android|iPhone|iPad|iPod/i.test(navigator.userAgent));

  useEffect(() => {
    if (!orders.upiId || isMobile) return;
    QRCode.toDataURL(link, { width: 480, margin: 2, color: { dark: "#1e2a5a", light: "#fbfaf6" } }).then(setQr);
  }, [link, isMobile]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(orders.upiId);
      setCopied(true);
    } catch {
      setError("Could not copy. Press and hold the UPI ID to copy it.");
    }
  }

  async function submit(e) {
    e.preventDefault();
    const utr = new FormData(e.currentTarget).get("utr").replace(/\s/g, "");
    if (!/^\d{12}$/.test(utr)) return setError("The reference number has 12 digits. Look for UTR or UPI transaction ID in your payment app.");
    setBusy(true);
    setError("");
    try {
      await send({ action: "paid", ref: order.ref, utr });
      onPaid();
    } catch {
      setError(`We could not save that. Your money is safe in your records: try again, or email ${site.email} with order ${order.ref}.`);
      setBusy(false);
    }
  }

  return (
    <div className="pay">
      <p className="pay-total">
        Total to pay: <strong>₹{order.total}</strong>
      </p>
      {isMobile ? (
        orders.upiId ? (
          <>
            <p>
              Choose your UPI app to pay <strong>₹{order.total}</strong>, or copy <strong className="upi">{orders.upiId}</strong> (note: <strong>{order.ref}</strong>).
            </p>
            <div className="pay-actions">
              {upiApps.map((app) => (
                <a key={app.name} className="btn btn-red" href={app.href}>
                  {app.name}
                </a>
              ))}
              <button type="button" className="btn" onClick={copy}>
                {copied ? "Copied" : "Copy UPI ID"}
              </button>
            </div>
          </>
        ) : (
          <div className="qr qr-empty">Preview: add your UPI ID in content.js to open your UPI app here.</div>
        )
      ) : (
        <>
          {qr ? (
            <img className="qr" src={qr} alt={`UPI QR code to pay ₹${order.total}`} />
          ) : (
            <div className="qr qr-empty">{orders.upiId ? "Making your QR code…" : "Preview: your UPI QR code appears here once you add your UPI ID. Do not pay."}</div>
          )}
          <p>
            Scan this QR with any UPI app — it pre-fills <strong>₹{order.total}</strong>.
          </p>
          {orders.upiId && (
            <div className="pay-actions">
              <button type="button" className="btn" onClick={copy}>
                {copied ? "Copied" : "Copy UPI ID"}
              </button>
            </div>
          )}
        </>
      )}
      <form onSubmit={submit} noValidate>
        <label>
          <span>After paying, enter the 12-digit UPI reference number (UTR)</span>
          <input name="utr" inputMode="numeric" autoComplete="off" maxLength="20" required />
        </label>
        {error && (
          <p className="error" role="alert">
            {error}
          </p>
        )}
        <button className="btn btn-red" disabled={busy}>
          {busy ? "Sending…" : "I have paid"}
        </button>
      </form>
      <button type="button" className="link" onClick={onEdit}>
        Edit my details
      </button>
    </div>
  );
}

function Done({ order }) {
  return (
    <section className="section page empty" role="status">
      {orders.sheetUrl ? (
        <>
          <h1>Thank you, {order.details.name.split(" ")[0]}</h1>
          <p>
            We have order <strong>{order.ref}</strong> for ₹{order.total}. It is confirmed once we match your payment, and then we pack your envelope.
          </p>
          <p>Keep a screenshot of this page. Questions: {site.email}</p>
        </>
      ) : (
        <>
          <h1>That's the whole flow</h1>
          <p>This is preview mode, so no order was saved and no payment was checked.</p>
        </>
      )}
      <a className="btn" href="#home">
        Back home
      </a>
    </section>
  );
}
