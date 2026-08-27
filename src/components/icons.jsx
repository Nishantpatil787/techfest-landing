const common = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.4,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
};

export function IconRobotics(props) {
  return (
    <svg viewBox="0 0 32 32" {...common} {...props}>
      <rect x="8" y="12" width="16" height="12" rx="2" />
      <path d="M16 12V7" />
      <circle cx="16" cy="5" r="2" />
      <circle cx="12.5" cy="18" r="1.6" />
      <circle cx="19.5" cy="18" r="1.6" />
      <path d="M8 16H4M24 16h4M8 22l-3 3M24 22l3 3" />
    </svg>
  );
}

export function IconCode(props) {
  return (
    <svg viewBox="0 0 32 32" {...common} {...props}>
      <path d="M11 10 4 16l7 6M21 10l7 6-7 6" />
      <path d="M18 8l-4 16" />
    </svg>
  );
}

export function IconSecurity(props) {
  return (
    <svg viewBox="0 0 32 32" {...common} {...props}>
      <path d="M16 4l10 4v7c0 7-4.5 11.5-10 13-5.5-1.5-10-6-10-13V8z" />
      <path d="M12 16l3 3 5-6" />
    </svg>
  );
}

export function IconSpace(props) {
  return (
    <svg viewBox="0 0 32 32" {...common} {...props}>
      <ellipse cx="16" cy="16" rx="12" ry="5" transform="rotate(-24 16 16)" />
      <circle cx="16" cy="16" r="5" />
      <circle cx="21" cy="10" r="1.2" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function IconDesign(props) {
  return (
    <svg viewBox="0 0 32 32" {...common} {...props}>
      <path d="M6 22 20 8l4 4-14 14H6z" />
      <path d="M17 11l4 4" />
      <circle cx="24" cy="8" r="2" />
    </svg>
  );
}

export function IconVenture(props) {
  return (
    <svg viewBox="0 0 32 32" {...common} {...props}>
      <path d="M5 24h22" />
      <path d="M9 24V16M15.5 24V10M22 24v-7" />
      <path d="M20 8l3-2 2 3" />
    </svg>
  );
}
