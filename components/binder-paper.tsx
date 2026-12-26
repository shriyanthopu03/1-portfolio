import type { ReactNode } from "react";

interface BinderPaperProps {
  children: ReactNode;
  className?: string;
}

export function BinderPaper({ children, className = "" }: BinderPaperProps) {
  return (
    <article
      className={`binder-paper ${className}`}
      data-cursor-theme="light"
    >
      {/* Background SVG matching hand-drawn binder-clip stacked paper */}
      <svg
        className="binder-paper__art"
        viewBox="0 0 320 270"
        fill="none"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        {/* Stacked back sheet peeking left */}
        <path
          d="M20 42L10 248L282 256L294 48Z"
          fill="#f1f0e2"
          stroke="#2c2f2a"
          strokeWidth="3.2"
          strokeLinejoin="round"
        />
        {/* Middle stacked sheet */}
        <path
          d="M24 38L16 242L288 250L298 44Z"
          fill="#f7f6ea"
          stroke="#2c2f2a"
          strokeWidth="3.2"
          strokeLinejoin="round"
        />
        {/* Front warm cream sheet with bottom-right curled cutout */}
        <path
          d="M28 36C110 38 205 34 300 38C302 104 304 168 302 214L272 246C188 249 102 248 22 240C25 170 28 100 28 36Z"
          fill="#fcfbed"
          stroke="#2c2f2a"
          strokeWidth="3.4"
          strokeLinejoin="round"
        />
        {/* Bottom-right flipped page curl */}
        <path
          d="M302 214C292 220 281 220 271 217C274 228 273 237 272 246C285 239 294 227 302 214Z"
          fill="#eae9da"
          stroke="#2c2f2a"
          strokeWidth="3.2"
          strokeLinejoin="round"
        />
        {/* Subtle left crease line */}
        <path
          d="M29 44C32 108 30 172 26 236"
          stroke="#2c2f2a"
          strokeWidth="1.6"
          opacity="0.16"
          strokeLinecap="round"
        />
      </svg>

      {/* Hand-drawn taupe binder clip with white wire handle */}
      <svg
        className="binder-paper__clip"
        viewBox="0 0 110 66"
        fill="none"
        aria-hidden="true"
      >
        {/* Soft clip shadow on top edge of paper */}
        <ellipse cx="56" cy="57" rx="34" ry="6" fill="rgba(40, 38, 30, 0.14)" />
        {/* Taupe clip body */}
        <path
          d="M16 27C28 24 72 23 92 25C93 36 93 45 91 52C68 54 36 55 18 54C16 45 15 36 16 27Z"
          fill="#756d5f"
          stroke="#2c2f2a"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        {/* Rolled bottom jaw bar */}
        <path
          d="M15 49C36 46 72 45 94 48C95 51 94 54 90 55C70 57 38 58 18 56C14 55 13 52 15 49Z"
          fill="#696154"
          stroke="#2c2f2a"
          strokeWidth="2.8"
          strokeLinejoin="round"
        />
        {/* White metal wire handle */}
        <path
          d="M42 54C46 39 46 28 43 22C38 13 42 5 54 5C66 5 70 13 65 22C62 28 62 39 67 54"
          stroke="#2c2f2a"
          strokeWidth="7.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M42 54C46 39 46 28 43 22C38 13 42 5 54 5C66 5 70 13 65 22C62 28 62 39 67 54"
          stroke="#fafaf5"
          strokeWidth="3.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      <div className="binder-paper__content">{children}</div>
    </article>
  );
}
