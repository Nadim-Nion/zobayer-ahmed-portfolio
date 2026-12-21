import { studies } from "../data/profile";
export const Education = () => (
  <section id="Education" className="wrap row">
    <h2>Education</h2>
    <div>
      {studies.map(([year, title, school]) => (
        <article key={year}>
          <small>{year}</small>
          <h3>{title}</h3>
          <p>{school}</p>
        </article>
      ))}
    </div>
  </section>
);
