import Image from "next/image";

import { projects } from "../constants/constants";

// Hung like pictures: one large, two wide, three phones, one large. Follows the order of `projects`.
const LAYOUT = ["feature amber", "half lilac", "half navy", "third navy", "third amber", "third lilac", "feature lilac flip"];

export const Work = () => (
  <section id="work" className="wrap">
    <h2 data-paint="">Work</h2>
    <div className="wall">
      {projects.map((p, i) => {
        const links = [
          { label: "Visit site", href: p.live },
          { label: "Code", href: p.source },
          { label: "Admin code", href: p.adminSource },
        ].filter((l) => l.href);
        const phone = p.cover.height > p.cover.width;
        return (
          <article key={p.id} data-project={p.title} className={LAYOUT[i] ?? "half lilac"}>
            <div data-paint="" className={phone ? "panel phones" : "panel"}>
              <Image src={p.cover.src} alt={`Screenshots of ${p.title}`} width={p.cover.width} height={p.cover.height} sizes="(max-width: 800px) 90vw, 640px" />
            </div>
            <div className="label">
              <h3>{p.title}</h3>
              <p className="medium">{p.tags.join(", ")}</p>
              <p>{p.description}</p>
              <p className="links">
                {links.map((l) => (
                  <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer" aria-label={`${l.label}: ${p.title}`}>{l.label}</a>
                ))}
              </p>
            </div>
          </article>
        );
      })}
    </div>
  </section>
);
