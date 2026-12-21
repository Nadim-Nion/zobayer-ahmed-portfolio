import { Files, MessagesSquare } from "lucide-react";
const groups = [
  {
    icon: Files,
    title: "Office management",
    items: ["Microsoft Word", "Microsoft Excel", "Internet browsing"],
  },
  {
    icon: MessagesSquare,
    title: "Communication",
    items: ["English", "Bengali"],
    detail: "Speaking, listening, reading and writing",
  },
];
export const Skills = () => (
  <section id="Skills" className="wrap row">
    <h2>Skills</h2>
    <div className="grid gap-5">
      {groups.map(({ icon: Icon, title, items, detail }) => (
        <article key={title} className="skill">
          <Icon />
          <h3>{title}</h3>
          <ul className="flex flex-wrap gap-2">
            {items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          {detail && <p>{detail}</p>}
        </article>
      ))}
    </div>
  </section>
);
