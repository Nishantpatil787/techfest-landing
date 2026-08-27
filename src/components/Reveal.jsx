import { useReveal } from '../hooks/useReveal';

/**
 * Wraps children in a div that fades/rises into place the first
 * time it's scrolled into view. Pass `stagger` to animate direct
 * children one after another (see .reveal-stagger in index.css).
 */
export default function Reveal({
  as: Tag = 'div',
  stagger = false,
  className = '',
  threshold = 0.2,
  ...rest
}) {
  const [ref, isVisible] = useReveal(threshold);
  const base = stagger ? 'reveal-stagger' : 'reveal';
  const classes = [base, isVisible ? 'is-visible' : '', className].filter(Boolean).join(' ');

  return <Tag ref={ref} className={classes} {...rest} />;
}
