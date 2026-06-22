function NavFileIcon({ active }: { active: boolean }) {
  return (
    <svg viewBox="0 0 16 16" className="h-3.5 w-3.5 shrink-0" aria-hidden="true">
      <path
        d="M3 2h7l3 3v9a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1z"
        stroke="currentColor"
        strokeWidth="1.2"
        fill={active ? "currentColor" : "none"}
        fillOpacity={active ? 0.15 : 0}
        className="transition-all duration-200"
      />
      <path d="M10 2v3h3" stroke="currentColor" strokeWidth="1.2" fill="none" />
      <line
        x1="5"
        y1="8"
        x2="11"
        y2="8"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
        opacity={active ? 1 : 0.4}
        className="transition-opacity duration-200"
      />
      <line
        x1="5"
        y1="11"
        x2="9"
        y2="11"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
        opacity={active ? 0.7 : 0.3}
        className="transition-opacity duration-200"
      />
    </svg>
  );
}

export { NavFileIcon };
