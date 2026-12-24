import { useId } from "react";

export type Row = { name: string; value: number };
type P = { rows: Row[]; format: (n: number) => string; selected?: string };
const COLORS = ["light-dark(#2346c7,#6180ef)", "light-dark(#12a594,#61efdf)", "light-dark(#e5a00d,#f6c45b)", "light-dark(#e5484d,#ef6166)", "light-dark(#8e4ec6,#ad61ef)", "light-dark(#9aa4af,#98a6bf)"];

export function Donut({ rows, format, center, pie }: P & { center?: string; pie?: boolean }) {
  const sum = rows.reduce((a, r) => a + r.value, 0) || 1;
  const parts = rows.length > 6 ? [...rows.slice(0, 5), { name: "Others", value: rows.slice(5).reduce((a, r) => a + r.value, 0) }] : rows;
  let at = 0;
  const mask = useId();
  return (
    <div className="ch-donut">
      <svg viewBox="0 0 42 42" role="img" aria-label="District split">
        <mask id={mask} maskUnits="userSpaceOnUse" x="0" y="0" width="42" height="42"><circle className="sweep" cx="21" cy="21" r={pie ? 10 : 15.915} fill="none" stroke="#fff" strokeWidth={pie ? 21 : 8} pathLength="100" transform="rotate(-90 21 21)" /></mask>
        <g mask={`url(#${mask})`}>
        {parts.map((r, i) => {
          const pct = (r.value / sum) * 100;
          const offset = 25 - at;
          at += pct;
          const radius = pie ? 10 : 15.915;
          const len = 2 * Math.PI * radius;
          return <circle key={r.name} cx="21" cy="21" r={radius} fill="none" stroke={COLORS[i]} strokeWidth={pie ? 20 : 7}
            strokeDasharray={`${(pct / 100) * len} ${len - (pct / 100) * len}`} strokeDashoffset={(offset / 100) * len}><title>{`${r.name}: ${format(r.value)}`}</title></circle>;
        })}
        </g>
        {center && <text x="21" y="23" textAnchor="middle" fontSize="6" fontWeight="800" fill="currentColor">{center}</text>}
      </svg>
      <ul>{parts.map((r, i) => <li key={r.name}><i style={{ background: COLORS[i] }} />{r.name}<b>{((r.value / sum) * 100).toFixed(1)}%</b></li>)}</ul>
    </div>
  );
}

export function Gauge({ pct }: { pct: number }) {
  return (
    <svg className="ch-gauge" viewBox="0 0 120 68" role="img" aria-label={`${pct.toFixed(1)}% share`}>
      <path d="M10 60a50 50 0 0 1 100 0" fill="none" stroke="#8a949e33" strokeWidth="12" />
      <path className="fill" d="M10 60a50 50 0 0 1 100 0" fill="none" stroke="var(--a)" strokeWidth="12" pathLength="100" strokeDasharray={`${pct} 100`} />
      <text x="60" y="58" textAnchor="middle" fontSize="17" fontWeight="800" fill="currentColor">{pct.toFixed(1)}%</text>
    </svg>
  );
}

export function Columns({ rows, format, selected, lollipop }: P & { lollipop?: boolean }) {
  const max = Math.max(...rows.map((r) => r.value), 1);
  return (
    <div className={lollipop ? "ch-cols lolly" : "ch-cols"}>
      {rows.map((r) => (
        <div key={r.name} title={`${r.name}: ${format(r.value)}`} className={r.name === selected ? "on" : ""}>
          <em>{format(r.value)}</em>
          <span><i style={{ height: `${Math.max(3, (r.value / max) * 100)}%` }} /></span>
          <small>{r.name.slice(0, 3)}</small>
        </div>
      ))}
    </div>
  );
}

export function Bars({ rows, format, selected }: P) {
  const max = rows[0]?.value || 1;
  return (
    <div className="ch-bars">
      {rows.slice(0, 5).map((r) => (
        <div key={r.name} className={r.name === selected ? "on" : ""}>
          <span>{r.name}</span><i><b style={{ width: `${(r.value / max) * 100}%` }} /></i><em>{format(r.value)}</em>
        </div>
      ))}
    </div>
  );
}

export function Area({ rows, format }: P) {
  if (rows.length < 2) return null;
  const values = rows.map((r) => r.value);
  const min = Math.min(...values) * 0.9, max = Math.max(...values);
  const pts = rows.map((r, i) => [10 + (i * 280) / (rows.length - 1), 90 - ((r.value - min) / (max - min || 1)) * 70]);
  const line = pts.map((p) => p.join(",")).join(" ");
  return (
    <svg className="ch-area" viewBox="0 0 300 112" role="img" aria-label="Trend">
      <polygon points={`10,96 ${line} 290,96`} fill="var(--a)" opacity=".16" />
      <polyline pathLength="100" strokeDasharray="100 100" points={line} fill="none" stroke="var(--a)" strokeWidth="2.5" />
      {pts.map(([x, y], i) => (
        <g key={rows[i].name}>
          <circle cx={x} cy={y} r="3" fill="var(--a)"><title>{`${rows[i].name}: ${format(rows[i].value)}`}</title></circle>
          <text x={x} y="108" textAnchor="middle" fontSize="8" fill="currentColor">{rows[i].name}</text>
        </g>
      ))}
      <text x="10" y="11" fontSize="9" fill="currentColor">{format(values[0])}</text>
      <text x="290" y="11" fontSize="9" textAnchor="end" fill="currentColor">{format(values[values.length - 1])}</text>
    </svg>
  );
}
