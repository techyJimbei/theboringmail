import { about } from "../content";

export default function About() {
  return (
    <>
      <section className="section maker">
        <figure className="photo">
          <img src={about.image} alt="The maker of The Boring Mail" />
        </figure>
        <div className="letter">
          <h1>{about.title}</h1>
          {about.intro.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </section>
      <section className="section page narrow about-more">
        {about.sections.map((s) => (
          <article key={s.heading}>
            <h2>{s.heading}</h2>
            {s.text.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </article>
        ))}
        <p className="hand">{about.signature}</p>
        {about.gallery?.length > 0 && (
          <div className="about-gallery">
            {about.gallery.map((g) => (
              <figure key={g.image} className="about-pic">
                <img src={g.image} alt={g.alt} loading="lazy" />
              </figure>
            ))}
          </div>
        )}
      </section>
    </>
  );
}
