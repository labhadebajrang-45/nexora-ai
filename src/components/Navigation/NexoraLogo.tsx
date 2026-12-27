interface NexoraLogoProps {
  size?: number;
  className?: string;
}

export function NexoraLogo({ size = 34, className = '' }: NexoraLogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="nexoraCyan" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#00f0ff" />
          <stop offset="100%" stopColor="#3b82f6" />
        </linearGradient>
        <linearGradient id="nexoraViolet" x1="100%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#a855f7" />
          <stop offset="100%" stopColor="#00f0ff" />
        </linearGradient>
        <radialGradient id="nexoraCore" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="45%" stopColor="#00f0ff" />
          <stop offset="100%" stopColor="#00f0ff" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse
        cx="32"
        cy="32"
        rx="25"
        ry="10"
        stroke="url(#nexoraCyan)"
        strokeWidth="2.2"
        transform="rotate(-28 32 32)"
        strokeOpacity="0.92"
      />
      <ellipse
        cx="32"
        cy="32"
        rx="25"
        ry="10"
        stroke="url(#nexoraViolet)"
        strokeWidth="2.2"
        transform="rotate(34 32 32)"
        strokeOpacity="0.88"
      />
      <circle
        cx="32"
        cy="32"
        r="20"
        stroke="#38bdf8"
        strokeWidth="0.9"
        strokeDasharray="3 5"
        strokeOpacity="0.45"
      />
      <circle cx="32" cy="32" r="10" fill="url(#nexoraCore)" />
      <circle cx="32" cy="32" r="4.2" fill="#e2f1ff" />
      <circle cx="52" cy="21" r="2.8" fill="#00f0ff" />
      <circle cx="13" cy="43" r="2.2" fill="#a855f7" />
    </svg>
  );
}
