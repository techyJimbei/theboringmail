import { useEffect, useRef } from "react";
import { steps } from "../content";

/* The moth glides along the dotted line as you scroll. */
export default function Route() {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    const update = () => {
      const r = el.getBoundingClientRect();
      const t = (window.innerHeight * 0.85 - r.top) / (window.innerHeight * 0.45 + r.height * 0.5);
      el.style.setProperty("--progress", Math.max(0, Math.min(1, t)).toFixed(3));
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <section className="section how">
      <header className="section-head">
        <h2>Slow, on purpose</h2>
      </header>
      <div className="route" ref={ref}>
        <img className="route-snail" src="/images/moth-art.png" alt="" />
        <ol>
          {steps.map((s, i) => (
            <li key={s.title}>
              <span className="route-dot">{i + 1}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
