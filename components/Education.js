import Reveal from "./Reveal";
import { education } from "../data/portfolio";

export default function Education() {
  return (
    <section className="section" id="education">
      <div className="wrap">
        <Reveal className="section-head">
          <span className="mono">05 — Education</span>
          <h2 className="section-title">
            Study &amp; <em>certification</em>.
          </h2>
        </Reveal>

        <div className="edu">
          {education.map((e, i) => (
            <Reveal className="edu-item" delay={i * 100} key={e.title}>
              <span className="mono">{e.period}</span>
              <h3>{e.title}</h3>
              <p>{e.detail}</p>
              <div className="big">{e.highlight}</div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
