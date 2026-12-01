export function LogoMark({ size = 28 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <rect x="2" y="2" width="60" height="60" rx="16" fill="#5a3fc8" />
      <path d="M19 22 L30 32 L19 42" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="34" y="39" width="13" height="6" rx="3" fill="#fff" />
    </svg>
  );
}

export function Logo({ label }: { label: string }) {
  return (
    <a href="#top" className="logo" aria-label={label}>
      <LogoMark />
      <span>Promptolog</span>
    </a>
  );
}
