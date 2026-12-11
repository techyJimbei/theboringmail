import Route from "../components/Route";
import { faqs } from "../content";

export default function Faqs() {
  return (
    <>
      <section className="section page faq">
        <h1>Before you ask</h1>
        {faqs.map((f) => (
          <details key={f.q}>
            <summary>{f.q}</summary>
            <p>{f.a}</p>
          </details>
        ))}
      </section>
      <Route />
    </>
  );
}
