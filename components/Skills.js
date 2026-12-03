import Reveal from "./Reveal";
import { skills } from "../data/portfolio";

export default function Skills() {
  return (
    <section className="section skills-block" id="skills">
      <div className="wrap">
        <Reveal className="section-head">
          <span className="mono">04 — Toolkit</span>
          <h2 className="section-title">
            What I <em>reach for</em>.
          </h2>
        </Reveal>

        <Reveal className="skills">
          {skills.map((group) => (
            <div className="skill-col" key={group.group}>
              <h3>{group.group}</h3>
              <ul>
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
