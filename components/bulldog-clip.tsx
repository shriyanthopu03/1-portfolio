interface BulldogClipProps {
  variant: "brass" | "navy";
  className?: string;
}

export function BulldogClip({ variant, className = "" }: BulldogClipProps) {
  const isBrass = variant === "brass";
  const gradId = isBrass ? "bulldogBrassGrad" : "bulldogNavyGrad";
  const jawId = isBrass ? "bulldogBrassJaw" : "bulldogNavyJaw";
  const strokeColor = isBrass ? "#7d6428" : "#061b2c";

  return (
    <svg
      className={className}
      viewBox="0 0 180 96"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
          {isBrass ? (
            <>
              <stop offset="0%" stopColor="#efe0a0" />
              <stop offset="38%" stopColor="#d4b861" />
              <stop offset="72%" stopColor="#b89842" />
              <stop offset="100%" stopColor="#e8d284" />
            </>
          ) : (
            <>
              <stop offset="0%" stopColor="#1b567e" />
              <stop offset="40%" stopColor="#0f3854" />
              <stop offset="78%" stopColor="#082438" />
              <stop offset="100%" stopColor="#164a6e" />
            </>
          )}
        </linearGradient>
        <linearGradient id={jawId} x1="0" y1="0" x2="0" y2="1">
          {isBrass ? (
            <>
              <stop offset="0%" stopColor="#faf0bd" />
              <stop offset="34%" stopColor="#d4b457" />
              <stop offset="68%" stopColor="#856822" />
              <stop offset="100%" stopColor="#ebd37f" />
            </>
          ) : (
            <>
              <stop offset="0%" stopColor="#286e9c" />
              <stop offset="36%" stopColor="#0e344f" />
              <stop offset="70%" stopColor="#041522" />
              <stop offset="100%" stopColor="#184d73" />
            </>
          )}
        </linearGradient>
      </defs>

      {/* Cast shadow on paper */}
      <rect
        x="16"
        y="76"
        width="148"
        height="12"
        rx="6"
        fill="rgba(22, 24, 18, 0.22)"
      />

      {/* Side hinge pins */}
      <rect x="61" y="42" width="5" height="9" rx="2" fill={isBrass ? "#d8c47a" : "#3a5a72"} stroke={strokeColor} strokeWidth="1" />
      <rect x="114" y="42" width="5" height="9" rx="2" fill={isBrass ? "#d8c47a" : "#3a5a72"} stroke={strokeColor} strokeWidth="1" />

      {/* Handle tab */}
      <path
        d="M66 56L67 34C67 24 72 19 77 18C79 9 84 6 90 6C96 6 101 9 103 18C108 19 113 24 113 34L114 56Z"
        fill={`url(#${gradId})`}
        stroke={strokeColor}
        strokeWidth="1.8"
        strokeLinejoin="round"
      />

      {/* Hanging hole */}
      <circle
        cx="90"
        cy="17"
        r="5.2"
        fill="#0c3426"
        stroke={strokeColor}
        strokeWidth="1.3"
      />

      {/* Subtle stamped ridge */}
      <path
        d="M78 36H102L90 44L78 36Z"
        fill="none"
        stroke={isBrass ? "rgba(92, 70, 20, 0.35)" : "rgba(255, 255, 255, 0.2)"}
        strokeWidth="1.2"
      />

      {/* Wide clamping jaw */}
      <path
        d="M12 66C12 58 20 53 32 53H148C160 53 168 58 168 66L170 79H10L12 66Z"
        fill={`url(#${jawId})`}
        stroke={strokeColor}
        strokeWidth="1.8"
        strokeLinejoin="round"
      />

      {/* Crisp glossy horizontal highlight bar */}
      <rect
        x="18"
        y="61"
        width="144"
        height="4"
        rx="2"
        fill={isBrass ? "rgba(255, 252, 224, 0.65)" : "rgba(180, 224, 255, 0.34)"}
      />
    </svg>
  );
}
