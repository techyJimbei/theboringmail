import { useEffect, useRef, useState } from "react";
import { items } from "../content";

/* On a laptop the pieces can be dragged around, like paper on a desk.
   On a phone they sit in a swipeable row and the description tracks the visible item. */
export default function Desk() {
  const [pos, setPos] = useState({});
  const [active, setActive] = useState(items[0].id);
  const [top, setTop] = useState({ id: null, z: 10 });
  const [layers, setLayers] = useState({});
  const drag = useRef(null);
  const deskRef = useRef(null);
  const btnRefs = useRef({});
  const rafRef = useRef(0);

  const canDrag = () => window.matchMedia("(min-width: 900px) and (pointer: fine)").matches;

  function syncFromScroll() {
    const container = deskRef.current;
    if (!container || canDrag()) return;

    if (container.scrollLeft <= 4) {
      setActive(items[0].id);
      return;
    }
    if (container.scrollLeft + container.clientWidth >= container.scrollWidth - 4) {
      setActive(items[items.length - 1].id);
      return;
    }

    const cRect = container.getBoundingClientRect();
    const centerX = cRect.left + cRect.width / 2;
    let bestId = items[0].id;
    let bestDist = Infinity;

    for (const it of items) {
      const el = btnRefs.current[it.id];
      if (!el) continue;
      const r = el.getBoundingClientRect();
      const dist = Math.abs(r.left + r.width / 2 - centerX);
      if (dist < bestDist) {
        bestDist = dist;
        bestId = it.id;
      }
    }
    setActive(bestId);
  }

  function onDeskScroll() {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(syncFromScroll);
  }

  useEffect(() => {
    window.addEventListener("resize", syncFromScroll);
    return () => {
      window.removeEventListener("resize", syncFromScroll);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  function pick(id, centerOnMobile = false) {
    setActive(id);
    if (top.id !== id) {
      setTop({ id, z: top.z + 1 });
      setLayers((l) => ({ ...l, [id]: top.z + 1 }));
    }
    if (centerOnMobile && !canDrag()) {
      btnRefs.current[id]?.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
    }
  }

  function down(e, id) {
    pick(id);
    if (!canDrag()) return;
    const p = pos[id] || { x: 0, y: 0 };
    drag.current = { id, sx: e.clientX - p.x, sy: e.clientY - p.y };
    e.currentTarget.setPointerCapture(e.pointerId);
  }

  function move(e) {
    const d = drag.current;
    if (!d) return;
    const clamp = (v, m) => Math.max(-m, Math.min(m, v));
    setPos((p) => ({ ...p, [d.id]: { x: clamp(e.clientX - d.sx, 180), y: clamp(e.clientY - d.sy, 100) } }));
  }

  const current = items.find((i) => i.id === active);

  return (
    <section className="section inside">
      <header className="section-head">
        <h2>Inside the envelope</h2>
        <p>Swipe or tap a piece to read about it. On a laptop you can move them around.</p>
      </header>
      <div className="desk" ref={deskRef} onScroll={onDeskScroll}>
        {items.map((it) => (
          <button
            key={it.id}
            ref={(el) => {
              btnRefs.current[it.id] = el;
            }}
            type="button"
            className={`piece piece-${it.id} ${active === it.id ? "is-active" : ""}`}
            style={{ "--x": `${pos[it.id]?.x || 0}px`, "--y": `${pos[it.id]?.y || 0}px`, zIndex: layers[it.id] }}
            onPointerDown={(e) => down(e, it.id)}
            onPointerMove={move}
            onPointerUp={() => (drag.current = null)}
            onPointerCancel={() => (drag.current = null)}
            onClick={() => pick(it.id, true)}
          >
            <img src={it.image} alt={it.name} loading="lazy" draggable="false" />
          </button>
        ))}
      </div>
      <p className="desk-note" aria-live="polite">
        <strong>{current.name}.</strong> {current.note}
      </p>
    </section>
  );
}
