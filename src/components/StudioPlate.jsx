const GRID = [50, 100, 150, 200, 250, 300, 350, 400, 450];
const line = { stroke: "var(--hairline)", vectorEffect: "non-scaling-stroke" };
const accent = { stroke: "var(--plate-accent)", vectorEffect: "non-scaling-stroke" };

/* Static SVG plate. The wrapper reads the tenant --brand before .obsidian overrides it. */
export default function StudioPlate({ index = "01", caption = "Structured Learning", className = "" }) {
  return (
    <div className={`flex ${className}`} style={{ "--plate-accent": "var(--brand)" }}>
      <div className="obsidian relative flex min-h-80 flex-1 flex-col justify-between overflow-hidden border border-hairline bg-paper p-6 select-none">
        <svg aria-hidden="true" viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" fill="none" className="absolute inset-0 size-full">
          {GRID.map((n) => (
            <g key={n} style={line}>
              {n < 400 && <line x1={n} y1="0" x2={n} y2="500" />}
              <line x1="0" y1={n} x2="400" y2={n} />
            </g>
          ))}
          <rect x="100" y="150" width="200" height="200" style={line} />
          <circle cx="200" cy="250" r="100" style={accent} />
          <line x1="100" y1="350" x2="300" y2="150" style={accent} />
          <line x1="50" y1="350" x2="350" y2="350" style={accent} />
          <circle cx="200" cy="250" r="3" fill="var(--plate-accent)" />
          <rect x="292" y="142" width="16" height="16" fill="var(--plate-accent)" />
        </svg>
        <div className="meta relative flex items-center justify-between gap-4 text-ink">
          <span className="flex items-center gap-2">
            <span aria-hidden="true" className="size-2 bg-[var(--plate-accent)]" />
            LessonFlow Studio
          </span>
          <span className="tabular-nums">{index}</span>
        </div>
        <div className="meta relative flex items-center justify-between gap-4">
          <span>{caption}</span>
          <span>Grades 06–13</span>
        </div>
      </div>
    </div>
  );
}
