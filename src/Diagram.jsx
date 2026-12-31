// An architecture drawing from data. On phones the same drawing runs from top to bottom.
const W = 170, H = 76, GAP = 70, PAD = 30;

function Drawing({ nodes, main, links, down }) {
  const gapX = down ? 18 : GAP, gapY = down ? 58 : 48;
  const cell = ({ at }) => (down ? [at[1], at[0]] : at);
  const box = Object.fromEntries(nodes.map((n) => { const [c, r] = cell(n); return [n.id, { x: PAD + c * (W + gapX), y: PAD + r * (H + gapY), c, r }]; }));
  const all = Object.values(box);
  const w = Math.max(...all.map((b) => b.x)) + W + PAD, h = Math.max(...all.map((b) => b.y)) + H + PAD;

  // Leave from the side that faces the next column (or row), turn once in the gap, arrive straight.
  // Side branches turn later than the ones from the main path, so two lines never share a turn.
  const path = ([from, to]) => {
    const a = box[from], b = box[to], cx = a.x + W / 2, cy = a.y + H / 2, dx = b.x + W / 2, dy = b.y + H / 2, early = main.includes(from);
    const sideways = down ? a.r === b.r : a.c !== b.c;
    if (sideways) { const s = Math.sign(dx - cx), x1 = cx + s * W / 2, x2 = dx - s * W / 2; return `M${x1} ${cy}H${early ? x1 + s * gapX * .35 : x2 - s * gapX * .32}V${dy}H${x2}`; }
    const s = Math.sign(dy - cy), y1 = cy + s * H / 2, y2 = dy - s * H / 2;
    return `M${cx} ${y1}V${early ? y1 + s * gapY * .35 : y2 - s * gapY * .32}H${dx}V${y2}`;
  };
  const route = main.slice(1).map((id, i) => [main[i], id]);
  return (
    <svg className={down ? "down" : "across"} viewBox={`0 0 ${w} ${h}`} aria-hidden="true">
      {links.map((l) => <path key={l.join()} className="link" d={path(l)} />)}
      {route.map((l, i) => <path key={l.join()} className="route" pathLength="1" style={{ "--i": i }} d={path(l)} />)}
      {nodes.map((n) => (
        <g key={n.id} className={main.includes(n.id) ? "on" : undefined} transform={`translate(${box[n.id].x} ${box[n.id].y})`}>
          <rect width={W} height={H} rx="6" /><text x={W / 2} y={H / 2 + 7}>{n.name}</text>
        </g>
      ))}
    </svg>
  );
}

export default function Diagram({ project }) {
  return (
    <div className="sheet" style={{ viewTransitionName: `sheet-${project.id}` }}>
      <Drawing {...project.diagram} /><Drawing {...project.diagram} down />
    </div>
  );
}
