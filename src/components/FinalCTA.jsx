import Reveal from './Reveal';
import Magnetic from './Magnetic';

export default function FinalCTA() {
  return (
    <section className="section final-cta" id="contact">
      <div className="final-cta__glow" />
      <div className="container">
        <Reveal>
          <span className="eyebrow" style={{ justifyContent: 'center' }}>06 — Join Us</span>
          <h2 className="final-cta__title" style={{ marginTop: 22 }}>
            Ready to build <span className="accent">what&rsquo;s next?</span>
          </h2>
          <div className="final-cta__actions">
            <Magnetic>
              <a href="#events" className="btn btn-primary">
                Register for Techfest
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </a>
            </Magnetic>
            <Magnetic>
              <a href="#events" className="btn btn-ghost">
                Explore events
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </a>
            </Magnetic>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
