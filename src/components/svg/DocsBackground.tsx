export function DocsBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 top-16 -z-10 overflow-hidden" aria-hidden="true">
      <svg
        className="absolute right-0 top-0 h-[500px] w-[500px] opacity-[0.07]"
        viewBox="0 0 500 500"
        fill="none"
      >
        <circle cx="400" cy="100" r="200" stroke="#3B82F6" strokeWidth="1" className="svg-docs-ring" />
        <circle cx="400" cy="100" r="140" stroke="#8B5CF6" strokeWidth="0.5" strokeDasharray="4 6" className="svg-docs-ring-reverse" />
        <path
          d="M0 400 Q250 300 500 400"
          stroke="#3B82F6"
          strokeWidth="0.5"
          opacity="0.5"
          className="svg-docs-wave"
        />
      </svg>
      <div className="absolute left-1/4 top-1/3 h-64 w-64 rounded-full bg-accent/5 blur-3xl" />
    </div>
  );
}
