import { useRef } from 'react';

/**
 * Subtle magnetic hover effect: the wrapped element nudges toward
 * the cursor within its bounds, then eases back on mouse leave.
 * Pointer-based only, so it's inert on touch devices by default.
 */
export default function Magnetic({ children, strength = 0.35 }) {
  const ref = useRef(null);

  const handleMove = (e) => {
    const node = ref.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    const x = e.clientX - (rect.left + rect.width / 2);
    const y = e.clientY - (rect.top + rect.height / 2);
    node.style.transform = `translate(${x * strength}px, ${y * strength}px)`;
  };

  const handleLeave = () => {
    const node = ref.current;
    if (!node) return;
    node.style.transform = 'translate(0, 0)';
  };

  return (
    <span
      ref={ref}
      className="magnetic"
      onPointerMove={(e) => e.pointerType === 'mouse' && handleMove(e)}
      onPointerLeave={handleLeave}
      style={{ transition: 'transform 0.35s cubic-bezier(0.16,1,0.3,1)' }}
    >
      {children}
    </span>
  );
}
