// AURELITH mark: a faceted "A" — the crown of a stone seen in profile, with the table as crossbar.
export function Mark({ size = 28 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden>
      <path d="M16 2 L29 28 H3 Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M9.6 17 H22.4" stroke="currentColor" strokeWidth="1.4" />
      <path d="M16 2 L12.4 17 L16 28 L19.6 17 Z" stroke="currentColor" strokeWidth="0.9" opacity="0.65" />
    </svg>
  );
}

export function Wordmark() {
  return (
    <span className="wordmark">
      <Mark />
      <span>AURELITH</span>
    </span>
  );
}
