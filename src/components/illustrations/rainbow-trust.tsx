export function RainbowTrustIllustration() {
  return (
    <svg
      viewBox="0 0 560 240"
      role="img"
      aria-label="Soft rainbow trust illustration"
      className="h-full w-full"
    >
      <rect x="0" y="0" width="560" height="240" rx="40" fill="rgba(255,255,255,0.7)" />
      <path
        d="M90 200c0-86 85-156 190-156s190 70 190 156"
        fill="none"
        stroke="rgba(229,138,165,0.45)"
        strokeWidth="28"
        strokeLinecap="round"
      />
      <path
        d="M130 200c0-68 67-124 150-124s150 56 150 124"
        fill="none"
        stroke="rgba(47,111,98,0.40)"
        strokeWidth="22"
        strokeLinecap="round"
      />
      <path
        d="M170 200c0-48 49-88 110-88s110 40 110 88"
        fill="none"
        stroke="rgba(31,41,55,0.12)"
        strokeWidth="16"
        strokeLinecap="round"
      />

      <circle cx="145" cy="85" r="14" fill="rgba(229,138,165,0.45)" />
      <circle cx="420" cy="75" r="10" fill="rgba(47,111,98,0.38)" />
      <circle cx="460" cy="120" r="8" fill="rgba(31,41,55,0.12)" />
    </svg>
  );
}

