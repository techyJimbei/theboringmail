import { useEffect, useState } from "react";
import { heroArt, site } from "../content";

/* The hero: a dull brown envelope that opens to show what's inside. */
export default function Envelope({ ready }) {
  const [open, setOpen] = useState(false);

  // opens by itself once, right after the loader
  useEffect(() => {
    if (!ready) return;
    const t = setTimeout(() => setOpen(true), 700);
    return () => clearTimeout(t);
  }, [ready]);
  // leans towards the cursor (or a finger dragged across it)
  function tilt(e) {
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    e.currentTarget.style.setProperty("--ry", `${(x * 22).toFixed(1)}deg`);
    e.currentTarget.style.setProperty("--rx", `${(-y * 16).toFixed(1)}deg`);
  }
  function settle(e) {
    e.currentTarget.style.removeProperty("--rx");
    e.currentTarget.style.removeProperty("--ry");
  }

  return (
    <div className="env-wrap" onPointerMove={tilt} onPointerLeave={settle} onPointerCancel={settle}>
      <button
        type="button"
        className={`env ${open ? "is-open" : ""}`}
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-label={open ? "Close the envelope" : "Open the envelope"}
      >
        <span className="env-back" />
        <span className="env-flap" />
        <img className="env-item env-letter" src={heroArt.letter} alt="" />
        <img className="env-item env-chapter" src={heroArt.chapter} alt="" />
        <img className="env-item env-postcard" src={heroArt.postcard} alt="" />
        <img className="env-item env-sticker" src={heroArt.sticker} alt="" />
        <span className="env-front">
          <span className="env-address">
            To: you
            <br />
            From: {site.name}
          </span>
          <span className="env-stamp">
            <img src="/images/moth-art.png" alt="" />
          </span>
          <span className="env-postmark">DO NOT BEND</span>
        </span>
      </button>
      <p className="env-hint hand" aria-hidden="true">
        {open ? "see? not boring." : "open me again"}
      </p>
    </div>
  );
}
