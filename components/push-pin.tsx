interface PushPinProps {
  className?: string;
}

export function PushPin({ className = "" }: PushPinProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 80 80"
      fill="none"
      aria-hidden="true"
    >
      {/* Cast shadow on paper */}
      <ellipse cx="48" cy="54" rx="13" ry="5.5" transform="rotate(-14 48 54)" fill="rgba(22, 24, 18, 0.22)" />
      <path d="M36 58L48 44" stroke="rgba(22, 24, 18, 0.18)" strokeWidth="4" strokeLinecap="round" />
      {/* Metal needle */}
      <path d="M39 43L33 60L42 46Z" fill="#d8d4c8" stroke="#1f231e" strokeWidth="1.6" strokeLinejoin="round" />
      {/* Lower circular base */}
      <ellipse cx="43" cy="36" rx="13" ry="9" transform="rotate(24 43 36)" fill="#d62f26" stroke="#1f231e" strokeWidth="2.2" />
      {/* Stem neck */}
      <path d="M39 30L46 18L55 23L48 35Z" fill="#e53935" stroke="#1f231e" strokeWidth="2.1" strokeLinejoin="round" />
      {/* Top dome cap */}
      <ellipse cx="51" cy="17" rx="10" ry="7" transform="rotate(24 51 17)" fill="#f0473c" stroke="#1f231e" strokeWidth="2.2" />
      {/* Specular highlights */}
      <ellipse cx="48" cy="14" rx="3.4" ry="1.8" transform="rotate(20 48 14)" fill="#ffaba4" />
      <path d="M35 34C36 30 40 29 43 30" stroke="#ff9d96" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}
