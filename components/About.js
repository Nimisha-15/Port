import Reveal from "./Reveal";
import { about, focus } from "../data/portfolio";

export default function About() {
  return (
    <section className="section" id="about">
      <div className="wrap">
        <Reveal className="section-head">
          <span className="mono">01 — About</span>
          <p className="about-statement">
            I turn messy editorial workflows into <em>calm, reliable</em> software, from the editor to the server.
          </p>
        </Reveal>

        <div className="about-body">
          <Reveal>
            <span className="mono label">Profile</span>
          </Reveal>
          {about.map((p, i) => (
            <Reveal delay={100 + i * 100} key={i}>
              <p>{p}</p>
            </Reveal>
          ))}
        </div>

        <Reveal className="focus-list" delay={150}>
          {focus.map((f) => (
            <div key={f.title}>
              <b>{f.title}</b>
              <small>{f.text}</small>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
