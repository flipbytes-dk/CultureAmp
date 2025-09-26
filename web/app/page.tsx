import Link from 'next/link';

export default function Home() {
  return (
    <main className="landing">
      <div className="hero">
        <img className="hero-art" src="/hero-art.svg" alt="" aria-hidden="true" />
        <div className="branding">
          <img src="/logo.png" alt="CultureAmp" className="logo" />
        </div>
        <p className="tagline">Measure what matters: behaviour, mindset and culture</p>
        <div className="cta">
          <Link className="btn btn-primary" href="#demo">See a demo</Link>
          <Link className="btn btn-secondary" href="#contact">Talk to us</Link>
        </div>
      </div>

      <section id="demo" className="panel">
        <h2>On-campus assessments, simplified</h2>
        <p>
          Mobile-first, offline-capable assessments built for high-frequency recruiting at scale.
        </p>
      </section>

      <section className="panel">
        <h2>Assessments we offer</h2>
        <div className="tests-grid">
          <article>
            <img src="/icons/ocean.svg" alt="Big Five OCEAN" width={48} height={48} />
            <h3>Big Five (OCEAN)</h3>
            <p>Openness, Conscientiousness, Extraversion, Agreeableness, Neuroticism.</p>
          </article>
          <article title="Internal, non‑vendor DISC‑style workstyle instrument; not affiliated with licensed DISC products.">
            <img src="/icons/disc.svg" alt="DISC‑style workstyle" width={48} height={48} />
            <h3>DISC‑style Workstyle</h3>
            <p>Dominance, Influence, Steadiness, Conscientiousness tendencies (non‑branded).</p>
          </article>
          <article>
            <img src="/icons/ei.svg" alt="Emotional Intelligence" width={48} height={48} />
            <h3>Emotional Intelligence</h3>
            <p>Empathy, self‑regulation, relationship skills, motivation.</p>
          </article>
          <article>
            <img src="/icons/cognitive.svg" alt="Cognitive Ability" width={48} height={48} />
            <h3>Cognitive Ability</h3>
            <p>Numerical, verbal, spatial reasoning and problem solving (GMA).</p>
          </article>
          <article>
            <img src="/icons/culture.svg" alt="Cultural Fit" width={48} height={48} />
            <h3>Cultural Fit</h3>
            <p>Alignment with your values and ways of working (OCAI/SJT).</p>
          </article>
          <article>
            <img src="/icons/leadership.svg" alt="Leadership" width={48} height={48} />
            <h3>Leadership Readiness</h3>
            <p>Decision‑making, collaboration, people leadership, adaptability.</p>
          </article>
          <article>
            <img src="/icons/sjt.svg" alt="Situational Judgement Tests" width={48} height={48} />
            <h3>SJTs</h3>
            <p>Role‑realistic scenarios to assess judgement and communication.</p>
          </article>
          <article>
            <img src="/icons/integrity.svg" alt="Integrity & Work Ethics" width={48} height={48} />
            <h3>Integrity & Work Ethics</h3>
            <p>Honesty, reliability and adherence to policies and standards.</p>
          </article>
          <article>
            <img src="/icons/hogan.svg" alt="Hogan Suite" width={48} height={48} />
            <h3>Hogan Suite</h3>
            <p>HPI, HDS and MVPI for high‑potential and leadership profiling.</p>
          </article>
        </div>
        <p className="footnote">Note: “DISC‑style Workstyle” is an internal, non‑vendor instrument and not a substitute for licensed DISC products.</p>
      </section>

      <footer id="contact" className="footer">
        <p>Ready to elevate your campus hiring?</p>
        <a className="btn btn-primary" href="#">Get in touch</a>
      </footer>
    </main>
  );
}
