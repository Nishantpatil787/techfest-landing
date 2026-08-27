import Reveal from './Reveal';

const REASONS = [
  {
    num: '01',
    name: 'Learn',
    desc: 'Sit in on masterclasses and workshops led by researchers and engineers who build this for a living, not just teach it.',
  },
  {
    num: '02',
    name: 'Compete',
    desc: 'Enter arenas with real prize pools and real judges — where a working prototype beats a good slide deck every time.',
  },
  {
    num: '03',
    name: 'Build',
    desc: 'Use the 72 hours to ship something that didn\u2019t exist on Friday: a bot, a pitch, an app, a paper.',
  },
  {
    num: '04',
    name: 'Connect',
    desc: 'Meet the founders, faculty and fellow builders who\u2019ll still be answering your messages a year from now.',
  },
];

export default function WhyTechfest() {
  return (
    <section className="section" id="why">
      <div className="container">
        <Reveal className="section-head" style={{ marginBottom: 8 }}>
          <div>
            <span className="eyebrow">03 — Why Techfest</span>
            <h2 className="section-head__title">Four reasons to show up.</h2>
          </div>
        </Reveal>

        <Reveal stagger className="why__list">
          {REASONS.map((r) => (
            <div className="why__item" key={r.num}>
              <span className="why__num mono">{r.num}</span>
              <h3 className="why__name">{r.name}</h3>
              <p className="why__desc">{r.desc}</p>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
