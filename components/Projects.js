import Reveal from "./Reveal";
import Spotlight from "./Spotlight";
import { projects } from "../data/portfolio";

export default function Projects() {
  return (
    <section className="section" id="work">
      <div className="wrap">
        <Reveal className="section-head">
          <span className="mono">02 — Selected work</span>
          <h2 className="section-title">
            Things I&apos;ve <em>built</em>.
          </h2>
        </Reveal>

        <div className="bento">
          {projects.map((p, i) => (
            <Reveal key={p.title} delay={i * 120} className={`bento-card c${i}`}>
              <Spotlight />
              <div className="bento-top">
                <span className="mono">0{i + 1}</span>
                <span className="bento-badge">{i === 0 ? "Live product" : "AI platform"}</span>
              </div>
              <div className="bento-body">
                <h3>{p.title}</h3>
                <p className="bento-sub">{p.subtitle}</p>
                <ul>
                  {p.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
              </div>
              <div className="chip-row">
                {p.stack.map((s) => (
                  <span className="chip" key={s}>
                    {s}
                  </span>
                ))}
              </div>
              <div className="bento-links">
                <a href={p.live} target="_blank" rel="noopener noreferrer">
                  View live ↗
                </a>
                <a href={p.github} target="_blank" rel="noopener noreferrer">
                  Source ↗
                </a>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
