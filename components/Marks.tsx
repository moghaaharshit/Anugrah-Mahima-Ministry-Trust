type Props = { className?: string };

/** Colourful four-child mark used in the header. */
export function BloomMark({ className }: Props) {
  return (
    <svg
      className={className}
      viewBox="0 0 48 48"
      fill="none"
      role="img"
      aria-label="Children of Life"
    >
      <circle cx="11" cy="13" r="4.2" fill="#F7941D" />
      <path d="M4.5 32c.6-6.3 3.2-9.6 6.5-9.6s5.9 3.3 6.5 9.6H4.5Z" fill="#F7941D" />
      <circle cx="24" cy="9" r="4.6" fill="#1C8CD6" />
      <path d="M16.5 30c.7-7 3.6-10.7 7.5-10.7s6.8 3.7 7.5 10.7h-15Z" fill="#1C8CD6" />
      <circle cx="37" cy="14" r="4.2" fill="#F5C400" />
      <path d="M30.5 33c.6-6.3 3.2-9.6 6.5-9.6s5.9 3.3 6.5 9.6H30.5Z" fill="#F5C400" />
      <circle cx="24" cy="39" r="3.4" fill="#37B46B" />
      <circle cx="6" cy="42" r="2" fill="#E6332A" />
      <path d="M40 21.5l1.6 4.2 4.2 1.6-4.2 1.6L40 33l-1.6-4.1-4.2-1.6 4.2-1.6L40 21.5Z" fill="#37B46B" />
    </svg>
  );
}

/** Large decorative yellow bloom that overlaps the about photo. */
export function BloomDecoration({ className }: Props) {
  return (
    <svg
      className={className}
      viewBox="0 0 220 200"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <g fill="#F4C311">
        <path d="M108 96c-4-26 2-52 20-56 18-4 26 18 16 34-10 16-24 22-36 22Z" />
        <path d="M112 104c26-4 52 2 56 20 4 18-18 26-34 16-16-10-22-24-22-36Z" />
        <path d="M104 108c4 26-2 52-20 56-18 4-26-18-16-34 10-16 24-22 36-22Z" />
        <path d="M100 100c-26 4-52-2-56-20-4-18 18-26 34-16 16 10 22 24 22 36Z" />
      </g>
      <g fill="#FFD73C">
        <path d="M112 88c10-18 30-30 44-22 14 8 6 28-10 32-16 4-26-2-34-10Z" />
        <path d="M120 96c18 10 30 30 22 44-8 14-28 6-32-10-4-16 2-26 10-34Z" />
      </g>
      <path d="M150 8l5 13 13 5-13 5-5 13-5-13-13-5 13-5 5-13Z" fill="#F4C311" />
      <circle cx="182" cy="44" r="6" fill="#F4C311" />
      <circle cx="196" cy="64" r="3.5" fill="#F4C311" />
      <circle cx="64" cy="26" r="4" fill="#F4C311" />
    </svg>
  );
}

/** Open book line icon with a small star. */
export function BookIcon({ className }: Props) {
  return (
    <svg className={className} viewBox="0 0 64 64" fill="none" stroke="#111" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M32 20v30" />
      <path d="M32 22c-4-4-11-6-20-6v28c9 0 16 2 20 6" />
      <path d="M32 22c4-4 11-6 20-6v28c-9 0-16 2-20 6" />
      <path d="M20 30h6M20 38h6M38 30h6M38 38h6" />
      <path d="M32 6l2 5 5 2-5 2-2 5-2-5-5-2 5-2 2-5Z" />
    </svg>
  );
}

/** Heart with two small figures. */
export function CareIcon({ className }: Props) {
  return (
    <svg className={className} viewBox="0 0 64 64" fill="none" stroke="#111" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M32 56S6 41 6 23c0-8 6-13 13-13 5 0 9 3 13 8 4-5 8-8 13-8 7 0 13 5 13 13 0 18-26 33-26 33Z" />
      <circle cx="25" cy="28" r="4" />
      <circle cx="40" cy="27" r="4" />
      <path d="M19 43c0-5 3-8 6-8s6 3 6 8" />
      <path d="M33 42c0-5 3-8 7-8s6 3 6 8" />
    </svg>
  );
}

/** Two large quotation marks. */
export function QuoteMark({ className }: Props) {
  return (
    <svg
      className={className}
      viewBox="0 0 120 92"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M0 92V54C0 24 16 5 46 0l4 15c-18 6-26 16-27 30h23v47H0Z" />
      <path d="M72 92V54C72 24 88 5 118 0l2 15c-18 6-26 16-27 30h23v47H72Z" />
    </svg>
  );
}

/** Pink heart used next to the founder photo. */
export function HeartDoodle({ className }: Props) {
  return (
    <svg
      className={className}
      viewBox="0 0 64 60"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M32 57S4 41 4 23C4 11 13 4 22 4c5 0 8 2 10 5 2-3 5-5 10-5 9 0 18 7 18 19 0 18-28 34-28 34Z"
        fill="#EF4E9A"
      />
      <path
        d="M15 22c3-5 8-6 11-2"
        stroke="#fff"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** Envelope illustration for the contact card. */
export function Envelope({ className }: Props) {
  return (
    <svg
      className={className}
      viewBox="0 0 120 100"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <rect
        x="30"
        y="6"
        width="62"
        height="50"
        rx="3"
        transform="rotate(-5 61 31)"
        fill="#fff"
        stroke="#1F5C42"
        strokeWidth="2"
      />
      <text
        x="61"
        y="39"
        transform="rotate(-5 61 31)"
        textAnchor="middle"
        fontSize="27"
        fontFamily="Georgia, serif"
        fill="#1F5C42"
      >
        @
      </text>
      <path
        d="M6 36h108v50a8 8 0 0 1-8 8H14a8 8 0 0 1-8-8V36Z"
        fill="#45A874"
        stroke="#1F5C42"
        strokeWidth="2"
      />
      <path d="M7 38l53 33 53-33" stroke="#1F5C42" strokeWidth="2" />
      <path d="M7 90l36-28M113 90 77 62" stroke="#1F5C42" strokeWidth="2" />
    </svg>
  );
}

/** Two cups / meals line icon. */
export function MealIcon({ className }: Props) {
  return (
    <svg className={className} viewBox="0 0 64 64" fill="none" stroke="#111" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="32" cy="32" r="24" />
      <circle cx="32" cy="32" r="13" />
      <path d="M32 4v6M60 32h-6M32 60v-6M4 32h6" />
    </svg>
  );
}
