import StatBlock from './StatBlock';
import Reveal from './Reveal';

export default function Stats() {
  return (
    <section className="section stats" style={{ paddingTop: 0, paddingBottom: 0, borderTop: 'none' }}>
      <Reveal className="stats__grid">
        <StatBlock target={100} suffix="K+" label="Tech enthusiasts" />
        <StatBlock target={100} suffix="+" label="Events" />
        <StatBlock target={1000} suffix="+" label="Innovators" />
        <StatBlock target={1} pad={2} label="IIT Bombay" />
      </Reveal>
    </section>
  );
}
