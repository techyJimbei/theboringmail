// Randomized artsy studio palettes: every visit mixes colors like a fresh risograph print.
const INKS = ["#1e2a5a", "#26183d", "#183329", "#2e1a2b"];
const PAPERS = ["#fbfaf6", "#fffcf3", "#fdf8ef"];
const ACCENTS = ["#c8281e", "#d63664", "#d9532b", "#2054b8", "#177d5c"];
const PASTELS = ["#a9cbe0", "#f8c4d8", "#c7b9ff", "#a5e3c2", "#ffd98e", "#b2e3ea", "#ffc2aa"];
const DEEPS = ["#2f6b4f", "#3e2d70", "#1b5f73", "#8b2d3b", "#24543d", "#4c2c69"];
const POPS = ["#f2b134", "#ffaf9f", "#b2f0b5", "#ffe066", "#ccb8ff", "#98e8f5"];
const DOTS = ["#ff7a59", "#f2b134", "#f7a6c4", "#8be0b0", "#c4b5fd", "#7cc6e8", "#e0412e"];
const CARD_TINTS = ["#fbfaf6", "#fff1f5", "#f3f0ff", "#eefaf3", "#fff7e2", "#eef7fc"];

const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

function pickDistinct(arr, count) {
  const pool = [...arr];
  const out = [];
  while (out.length < count && pool.length) {
    const idx = Math.floor(Math.random() * pool.length);
    out.push(pool.splice(idx, 1)[0]);
  }
  return out;
}

export function applyRandomTheme() {
  const root = document.documentElement;
  const [blue, makerBg, shopBg] = pickDistinct(PASTELS, 3);
  const [dotA, dotB, dotC] = pickDistinct(DOTS, 3);
  const [card0, card1, card2, card3] = pickDistinct(CARD_TINTS, 4);
  const accent = pick(ACCENTS);
  const deep = pick(DEEPS);
  const gold = pick(POPS);
  const ink = pick(INKS);
  const paper = pick(PAPERS);

  const vars = {
    "--ink": ink,
    "--paper": paper,
    "--red": accent,
    "--blue": blue,
    "--maker-bg": makerBg,
    "--shop-bg": shopBg,
    "--green": deep,
    "--gold": gold,
    "--dot-a": dotA,
    "--dot-b": dotB,
    "--dot-c": dotC,
    "--card-0": card0,
    "--card-1": card1,
    "--card-2": card2,
    "--card-3": card3,
  };

  for (const [k, v] of Object.entries(vars)) {
    root.style.setProperty(k, v);
  }

  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute("content", blue);
}
