import { useEffect, useState } from 'react';
import { useReveal } from '../hooks/useReveal';

const STEPS = [
  { name: 'Discover', desc: 'Walk the arenas and find the track that fits you.' },
  { name: 'Learn', desc: 'Sit in on a masterclass from someone shipping it now.' },
  { name: 'Compete', desc: 'Enter an arena. Real judges, real prize pools.' },
  { name: 'Create', desc: 'Use the 72 hours. Ship something that works.' },
  { name: 'Connect', desc: 'Leave with people, not just a certificate.' },
];

export default function Experience() {
  const [ref, isVisible] = useReveal(0.3);
  const [activeIndex, setActiveIndex] = useState(-1);

  useEffect(() => {
    if (!isVisible) return undefined;
    const reduceMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduceMotion) {
      setActiveIndex(STEPS.length - 1);
      return undefined;
    }

    let i = 0;
    setActiveIndex(0);
    const interval = setInterval(() => {
      i += 1;
      if (i >= STEPS.length) {
        clearInterval(interval);
        return;
      }
      setActiveIndex(i);
    }, 550);
    return () => clearInterval(interval);
  }, [isVisible]);

  const fillPct = activeIndex < 0 ? 0 : (activeIndex / (STEPS.length - 1)) * 100;

  return (
    <section className="section" id="experience" ref={ref}>
      <div className="container">
        <div className="section-head" style={{ marginBottom: 0 }}>
          <div>
            <span className="eyebrow">04 — The Experience</span>
            <h2 className="section-head__title">Your 72 hours, mapped.</h2>
          </div>
          <p className="section-head__note">
            Every attendee moves through the same arc — how far you take it is up to you.
          </p>
        </div>

        <div className="experience__track">
          <div className="experience__line">
            <div className="experience__line-fill" style={{ '--fill': `${fillPct}%` }} />
          </div>
          <div className="experience__steps">
            {STEPS.map((step, i) => (
              <div className={`experience__step ${i <= activeIndex ? 'is-active' : ''}`} key={step.name}>
                <div className="experience__dot">
                  <span className="experience__dot-core" />
                </div>
                <span className="experience__step-index mono">{`0${i + 1}`}</span>
                <h3 className="experience__step-name">{step.name}</h3>
                <p className="experience__step-desc">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
