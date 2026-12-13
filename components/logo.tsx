export function LogoMark({ className = "" }: { className?: string }) {
  return (
    <span
      className={`relative inline-flex h-9 w-9 items-center justify-center rounded-[10px] bg-jade text-bone ${className}`}
      aria-hidden="true"
    >
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M12 3.2v17.6M3.2 12h17.6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" opacity="0.35" />
        <path d="M5.4 14.2h3.1l1.9-4.6 2.4 7 1.7-3.6h4.1" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}

export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`font-display text-[15px] leading-tight tracking-tight ${className}`}>
      Healthcare Digital <span className="italic text-jade">Studio</span>
    </span>
  );
}
