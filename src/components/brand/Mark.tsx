interface MarkProps {
  className?: string;
}

/** The poster's mark: the sun behind two peaks, a pine on the right. */
export function LogoMark({ className }: MarkProps) {
  return (
    <svg className={className} viewBox="0 0 120 56" fill="none" aria-hidden="true" focusable="false">
      <g stroke="var(--color-accent)" strokeWidth="2.4" strokeLinecap="round">
        <path d="M34 3v5M20.5 8.5l3 4M47.500 8.500l-3 4M12 19l4.800 1.800" />
      </g>
      <path d="M22.500 31a12.500 12.500 0 0 1 24-7.500L34 36z" fill="var(--color-accent)" />
      <path
        d="M2 52 26 34l6 4L56 10l15 17 5-4 20 25"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      <path d="M56 10l-3 14 5-3 4 7" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
      <path d="M106 20l8 12h-4l6 9h-5l6 9h-22l6-9h-5l6-9h-4zM104.700 50h2.600v5h-2.600z" fill="currentColor" />
    </svg>
  );
}
