import { useCounter } from '../hooks/useCounter';

export default function StatBlock({ target, suffix = '', prefix = '', label, pad = 0 }) {
  const [ref, value] = useCounter(target);
  const display = pad ? String(value).padStart(pad, '0') : value.toLocaleString('en-IN');
  return (
    <div className="stat" ref={ref}>
      <div className="stat__value">
        {prefix && <span className="unit">{prefix}</span>}
        {display}
        {suffix && <span className="unit">{suffix}</span>}
      </div>
      <div className="stat__label">{label}</div>
    </div>
  );
}
