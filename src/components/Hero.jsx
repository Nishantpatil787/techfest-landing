import HeroBackground from './HeroBackground';
import Magnetic from './Magnetic';

export default function Hero() {
  return (
    <section className="hero" id="top">
      <HeroBackground />
      <div className="hero__grain" />

      <div className="hero__content">
        <div className="hero__eyebrow-row">
          <span className="eyebrow">Techfest // 2026</span>
          <span className="hero__coords mono">19.1334° N · 72.9133° E — IIT BOMBAY</span>
        </div>

        <h1 className="hero__headline">
          <span className="line"><span>Where curiosity</span></span>
          <span className="line"><span>becomes</span></span>
          <span className="line"><span>creation.</span></span>
        </h1>

        <div className="hero__foot">
          <p className="hero__tagline">
            India&rsquo;s celebration of science, technology and innovation — three days
            where the country&rsquo;s sharpest builders, makers and thinkers converge on
            one campus.
          </p>

          <div className="hero__actions">
            <Magnetic>
              <a href="#events" className="btn btn-primary">
                Explore Techfest
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </a>
            </Magnetic>
            <Magnetic>
              <a href="#story" className="btn btn-ghost">
                Watch the story
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </a>
            </Magnetic>
          </div>
        </div>
      </div>

      <div className="hero__scroll">
        <span>Scroll</span>
        <span className="hero__scroll-line" />
      </div>
    </section>
  );
}
