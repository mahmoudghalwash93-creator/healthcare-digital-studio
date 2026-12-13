const paths: Record<string, React.ReactNode> = {
  stethoscope: (
    <>
      <path d="M5 3v6a4 4 0 0 0 8 0V3" />
      <path d="M9 13v2a5 5 0 0 0 5 5 4 4 0 0 0 4-4v-2" />
      <circle cx="18" cy="10" r="2.2" />
      <path d="M3 3h4M11 3h4" />
    </>
  ),
  building: (
    <>
      <path d="M4 21V6.5A1.5 1.5 0 0 1 5.5 5H13a1.5 1.5 0 0 1 1.5 1.5V21" />
      <path d="M14.5 10H19a1 1 0 0 1 1 1v10" />
      <path d="M3 21h18" />
      <path d="M8 9h3M8 13h3M8 17h3M17 14h1M17 17h1" />
    </>
  ),
  target: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <circle cx="12" cy="12" r="4.5" />
      <circle cx="12" cy="12" r="1" />
    </>
  ),
  calendar: (
    <>
      <rect x="3.5" y="5" width="17" height="15.5" rx="2.5" />
      <path d="M3.5 10h17M8 3.5V6.5M16 3.5V6.5" />
      <path d="M8.5 14.5h3M8.5 17.5h6" />
    </>
  ),
  file: (
    <>
      <path d="M6 3.5h7l5 5V20a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V4.5a1 1 0 0 1 1-1Z" />
      <path d="M13 3.5V9h5" />
      <path d="M8.5 13h6M8.5 16.5h4" />
    </>
  ),
  shield: (
    <>
      <path d="M12 3.2 5 6v6c0 4.2 2.9 7.4 7 8.8 4.1-1.4 7-4.6 7-8.8V6l-7-2.8Z" />
      <path d="m9 12.2 2.2 2.2L15.4 10" />
    </>
  ),
  arrow: <path d="M5 12h13m-5.5-5.5L18.5 12l-6 5.5" />,
};

export function Icon({ name, className = "h-5 w-5" }: { name: string; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {paths[name] ?? paths.target}
    </svg>
  );
}
