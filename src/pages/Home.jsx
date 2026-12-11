import Envelope from "../components/Envelope";
import Issues from "../components/Issues";
import Desk from "../components/Desk";
import { site } from "../content";

export default function Home({ ready }) {
  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <h2>{site.headline}</h2>
          <p>{site.intro}</p>
          <a href="#shop" className="btn btn-red">
            Visit the shop
          </a>
        </div>
        <Envelope ready={ready} />
      </section>
      <p className="note hand">No feed, no pings. Just one envelope that takes its time getting to you.</p>
      <Issues />
      <Desk />
      <section className="section closing">
        <h2>Your letterbox misses you</h2>
        <p>Get this month's envelope, or catch up on the ones you missed.</p>
        <a href="#shop" className="btn btn-red">
          Visit the shop
        </a>
      </section>
    </>
  );
}
