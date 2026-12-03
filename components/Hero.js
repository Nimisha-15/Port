import Reveal from "./Reveal";
import Spotlight from "./Spotlight";
import RoleRotator from "./RoleRotator";
import CountUp from "./CountUp";
import { profile, stats } from "../data/portfolio";

const stack = ["Next.js", "React", "TypeScript", "Node.js", "MongoDB", "AWS S3", "OpenAI API", "Tailwind"];
const roles = ["Software Developer" ,"Full-Stack Developer", "Next.js Engineer", "React Specialist", "AI / ML Builder"];

export default function Hero() {
  return (
    <>
      <section className="hero dyn-hero" id="top">
        <div className="mesh" aria-hidden="true">
          <span className="blob b1" />
          <span className="blob b2" />
          <span className="blob b3" />
        </div>
        <Spotlight />
        <div className="wrap">
          <Reveal className="hero-top">
            <span className="mono live">Available for Software Developer roles</span>
            <span className="mono">{profile.location}</span>
          </Reveal>

          <h1 className="hero-name dyn-name">
            <span className="line">
              <span>Nimisha</span>
            </span>
            <span className="line">
              <span>
                <em>Kumari</em>
              </span>
            </span>
          </h1>

          <div className="role-line">
            <span className="mono">I am a</span>
            <RoleRotator words={roles} />
          </div>

          <div className="hero-bottom">
            <Reveal delay={200}>
              <p className="hero-lede">{profile.tagline}</p>
            </Reveal>
            <Reveal delay={260} className="hero-facts">
              {stats.map((s) => (
                <div key={s.label}>
                  <span>{s.label}</span>
                  <strong className="serif" style={{ fontSize: 28 }}>
                    <CountUp value={s.value} />
                  </strong>
                </div>
              ))}
            </Reveal>
            <Reveal delay={320}>
              <a className="cta" href="#work" data-magnetic="">
                See selected work <span className="arr">↗</span>
              </a>
            </Reveal>
          </div>
        </div>
      </section>

      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {[...stack, ...stack].map((s, i) => (
            <span key={i}>{s}</span>
          ))}
        </div>
      </div>
      <div className="marquee alt" aria-hidden="true">
        <div className="marquee-track reverse">
          {[...stack.slice().reverse(), ...stack.slice().reverse()].map((s, i) => (
            <span key={i}>{s}</span>
          ))}
        </div>
      </div>
    </>
  );
}
