import Reveal from './Reveal';

const PILLARS = [
  {
    index: '01',
    name: 'Science',
    desc: 'Talks and demonstrations that trace ideas from raw hypothesis to working proof.',
  },
  {
    index: '02',
    name: 'Technology',
    desc: 'Hands-on builds across robotics, software and hardware, judged by people shipping it for real.',
  },
  {
    index: '03',
    name: 'Innovation',
    desc: 'A launchpad for early-stage ventures, prototypes and ideas still finding their shape.',
  },
  {
    index: '04',
    name: 'People',
    desc: 'Ninety thousand plus minds — students, founders, researchers — in one place, at once.',
  },
];

export default function Intro() {
  return (
    <section className="section" id="about">
      <div className="container intro__grid">
        <Reveal>
          <span className="eyebrow">About Techfest</span>
          <h2 className="intro__lead" style={{ marginTop: 22 }}>
            More than a festival. <em>It's Asia's largest science and technology gathering,
            built by students, for anyone who builds.</em>
          </h2>
          <p className="intro__copy">
            Since 1998, Techfest has turned IIT Bombay into a working laboratory for three days
            every year — a place where a robotics team from Manipur, a founder from Bengaluru and
            a professor from MIT end up debating the same whiteboard. It isn&rsquo;t a trade show.
            It&rsquo;s where the next decade of Indian technology gets its first public draft.
          </p>
        </Reveal>

        <Reveal stagger className="intro__pillars">
          {PILLARS.map((p) => (
            <div className="intro__pillar" key={p.index}>
              <span className="intro__pillar-index mono">{p.index}</span>
              <div>
                <h3 className="intro__pillar-name">{p.name}</h3>
                <p className="intro__pillar-desc">{p.desc}</p>
              </div>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
