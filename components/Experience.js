import Reveal from "./Reveal";
import { experience } from "../data/portfolio";

export default function Experience() {
  return (
    <section className="section" id="experience">
      <div className="wrap">
        <Reveal className="section-head">
          <span className="mono">03 — Experience</span>
          <h2 className="section-title">
            Where I&apos;ve <em>worked</em>.
          </h2>
        </Reveal>

        {experience.map((job, i) => (
          <Reveal className="role" key={job.company} delay={i * 80}>
            <div>
              <span className="mono">{job.period}</span>
              <p className="company">{job.company}</p>
              <span className="mono">{job.location}</span>
            </div>
            <div>
              <h3>{job.role}</h3>
              <ul style={{ marginTop: 28 }}>
                {job.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
