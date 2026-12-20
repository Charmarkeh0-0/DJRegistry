/**
 * Decorative "network" drawings for the home page hero, in pure SVG + CSS (no JavaScript).
 * Packets are short dashes that travel along each link (stroke-dashoffset animation);
 * all motion uses `motion-safe:` so reduced-motion settings are respected.
 */

// Small deterministic random generator: the drawing is the same on every render.
function random(seed: number) {
  let state = seed;
  return () => {
    state = (state * 1664525 + 1013904223) % 4294967296;
    return state / 4294967296;
  };
}

const WIDTH = 1440;
const HEIGHT = 640;

function buildNetwork() {
  const rand = random(7);
  // Nodes on a loose grid, jittered, so they cover the area evenly.
  const nodes: { x: number; y: number; r: number; hub: boolean }[] = [];
  for (let row = 0; row < 5; row++) {
    for (let col = 0; col < 9; col++) {
      if (rand() < 0.2) continue;
      nodes.push({
        x: (col + 0.5 + (rand() - 0.5) * 0.8) * (WIDTH / 9),
        y: (row + 0.5 + (rand() - 0.5) * 0.8) * (HEIGHT / 5),
        r: 2 + rand() * 2.5,
        hub: rand() < 0.18,
      });
    }
  }
  // Each node links to its two nearest neighbours.
  const seen = new Set<string>();
  const links: { a: number; b: number; packet: boolean; duration: number; delay: number; green: boolean }[] = [];
  nodes.forEach((node, i) => {
    nodes
      .map((other, j) => ({ j, d: Math.hypot(other.x - node.x, other.y - node.y) }))
      .filter(({ j }) => j !== i)
      .sort((p, q) => p.d - q.d)
      .slice(0, 2)
      .forEach(({ j }) => {
        const key = i < j ? `${i}-${j}` : `${j}-${i}`;
        if (seen.has(key)) return;
        seen.add(key);
        links.push({
          a: i,
          b: j,
          packet: rand() < 0.55,
          duration: 2.5 + rand() * 3.5,
          delay: -rand() * 6,
          green: rand() < 0.4,
        });
      });
  });
  return { nodes, links };
}

const network = buildNetwork();

/** Linked nodes with travelling packets, covering the whole hero. */
export function NetworkBackdrop({ className = "" }: { className?: string }) {
  const { nodes, links } = network;
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      className={className}
      viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
      preserveAspectRatio="xMidYMid slice"
    >
      <g stroke="var(--color-primary-600)" strokeWidth="1" opacity="0.22">
        {links.map(({ a, b }) => (
          <line key={`l${a}-${b}`} x1={nodes[a].x} y1={nodes[a].y} x2={nodes[b].x} y2={nodes[b].y} />
        ))}
      </g>
      <g fill="none" strokeLinecap="round" strokeWidth="2.5">
        {links
          .filter((link) => link.packet)
          .map(({ a, b, duration, delay, green }) => (
            <path
              key={`p${a}-${b}`}
              d={`M${nodes[a].x} ${nodes[a].y}L${nodes[b].x} ${nodes[b].y}`}
              pathLength={100}
              stroke={green ? "var(--color-secondary-500)" : "var(--color-primary-500)"}
              strokeDasharray="6 94"
              strokeDashoffset="100"
              className="opacity-0 motion-safe:animate-packet motion-safe:opacity-80"
              style={{ animationDuration: `${duration}s`, animationDelay: `${delay}s` }}
            />
          ))}
      </g>
      {nodes.map((node, i) => (
        <g key={`n${i}`}>
          {node.hub && (
            <circle
              cx={node.x}
              cy={node.y}
              r={node.r * 3}
              fill="none"
              stroke="var(--color-secondary-500)"
              strokeWidth="1.5"
              className="origin-center opacity-0 [transform-box:fill-box] motion-safe:animate-ping-node"
              style={{ animationDelay: `${-(i % 5)}s` }}
            />
          )}
          <circle
            cx={node.x}
            cy={node.y}
            r={node.r}
            fill={node.hub ? "var(--color-secondary-500)" : "var(--color-primary-600)"}
            opacity={node.hub ? 0.8 : 0.45}
          />
        </g>
      ))}
    </svg>
  );
}

const SATELLITES = 8;

/** A hub around the .dj logo: satellite nodes linked to the centre, packets going both ways. */
export function NetworkHub({ className = "" }: { className?: string }) {
  const center = 200;
  const radius = 182;
  const points = Array.from({ length: SATELLITES }, (_, i) => {
    const angle = (i / SATELLITES) * Math.PI * 2 - Math.PI / 2;
    return { x: center + radius * Math.cos(angle), y: center + radius * Math.sin(angle) };
  });

  return (
    <svg aria-hidden="true" focusable="false" className={className} viewBox="0 0 400 400">
      {/* Outer ring linking the satellites. */}
      <circle cx={center} cy={center} r={radius} fill="none" stroke="var(--color-primary-600)" strokeOpacity="0.2" />
      {points.map((p, i) => {
        const inward = i % 2 === 0;
        const d = inward ? `M${p.x} ${p.y}L${center} ${center}` : `M${center} ${center}L${p.x} ${p.y}`;
        const green = i % 3 === 0;
        return (
          <g key={i}>
            <line x1={center} y1={center} x2={p.x} y2={p.y} stroke="var(--color-primary-600)" strokeOpacity="0.18" />
            <path
              d={d}
              pathLength={100}
              fill="none"
              stroke={green ? "var(--color-secondary-500)" : "var(--color-primary-500)"}
              strokeWidth="3"
              strokeLinecap="round"
              strokeDasharray="8 92"
              strokeDashoffset="100"
              className="opacity-0 motion-safe:animate-packet motion-safe:opacity-90"
              style={{ animationDuration: `${2.2 + (i % 3) * 0.6}s`, animationDelay: `${-i * 0.45}s` }}
            />
            <circle
              cx={p.x}
              cy={p.y}
              r="12"
              fill="none"
              stroke={green ? "var(--color-secondary-500)" : "var(--color-primary-500)"}
              strokeWidth="1.5"
              className="origin-center opacity-0 [transform-box:fill-box] motion-safe:animate-ping-node"
              style={{ animationDelay: `${-i * 0.6}s` }}
            />
            <circle cx={p.x} cy={p.y} r="6" fill={green ? "var(--color-secondary-500)" : "var(--color-primary-600)"} />
            <circle cx={p.x} cy={p.y} r="2.5" fill="#fff" />
          </g>
        );
      })}
      {/* White disc behind the logo, whose inside is transparent: the links stop at its edge. */}
      <circle cx={center} cy={center} r="130" fill="#fff" />
    </svg>
  );
}
