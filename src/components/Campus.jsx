import Reveal from './Reveal';
import CampusArt from './CampusArt';

export default function Campus() {
  return (
    <section className="section" id="campus">
      <div className="container campus">
        <Reveal>
          <span className="eyebrow campus__copy-eyebrow">05 — The Campus</span>
          <h2 className="campus__title">Built at IIT Bombay.</h2>
          <p className="campus__text">
            Every arena, workshop and pitch room sits inside the same 550-acre campus that
            has trained engineers, founders and researchers for over six decades. Techfest
            takes it over completely — lecture halls become hackathon floors, courtyards
            become rocketry launch pads.
          </p>
          <div className="campus__facts">
            <div>
              <div className="campus__fact-val">550</div>
              <div className="campus__fact-label">Acres of campus</div>
            </div>
            <div>
              <div className="campus__fact-val">1958</div>
              <div className="campus__fact-label">Founded</div>
            </div>
            <div>
              <div className="campus__fact-val">72</div>
              <div className="campus__fact-label">Hours, non-stop</div>
            </div>
            <div>
              <div className="campus__fact-val">1998</div>
              <div className="campus__fact-label">First Techfest</div>
            </div>
          </div>
        </Reveal>

        <Reveal>
          <CampusArt />
        </Reveal>
      </div>
    </section>
  );
}
