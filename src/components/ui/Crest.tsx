/**
 * PLACEHOLDER crest: an original navy-and-gold shield with the letters HIDS.
 * Replace with the society's own crest when it is supplied
 * (also update /public/crest-placeholder.svg and /src/app/icon.svg).
 */
export function Crest({
  className,
  title,
}: {
  className?: string;
  title?: string;
}) {
  return (
    <svg
      viewBox="0 0 100 120"
      className={className}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      <path
        d="M8 6H92V58C92 89 71 106 50 116C29 106 8 89 8 58Z"
        fill="var(--navy)"
      />
      <path
        d="M15 13H85V58C85 84 67 99 50 108C33 99 15 84 15 58Z"
        fill="none"
        stroke="var(--gold)"
        strokeWidth="1.6"
      />
      <path d="M15 40H85M15 75H85" stroke="var(--gold)" strokeWidth="0.9" />
      <path
        d="M38 27l3-3.5 3 3.5-3 3.5zM47 27l3-3.5 3 3.5-3 3.5zM56 27l3-3.5 3 3.5-3 3.5z"
        fill="var(--gold)"
      />
      <text
        x="50"
        y="64.5"
        textAnchor="middle"
        fontFamily="var(--font-display)"
        fontSize="21"
        letterSpacing="1.5"
        fill="var(--ivory)"
      >
        HIDS
      </text>
      <path
        d="M50 83l2.2 4.8 4.8 2.2-4.8 2.2L50 97l-2.2-4.8-4.8-2.2 4.8-2.2z"
        fill="var(--gold)"
      />
    </svg>
  );
}
