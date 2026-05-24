export function MotherBabyIllustration() {
  return (
    <svg
      viewBox="0 0 560 420"
      role="img"
      aria-label="Mother and baby abstract illustration"
      className="h-full w-full"
    >
      <defs>
        <radialGradient id="g1" cx="50%" cy="35%" r="70%">
          <stop offset="0%" stopColor="rgba(229,138,165,0.55)" />
          <stop offset="70%" stopColor="rgba(229,138,165,0.08)" />
          <stop offset="100%" stopColor="rgba(229,138,165,0)" />
        </radialGradient>
        <radialGradient id="g2" cx="55%" cy="55%" r="70%">
          <stop offset="0%" stopColor="rgba(47,111,98,0.40)" />
          <stop offset="70%" stopColor="rgba(47,111,98,0.08)" />
          <stop offset="100%" stopColor="rgba(47,111,98,0)" />
        </radialGradient>
      </defs>

      <rect x="0" y="0" width="560" height="420" rx="40" fill="rgba(255,255,255,0.7)" />
      <circle cx="240" cy="150" r="170" fill="url(#g1)" />
      <circle cx="350" cy="240" r="190" fill="url(#g2)" />

      <path
        d="M330 132c30 0 54 24 54 54 0 44-34 68-60 92-20 18-33 36-40 62-3 12-15 20-27 18-13-2-22-14-19-27 10-40 30-66 54-88 24-21 47-38 47-57 0-10-8-18-18-18-10 0-19 8-19 18 0 11-9 20-20 20s-20-9-20-20c0-30 24-54 54-54Z"
        fill="rgba(31,41,55,0.86)"
      />
      <circle cx="265" cy="132" r="24" fill="rgba(31,41,55,0.86)" />

      <circle cx="386" cy="230" r="34" fill="rgba(31,41,55,0.86)" />
      <path
        d="M354 282c10-20 28-32 50-32 23 0 43 14 52 35 4 10-1 21-11 25-10 4-21-1-25-11-4-10-13-16-22-16-9 0-17 5-21 14-4 10-16 15-26 11-10-4-15-15-11-26Z"
        fill="rgba(31,41,55,0.86)"
      />

      <path
        d="M132 326c58-52 130-54 202-8 10 6 13 20 7 30-6 10-20 13-30 7-58-37-114-35-152-1-9 8-23 7-31-2-8-9-7-23 4-30Z"
        fill="rgba(229,138,165,0.55)"
      />
      <path
        d="M182 338c40-33 88-32 132 3 9 7 10 20 3 29-7 9-20 10-29 3-30-24-60-25-82-7-9 7-22 6-29-3-8-9-6-22 5-29Z"
        fill="rgba(47,111,98,0.45)"
      />
    </svg>
  );
}

