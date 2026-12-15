// The line icons of the event layout
const SHAPES = {
  calendar: (
    <>
      <rect height="16" rx="3" width="18" x="3" y="4.5" />
      <path d="M3 9.5h18M8 2.5v4M16 2.5v4" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </>
  ),
  pin: (
    <>
      <path d="M12 21s-7-5.5-7-11a7 7 0 0 1 14 0c0 5.5-7 11-7 11z" />
      <circle cx="12" cy="10" r="2.5" />
    </>
  ),
  check: <path d="m5 12.5 4.5 4.5L19 7.5" />,
};

export default function Icon({ shape, size }: { shape: keyof typeof SHAPES; size: 16 | 18 }) {
  return (
    <svg aria-hidden="true" className="imk-ev__ico" fill="none" height={size} stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" viewBox="0 0 24 24" width={size}>
      {SHAPES[shape]}
    </svg>
  );
}
