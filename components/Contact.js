import Reveal from "./Reveal";
import { profile } from "../data/portfolio";

export default function Contact() {
  return (
    <section className="section contact-block" id="contact">
      <div className="wrap">
        <Reveal className="section-head">
          <span className="mono">06 — Contact</span>
          <div>
            <p className="about-statement" style={{ fontSize: "clamp(22px, 2.6vw, 32px)" }}>
              Open to Software Developer roles where I can ship real products.
            </p>
          </div>
        </Reveal>

        <Reveal>
          <p className="contact-big">
            <a href={`mailto:${profile.email}`}>
              Say <em>hello</em>.
            </a>
          </p>
        </Reveal>

        <Reveal className="contact-row" delay={120}>
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
          <a href={`tel:${profile.phoneHref}`}>{profile.phone}</a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn ↗
          </a>
          <a href={profile.github} target="_blank" rel="noopener noreferrer">
            GitHub ↗
          </a>
        </Reveal>
      </div>
    </section>
  );
}
