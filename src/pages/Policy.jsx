import { policies, site } from "../content";

export default function Policy({ name }) {
  return (
    <section className="section page narrow">
      <h1>{name}</h1>
      <p>{policies[name]}</p>
      <p>
        <a href={`mailto:${site.email}`}>{site.email}</a>
      </p>
    </section>
  );
}
