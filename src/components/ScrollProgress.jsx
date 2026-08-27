export default function ScrollProgress({ progress }) {
  return (
    <div className="scroll-progress" role="presentation" aria-hidden="true">
      <div className="scroll-progress__fill" style={{ '--progress': `${progress}%` }} />
    </div>
  );
}
