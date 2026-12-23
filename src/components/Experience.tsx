import { experience } from "../data/experience";
import { Reveal } from "./Reveal";

export function Experience() {
  return (
    <section className="section alt" id="experience">
      <div className="wrap">
        <Reveal>
          <div className="section-head">
            <span className="eyebrow">Experience</span>
            <h2>Where I've worked</h2>
            <p>Professional experience building scalable software solutions in agile, international environments.</p>
          </div>
        </Reveal>

        <div className="timeline">
          {experience.map((entry, i) => {
            const latest = entry.roles[0];
            const first = entry.roles[entry.roles.length - 1];
            return (
              <Reveal key={entry.company} delay={i * 80}>
                <div className="tl-item">
                  <div className="tl-date">
                    {first.start} — {latest.current ? <span className="current">● Present</span> : latest.end}
                  </div>
                  <div className="tl-rule" />
                  <div className="tl-role">
                    <h3>{entry.company}</h3>
                    {entry.summary && <p className="tl-summary">{entry.summary}</p>}
                    <ol className="tl-steps">
                      {entry.roles.map((role) => (
                        <li key={role.role} className={role.current ? "tl-step current" : "tl-step"}>
                          <div className="tl-step-head">
                            <h4>{role.role}</h4>
                            <span className="tl-step-date">
                              {role.start} — {role.current ? "Present" : role.end}
                            </span>
                          </div>
                          <ul>
                            {role.bullets.map((bullet) => (
                              <li key={bullet}>{bullet}</li>
                            ))}
                          </ul>
                          <div className="tech">
                            {role.tech.map((t) => (
                              <span key={t} className="pill">
                                {t}
                              </span>
                            ))}
                          </div>
                        </li>
                      ))}
                    </ol>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
