import DigitalTwinChat from "./components/DigitalTwinChat";
import {
  certifications,
  experience,
  focusAreas,
  strengths,
  tools,
} from "./careerProfile";

export default function Home() {
  return (
    <main className="page-shell" data-testid="home-page">
      <section className="hero section-card" data-testid="hero-section">
        <div className="hero-copy" data-testid="hero-copy">
          <p className="eyebrow" data-testid="hero-eyebrow">QA Automation Engineer</p>
          <h1 data-testid="hero-name">Listya Widyasari</h1>
          <p className="lede" data-testid="hero-lede">
            Building calm, reliable release pipelines through Playwright
            automation, API validation, and thoughtful quality engineering.
          </p>
          <p className="summary" data-testid="hero-summary">
            Four years of software testing and automation experience across
            modern web products, with a strong focus on CI/CD integration,
            regression confidence, and user-centered quality.
          </p>

          <div className="contact-grid" data-testid="contact-grid">
            <a
              href="mailto:widyasari.listya@gmail.com"
              data-testid="contact-email"
            >
              widyasari.listya@gmail.com
            </a>
            <a href="tel:07399711234" data-testid="contact-phone">07399711234</a>
            <a
              href="https://www.linkedin.com/in/listyaw1dy"
              target="_blank"
              rel="noreferrer"
              data-testid="contact-linkedin"
            >
              LinkedIn
            </a>
            <a
              href="https://github.com/sikami"
              target="_blank"
              rel="noreferrer"
              data-testid="contact-github"
            >
              GitHub
            </a>
          </div>
        </div>

        <div className="hero-aside" data-testid="hero-aside">
          <div className="stat-card" data-testid="hero-location-card">
            <span data-testid="hero-location-label">Based in</span>
            <strong data-testid="hero-location-value">Oxfordshire, UK</strong>
            <p data-testid="hero-location-description">
              Open to UK remote or hybrid roles. British citizen.
            </p>
          </div>
          <div className="stat-card" data-testid="hero-specialism-card">
            <span data-testid="hero-specialism-label">Specialising in</span>
            <strong data-testid="hero-specialism-value">
              Automation, API testing, and release confidence
            </strong>
            <p data-testid="hero-specialism-description">
              Experienced in building dependable regression coverage and
              improving quality signals across modern product teams.
            </p>
          </div>
        </div>
      </section>

      <section className="section-grid" data-testid="overview-section">
        <article className="section-card intro-panel" data-testid="snapshot-card">
          <p className="section-label" data-testid="snapshot-label">Professional Snapshot</p>
          <h2 data-testid="snapshot-heading">
            Quality work that is technical, practical, and steady under pressure.
          </h2>
          <p data-testid="snapshot-description">
            My approach blends automation engineering with a tester&apos;s
            instinct for risk. I care about the details that affect real users,
            but I also enjoy the systems side of quality: pipelines, coverage,
            reliability, and the habits that help teams ship with confidence.
          </p>
        </article>

        <article className="section-card" data-testid="focus-card">
          <p className="section-label" data-testid="focus-label">Core Focus</p>
          <ul className="pill-list" data-testid="focus-list">
            {focusAreas.map((item, index) => (
              <li key={item} data-testid={`focus-item-${index}`}>
                {item}
              </li>
            ))}
          </ul>
        </article>
      </section>

      <DigitalTwinChat />

      <section className="section-card experience-card" data-testid="experience-section">
        <div className="section-heading" data-testid="experience-heading-group">
          <p className="section-label" data-testid="experience-label">Experience</p>
          <h2 data-testid="experience-heading">
            Career path across testing, automation, product operations, and communication-heavy roles.
          </h2>
        </div>
        <div className="timeline" data-testid="experience-timeline">
          {experience.map((job, index) => (
            <article
              className="timeline-item"
              key={`${job.company}-${job.role}`}
              data-testid={`experience-item-${index}`}
            >
              <div className="timeline-meta" data-testid={`experience-meta-${index}`}>
                <span data-testid={`experience-period-${index}`}>{job.period}</span>
                <span data-testid={`experience-location-${index}`}>{job.location}</span>
              </div>
              <div className="timeline-content" data-testid={`experience-content-${index}`}>
                <h3 data-testid={`experience-role-${index}`}>
                  {job.role}
                  <span data-testid={`experience-company-${index}`}>{job.company}</span>
                </h3>
                <ul data-testid={`experience-points-${index}`}>
                  {job.points.map((point, pointIndex) => (
                    <li
                      key={point}
                      data-testid={`experience-point-${index}-${pointIndex}`}
                    >
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="three-up" data-testid="credentials-section">
        <article className="section-card" data-testid="certifications-card">
          <p className="section-label" data-testid="certifications-label">Certification</p>
          <ul className="detail-list" data-testid="certifications-list">
            {certifications.map((item, index) => (
              <li key={item} data-testid={`certification-item-${index}`}>
                {item}
              </li>
            ))}
          </ul>
        </article>

        <article className="section-card" data-testid="tools-card">
          <p className="section-label" data-testid="tools-label">Language & Tools</p>
          <ul className="pill-list compact" data-testid="tools-list">
            {tools.map((item, index) => (
              <li key={item} data-testid={`tool-item-${index}`}>
                {item}
              </li>
            ))}
          </ul>
        </article>

        <article className="section-card" data-testid="strengths-card">
          <p className="section-label" data-testid="strengths-label">Professional Strengths</p>
          <ul className="detail-list" data-testid="strengths-list">
            {strengths.map((item, index) => (
              <li key={item} data-testid={`strength-item-${index}`}>
                {item}
              </li>
            ))}
          </ul>
        </article>
      </section>

      <section className="section-grid" data-testid="additional-info-section">
        <article className="section-card" data-testid="interests-card">
          <p className="section-label" data-testid="interests-label">Personal Interest</p>
          <p data-testid="interests-description">
            I enjoy problem solving, coding, cooking, and mindfulness practice.
            I regularly attend meditation retreats and spend time walking in
            nature.
          </p>
        </article>

        <article className="section-card" data-testid="references-card">
          <p className="section-label" data-testid="references-label">References</p>
          <p data-testid="references-description">Available upon request.</p>
        </article>
      </section>
    </main>
  );
}
