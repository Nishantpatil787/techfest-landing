import Reveal from './Reveal';
import {
  IconRobotics,
  IconCode,
  IconSecurity,
  IconSpace,
  IconDesign,
  IconVenture,
} from './icons';

const EVENTS = [
  {
    index: '01',
    name: 'AI & Robotics',
    desc: 'Autonomous bots, machine-vision challenges and live robot combat on the main arena floor.',
    Icon: IconRobotics,
    accent: '#ff5a1f',
  },
  {
    index: '02',
    name: 'Coding',
    desc: 'Overnight hackathons and algorithmic sprints judged on speed, elegance and real-world use.',
    Icon: IconCode,
    accent: '#ffb703',
  },
  {
    index: '03',
    name: 'Cybersecurity',
    desc: 'Capture-the-flag competitions built with vulnerabilities pulled from actual production systems.',
    Icon: IconSecurity,
    accent: '#5fe3f0',
  },
  {
    index: '04',
    name: 'Space & Science',
    desc: 'Rocketry, satellite design and open talks from researchers working on India\u2019s space programme.',
    Icon: IconSpace,
    accent: '#ff5a1f',
  },
  {
    index: '05',
    name: 'Design & Innovation',
    desc: 'Product and hardware prototyping tracks, from first sketch to a working demo by Sunday.',
    Icon: IconDesign,
    accent: '#ffb703',
  },
  {
    index: '06',
    name: 'Entrepreneurship',
    desc: 'Pitch rooms, founder panels and a startup showcase in front of active early-stage investors.',
    Icon: IconVenture,
    accent: '#5fe3f0',
  },
];

export default function Events() {
  return (
    <section className="section" id="events">
      <div className="container">
        <Reveal className="section-head">
          <div>
            <span className="eyebrow">02 — Competitions</span>
            <h2 className="section-head__title">Find your arena.</h2>
          </div>
          <p className="section-head__note">
            Six tracks, one campus. Every arena is judged by people who work in the field —
            not just study it.
          </p>
        </Reveal>

        <Reveal stagger className="events__grid">
          {EVENTS.map(({ index, name, desc, Icon, accent }) => (
            <a
              href="#contact"
              className="event-card"
              key={index}
              style={{ '--card-accent': accent }}
            >
              <div className="event-card__top">
                <span className="event-card__index mono">{index}</span>
                <Icon className="event-card__icon" />
              </div>
              <div className="event-card__body">
                <h3 className="event-card__name">{name}</h3>
                <p className="event-card__desc">{desc}</p>
              </div>
              <svg className="event-card__arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M7 17 17 7M9 7h8v8" />
              </svg>
            </a>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
