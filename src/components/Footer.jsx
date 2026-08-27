const YEAR = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div>
            <div className="footer__brand">
              TECHFEST<span>.</span>
            </div>
            <p className="footer__desc">
              IIT Bombay&rsquo;s annual science and technology festival — India&rsquo;s largest
              student-run gathering of builders, researchers and founders.
            </p>
          </div>

          <div className="footer__col">
            <div className="footer__col-title">Explore</div>
            <a href="#events">Events</a>
            <a href="#events">Competitions</a>
            <a href="#experience">Workshops</a>
            <a href="#about">About</a>
          </div>

          <div className="footer__col">
            <div className="footer__col-title">Techfest</div>
            <a href="#why">Why Techfest</a>
            <a href="#campus">Campus</a>
            <a href="#contact">Register</a>
            <a href="#contact">Sponsor</a>
          </div>

          <div className="footer__col">
            <div className="footer__col-title">Contact</div>
            <a href="mailto:hello@techfest.org">hello@techfest.org</a>
            <a href="#contact">IIT Bombay, Powai</a>
            <a href="#contact">Mumbai 400076, IN</a>
          </div>
        </div>

        <div className="footer__bottom">
          <span>© {YEAR} Techfest, IIT Bombay. Concept redesign — not an official site.</span>
          <div className="footer__socials">
            <a href="#top" aria-label="Instagram">IG</a>
            <a href="#top" aria-label="X / Twitter">X</a>
            <a href="#top" aria-label="LinkedIn">IN</a>
            <a href="#top" aria-label="YouTube">YT</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
