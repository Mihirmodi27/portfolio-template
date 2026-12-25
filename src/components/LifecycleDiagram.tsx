/**
 * The process post's centrepiece: six stages, an approval gate between each,
 * the loop from Inspect back to Design, and the two doors in.
 *
 * Drawn twice because six boxes across a phone would leave the labels at about
 * 6px. Each drawing is sized close to 1:1 with the column it sits in, so the
 * type stays at its real size. Colours are tokens, so it follows the theme.
 */
const STAGES: [name: string, line1: string, line2: string][] = [
  ["Survey", "the real", "problem"],
  ["Drawings", "requirements,", "then a PRD"],
  ["Design", "from flow", "to screens"],
  ["Build", "plan page", "first"],
  ["Inspect", "a score", "out of ten"],
  ["Live", "push to", "deploy"],
];
const DOORS = [0, 4];

const LABEL = "fill-gray-1000 text-[13px] font-medium";
const SUB = "fill-muted text-[11px]";
const DOOR = "fill-blue-700 text-[13px] font-medium";

function Box({ x, y, w, h, door }: { x: number; y: number; w: number; h: number; door: boolean }) {
  return (
    <rect
      x={x}
      y={y}
      width={w}
      height={h}
      rx={12}
      className={door ? "fill-blue-700/10 stroke-blue-700/40" : "fill-background-100 stroke-gray-alpha-500"}
    />
  );
}

/** A line with a small open head. `to` is the tip; `dir` is the way it points. */
function Arrow({ d, to, dir, className }: { d: string; to: [number, number]; dir: "up" | "down" | "left" | "right"; className: string }) {
  const [x, y] = to;
  const head = {
    down: `M${x - 4} ${y - 5}L${x} ${y}L${x + 4} ${y - 5}`,
    up: `M${x - 4} ${y + 5}L${x} ${y}L${x + 4} ${y + 5}`,
    left: `M${x + 5} ${y - 4}L${x} ${y}L${x + 5} ${y + 4}`,
    right: `M${x - 5} ${y - 4}L${x} ${y}L${x - 5} ${y + 4}`,
  }[dir];
  return <path d={d + head} fill="none" strokeLinecap="round" strokeLinejoin="round" className={className} />;
}

export function LifecycleDiagram({ alt }: { alt: string }) {
  const step = 98.8;
  const mid = (i: number) => 41 + i * step;
  const row = (i: number) => 1 + i * 66;
  return (
    <div role="img" aria-label={alt}>
      <svg viewBox="0 0 576 196" aria-hidden className="hidden h-auto w-full sm:block" textAnchor="middle">
        {STAGES.map(([name, a, b], i) => (
          <g key={name}>
            <Box x={mid(i) - 40} y={64} w={80} h={68} door={DOORS.includes(i)} />
            <text x={mid(i)} y={86} className={LABEL}>{name}</text>
            <text x={mid(i)} y={104} className={SUB}>{a}</text>
            <text x={mid(i)} y={118} className={SUB}>{b}</text>
            {i < STAGES.length - 1 && <circle cx={mid(i) + step / 2} cy={98} r={3} className="fill-blue-700" />}
          </g>
        ))}
        <text x={mid(0)} y={22} className={DOOR}>New build</text>
        <Arrow d={`M${mid(0)} 32V58`} to={[mid(0), 58]} dir="down" className="stroke-blue-700" />
        <text x={mid(4)} y={188} className={DOOR}>Rework</text>
        <Arrow d={`M${mid(4)} 170V138`} to={[mid(4), 138]} dir="up" className="stroke-blue-700" />
        <text x={mid(3)} y={18} className={SUB}>Polish and test until it scores 8</text>
        <Arrow d={`M${mid(4)} 60C${mid(4)} 20 ${mid(2)} 20 ${mid(2)} 58`} to={[mid(2), 58]} dir="down" className="stroke-gray-700" />
      </svg>

      <svg viewBox="0 0 320 384" aria-hidden className="mx-auto block h-auto w-full max-w-[360px] sm:hidden">
        {STAGES.map(([name, a, b], i) => (
          <g key={name} textAnchor="middle">
            <Box x={88} y={row(i)} w={156} h={48} door={DOORS.includes(i)} />
            <text x={166} y={row(i) + 21} className={LABEL}>{name}</text>
            <text x={166} y={row(i) + 37} className={SUB}>{`${a} ${b}`}</text>
            {i < STAGES.length - 1 && <circle cx={166} cy={row(i) + 57} r={3} className="fill-blue-700" />}
          </g>
        ))}
        <text x={0} y={row(0) + 28} className={DOOR}>New build</text>
        <Arrow d={`M64 ${row(0) + 24}H82`} to={[82, row(0) + 24]} dir="right" className="stroke-blue-700" />
        <text x={0} y={row(4) + 28} className={DOOR}>Rework</text>
        <Arrow d={`M50 ${row(4) + 24}H82`} to={[82, row(4) + 24]} dir="right" className="stroke-blue-700" />
        <Arrow
          d={`M248 ${row(4) + 24}C276 ${row(4) + 24} 276 ${row(2) + 24} 250 ${row(2) + 24}`}
          to={[250, row(2) + 24]}
          dir="left"
          className="stroke-gray-700"
        />
        <text x={274} y={row(3) + 21} className={SUB}>until it</text>
        <text x={274} y={row(3) + 35} className={SUB}>scores 8</text>
      </svg>
    </div>
  );
}
