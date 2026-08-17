function RabbitLogo({ className = '', size = 30 }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 120 120"
      role="img"
      aria-label="Rabbit logo"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="rabbit-gold" x1="0%" x2="100%" y1="0%" y2="100%">
          <stop offset="0%" stopColor="#f7e7a3" />
          <stop offset="35%" stopColor="#d9b65a" />
          <stop offset="100%" stopColor="#b7892b" />
        </linearGradient>
      </defs>

      <rect x="8" y="8" width="104" height="104" rx="26" fill="#06080d" stroke="url(#rabbit-gold)" strokeWidth="4" />

      <path d="M33 45c0-18 12-29 28-29 10 0 16 4 22 11 6-7 12-11 22-11 17 0 29 11 29 28 0 9-4 17-11 22 0 0 6 14 6 24-1 15-14 27-31 27H53c-18 0-31-12-31-30 0-10 5-22 11-28-7-5-11-12-11-21z" fill="url(#rabbit-gold)" opacity="0.15" />

      <path d="M38 42 29 17c-3-7 3-12 9-8l17 14" fill="none" stroke="url(#rabbit-gold)" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M82 42 91 17c3-7-3-12-9-8L65 23" fill="none" stroke="url(#rabbit-gold)" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />

      <ellipse cx="60" cy="62" rx="26" ry="23" fill="url(#rabbit-gold)" />
      <path d="M48 57c3-6 8-9 12-9 9 0 16 7 16 15v5H48v-11z" fill="#06080d" opacity="0.9" />
      <circle cx="51" cy="65" r="3" fill="#06080d" />
      <circle cx="69" cy="65" r="3" fill="#06080d" />
      <path d="M60 71c-2 4-2 8 0 11 2-3 2-7 0-11z" fill="#06080d" />
      <path d="M41 80c8 9 19 14 19 14s11-5 19-14" fill="none" stroke="#06080d" strokeWidth="5" strokeLinecap="round" />
      <path d="M45 55c0 0-6 3-8 8" fill="none" stroke="#06080d" strokeWidth="4" strokeLinecap="round" />
      <path d="M75 55c0 0 6 3 8 8" fill="none" stroke="#06080d" strokeWidth="4" strokeLinecap="round" />
      <path d="M55 92c7 4 17 4 24 0" fill="none" stroke="#06080d" strokeWidth="5" strokeLinecap="round" />
    </svg>
  )
}

export default RabbitLogo
