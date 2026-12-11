import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import Loader from "./components/Loader";
import Home from "./pages/Home";
import Shop from "./pages/Shop";
import About from "./pages/About";
import Faqs from "./pages/Faqs";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import Policy from "./pages/Policy";
import { CartProvider, useCart } from "./cart";
import { site, policies, heroArt, editions } from "./content";
import { applyRandomTheme } from "./theme";

const PRELOAD = ["/images/loader.svg", "/images/brand-wordmark.png", ...Object.values(heroArt), ...editions.map((i) => i.image)];
const PAGES = { home: Home, shop: Shop, about: About, faqs: Faqs, cart: Cart, checkout: Checkout };
const slug = (name) => name.toLowerCase().split(" ")[0];

// A tiny router: yoursite.com/#shop shows the shop. Works on any host with no setup.
const subscribe = (cb) => {
  window.addEventListener("hashchange", cb);
  return () => window.removeEventListener("hashchange", cb);
};
const readRoute = () => window.location.hash.slice(1) || "home";

export default function App() {
  return (
    <CartProvider>
      <Site />
    </CartProvider>
  );
}

function Site() {
  const [loading, setLoading] = useState(true);
  const done = useCallback(() => setLoading(false), []);
  const route = useSyncExternalStore(subscribe, readRoute);
  const policy = Object.keys(policies).find((k) => slug(k) === route);
  const Page = PAGES[route] || Home;
  const { count } = useCart();
  const main = useRef(null);
  const first = useRef(true);

  useEffect(() => {
    const name = policy || (route === "faqs" ? "FAQs" : route[0].toUpperCase() + route.slice(1));
    document.title = route === "home" || (!policy && !PAGES[route]) ? `${site.name} | a monthly snail mail club` : `${name} | ${site.name}`;
    if (first.current) {
      first.current = false;
      return;
    }
    window.scrollTo({ top: 0, behavior: "instant" });
    main.current.focus({ preventScroll: true });
  }, [route, policy]);

  const nav = (id, text) => (
    <a href={`#${id}`} aria-current={route === id ? "page" : undefined}>
      {text}
    </a>
  );

  return (
    <>
      {loading && <Loader images={PRELOAD} onDone={done} />}
      <div className="shell" inert={loading}>
        <header className="nav">
          <a className="brand" href="#home">
            <img className="brand-wordmark" src="/images/brand-wordmark.png" alt={site.name} />
          </a>
          <nav aria-label="Main">
            {nav("home", "Home")}
            {nav("shop", "Shop")}
            {nav("about", "About")}
            {nav("faqs", "FAQs")}
          </nav>
          <a href="#cart" className="btn btn-red btn-small cart-link" aria-current={route === "cart" ? "page" : undefined}>
            Cart ({count})
          </a>
        </header>

        <main ref={main} tabIndex="-1">
          {policy ? <Policy name={policy} /> : <Page ready={!loading} />}
        </main>

        <footer className="footer">
          <p className="footer-name">{site.name}</p>
          <p>
            <a href={site.instagram} target="_blank" rel="noreferrer">
              Instagram
            </a>
            <a href={`mailto:${site.email}`}>{site.email}</a>
          </p>
          <p>
            {Object.keys(policies).map((k) => (
              <a key={k} href={`#${slug(k)}`}>
                {k}
              </a>
            ))}
          </p>
          <p>
            <button type="button" className="btn btn-small shuffle-btn" onClick={applyRandomTheme}>
              Shuffle colours
            </button>
          </p>
        </footer>
      </div>
    </>
  );
}
