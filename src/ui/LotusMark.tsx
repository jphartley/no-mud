export function LotusMark({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 64 64" aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" strokeLinecap="round">
        <path d="M32 40c-1.5-8-1.2-16 0-24 1.2 8 1.5 16 0 24z" />
        <path d="M32 40c-7-1-13-5-18-12 6 1.5 12 6 18 12z" />
        <path d="M32 40c7-1 13-5 18-12-6 1.5-12 6-18 12z" />
        <path d="M32 42c-9 1-16 6-20 14 7-3 14-8 20-14z" />
        <path d="M32 42c9 1 16 6 20 14-7-3-14-8-20-14z" />
        <path d="M32 43c-6 4-8 10-8 16 4-5 7-10 8-16z" />
        <path d="M32 43c6 4 8 10 8 16-4-5-7-10-8-16z" />
      </g>
      <circle cx="32" cy="41" r="2.4" fill="currentColor" stroke="none" />
    </svg>
  );
}
