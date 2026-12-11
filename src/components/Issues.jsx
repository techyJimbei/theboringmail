import { useState } from "react";
import { editions } from "../content";

export default function Issues() {
  const [selected, setSelected] = useState(0);
  const issue = editions[selected];

  return (
    <section className="section issues">
      <header className="section-head">
        <h2>Already in letterboxes</h2>
        <p>TAP a stamp to see what went in that month</p>
      </header>
      <div className="issues-layout">
        <div className="stamps">
          {editions.map((it, i) => (
            <button key={it.id} type="button" className={`stamp ${i === selected ? "is-selected" : ""} ${it.soldOut ? "is-soldout" : ""}`} aria-pressed={i === selected} onClick={() => setSelected(i)}>
              <span className="stamp-paper">
                <img src={it.image} alt={`Cover of the ${it.name}`} />
                <span className="stamp-month">
                  {it.month}
                  {it.tier && it.tier.startsWith("Tier") ? ` · ${it.tier.split(" · ")[0]}` : ""}
                </span>
              </span>
              {it.soldOut ? <span className="rubber rubber-sold">out of stock</span> : it.current && <span className="rubber">posting now</span>}
            </button>
          ))}
        </div>
        <div className="issue-note" aria-live="polite" key={selected}>
          {issue.tier && <span className="tier-pill">{issue.tier}</span>}
          <h3>{issue.name}</h3>
          <p className="hand">
            {issue.month} {issue.year} · ₹{issue.price}
          </p>
          <ul>
            {issue.inside.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
          {issue.soldOut ? (
            <button type="button" className="btn issue-buy" disabled>
              Out of stock
            </button>
          ) : (
            <a className="btn issue-buy" href="#shop">
              See it in the shop
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
