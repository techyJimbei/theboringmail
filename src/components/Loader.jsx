import { useEffect, useState } from "react";

const MIN_MS = 1800;
const MAX_MS = 5000;

/* Shows a spinning stamp until fonts and the first images are ready. */
export default function Loader({ images, onDone }) {
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    const load = (src) =>
      new Promise((r) => {
        const img = new Image();
        img.onload = img.onerror = r;
        img.src = src;
      });
    let alive = true;
    let exit;
    const ready = Promise.all([document.fonts.ready, ...images.map(load)]);
    Promise.all([wait(MIN_MS), Promise.race([ready, wait(MAX_MS)])]).then(() => {
      if (!alive) return;
      setLeaving(true);
      exit = setTimeout(onDone, 500);
    });
    return () => {
      alive = false;
      clearTimeout(exit);
    };
  }, [images, onDone]);

  return (
    <div className={`loader ${leaving ? "is-leaving" : ""}`} role="status" aria-label="Loading">
      <div className="loader-dial">
        <svg className="loader-ring" viewBox="0 0 300 300" aria-hidden="true">
          <path id="ring" d="M150 150 m-122 0 a122 122 0 1 1 244 0 a122 122 0 1 1 -244 0" fill="none" />
          <text>
            <textPath href="#ring" textLength="760">
              your mail is on its way ✦ moths take their time ✦
            </textPath>
          </text>
        </svg>
        <img className="loader-image" src="/images/loader.svg" alt="" />
      </div>
    </div>
  );
}
