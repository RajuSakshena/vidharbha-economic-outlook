import { useEffect, useState } from "react";
import { isVidarbhaDistrict } from "../vidarbha";

const CSS = String.raw`
.dp {
  max-width: 1380px;
  margin: 0 auto;
  padding: 25px 26px 60px;
  color: light-dark(#16181c,#eef2f8);
  font-family: "IBM Plex Sans", Inter, system-ui, sans-serif;
}
.dp * {
  box-sizing: border-box;
}
.dp a {
  color: inherit;
}
.dp button,
.dp select,
.dp input {
  font: inherit;
}
.dp button {
  cursor: pointer;
}
.dp-back {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  text-decoration: none;
  color: light-dark(#626a75,#b8c4d8);
  font-size: 14px;
  font-weight: 750;
  margin: 4px 0 18px;
}
.dp-hero {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 24px;
  padding: 8px 0 22px;
  border-bottom: 1px solid light-dark(#dfe8e1,#2a3449);
}
.dp-kicker {
  font-size: 13px;
  font-weight: 850;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: light-dark(#2e4568,#619aef);
}
.dp h1 {
  font:
    800 clamp(42px, 5.8vw, 72px) / 0.94 "Bricolage Grotesque",
    sans-serif;
  letter-spacing: -0.02em;
  margin: 9px 0;
  color: light-dark(#16181c,#eef2f8);
}
.dp-hero p {
  font-size: 16px;
  line-height: 1.7;
  color: light-dark(#646c77,#b8c4d8);
  max-width: 760px;
  margin: 0;
}
.dp-period {
  min-width: 135px;
  text-align: right;
  color: light-dark(#7d8793,#b8c4d8);
  font-size: 13px;
  line-height: 1.5;
}
.dp-period b {
  display: block;
  color: light-dark(#2d4365,#6199ef);
  font:
    800 26px/1.1 "Bricolage Grotesque",
    sans-serif;
  margin-bottom: 5px;
}
.dp-controls {
  display: flex;
  align-items: end;
  gap: 10px;
  flex-wrap: wrap;
  padding: 13px;
  background: light-dark(#f6f8f4,#171d29);
  border: 1px solid light-dark(#dfe8e1,#2a3449);
  border-radius: 13px;
  margin: 15px 0;
}
.dp-controls label {
  display: grid;
  gap: 5px;
  color: light-dark(#6e7884,#b8c4d8);
  font-size: 13px;
  font-weight: 850;
  letter-spacing: 0.1em;
  text-transform: uppercase;
}
.dp-controls select,
.dp-controls input {
  min-width: 150px;
  border: 1px solid light-dark(#dce5de,#2a3449);
  border-radius: 8px;
  padding: 9px 10px;
  background: light-dark(#fbfcfa,#171d29);
  color: light-dark(#16181c,#eef2f8);
  font-size: 14px;
}
.dp-reset {
  margin-left: auto;
  border: 1px solid light-dark(#d5e1d9,#2a3449);
  background: light-dark(#f4f8f5,#171d29);
  color: light-dark(#16181c,#eef2f8);
  border-radius: 8px;
  padding: 9px 12px;
  font-size: 14px;
  font-weight: 750;
}
.dp-kpis {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 10px;
  margin: 0 0 14px;
}
.dp-kpi,
.dp-card {
  background: light-dark(#f6f8f4,#171d29);
  border: 1px solid light-dark(#dfe8e1,#2a3449);
  border-radius: 15px;
  padding: 16px;
  min-width: 0;
  box-shadow: 0 5px 20px #183b3006;
}
.dp-kpi span {
  display: block;
  font-size: 13px;
  font-weight: 750;
  color: light-dark(#6f7884,#b8c4d8);
}
.dp-kpi strong {
  display: block;
  font:
    800 clamp(22px, 2.4vw, 32px) / 1.1 "Bricolage Grotesque",
    sans-serif;
  color: light-dark(#16181c,#eef2f8);
  margin: 8px 0 5px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.dp-kpi small {
  font-size: 13px;
  line-height: 1.4;
  color: light-dark(#88919c,#b8c4d8);
}
.dp-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.2fr) minmax(260px, 0.8fr);
  gap: 14px;
  margin-bottom: 14px;
}
.dp-card-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 15px;
}
.dp-card h2 {
  font:
    800 26px/1 "Bricolage Grotesque",
    sans-serif;
  margin: 5px 0 7px;
  color: light-dark(#16181c,#eef2f8);
}
.dp-card-head p {
  font-size: 14px;
  line-height: 1.5;
  color: light-dark(#747e8b,#b8c4d8);
  margin: 0;
  max-width: 650px;
}
.dp-eyebrow {
  font-size: 13px;
  font-weight: 850;
  letter-spacing: 0.15em;
  text-transform: uppercase;
  color: light-dark(#2e4568,#619aef);
}
.dp-pill {
  display: inline-block;
  border: 1px solid light-dark(#dce7df,#2a3449);
  background: light-dark(#edf4ef,#202839);
  color: light-dark(#606872,#b8c4d8);
  border-radius: 99px;
  padding: 5px 9px;
  font-size: 13px;
  font-weight: 750;
  white-space: nowrap;
}
.dp-bars {
  display: grid;
  gap: 10px;
}
.dp-bar {
  display: grid;
  grid-template-columns: 112px minmax(60px, 1fr) 105px;
  gap: 9px;
  align-items: center;
}
.dp-bar-name {
  font-size: 14px;
  font-weight: 750;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.dp-track {
  height: 12px;
  background: light-dark(#edf2ee,#202839);
  border-radius: 99px;
  overflow: hidden;
}
.dp-track i {
  display: block;
  height: 100%;
  border-radius: 99px;
  background: linear-gradient(90deg, light-dark(#2d4365,#6199ef), light-dark(#6688bc,#7dabf2));
}
.dp-bar-value {
  font:
    500 9px "IBM Plex Sans",
    monospace;
  text-align: right;
  color: light-dark(#4d545d,#b8c4d8);
  white-space: nowrap;
}
.dp-callout {
  background: light-dark(#16181c,#1b2a4d);
  color: #fff;
  border-radius: 15px;
  padding: 20px;
}
.dp-callout .dp-eyebrow {
  color: #a3b8d7;
}
.dp-callout h2 {
  font:
    800 30px/1 "Bricolage Grotesque",
    sans-serif;
  margin: 10px 0;
  color: #fff;
}
.dp-callout p {
  font-size: 14px;
  line-height: 1.7;
  color: #d4e3db;
  margin: 0 0 10px;
}
.dp-callout strong {
  color: #e5c18a;
}
.dp-table-wrap {
  overflow: auto;
  max-height: 560px;
  border: 1px solid light-dark(#e6ede7,#2a3449);
  border-radius: 10px;
}
.dp table {
  width: 100%;
  border-collapse: collapse;
  font-size: 14px;
  white-space: nowrap;
}
.dp th {
  position: sticky;
  top: 0;
  background: light-dark(#edf4ef,#202839);
  color: light-dark(#525963,#b8c4d8);
  text-align: right;
  padding: 10px 9px;
  font-size: 13px;
  letter-spacing: 0.04em;
  text-transform: uppercase;
}
.dp th:first-child,
.dp td:first-child {
  text-align: left;
}
.dp td {
  padding: 9px;
  border-top: 1px solid light-dark(#edf1ee,#2a3449);
  text-align: right;
  color: light-dark(#4e545d,#b8c4d8);
}
.dp td:first-child {
  font-weight: 750;
  color: light-dark(#16181c,#eef2f8);
}
.dp tr:hover td {
  background: light-dark(#f7faf7,#171d29);
}
.dp-note {
  font-size: 13px;
  line-height: 1.65;
  color: light-dark(#7f8894,#b8c4d8);
  margin: 12px 0 0;
}
.dp-foot {
  border-top: 1px solid light-dark(#dfe8e1,#2a3449);
  margin-top: 18px;
  padding-top: 12px;
  font-size: 13px;
  line-height: 1.6;
  color: light-dark(#848d98,#b8c4d8);
}
.dp-empty {
  padding: 28px;
  text-align: center;
  color: light-dark(#7f8894,#b8c4d8);
  font-size: 15px;
}
@media (max-width: 850px) {
  .dp-grid {
    grid-template-columns: 1fr;
  }
  .dp-kpis {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .dp-hero {
    align-items: flex-start;
    flex-direction: column;
  }
  .dp-period {
    text-align: left;
  }
}
@media (max-width: 560px) {
  .dp {
    padding: 16px 12px 40px;
  }
  .dp h1 {
    font-size: 50px;
  }
  .dp-kpi {
    padding: 12px;
  }
  .dp-bar {
    grid-template-columns: 78px minmax(35px, 1fr) 75px;
    gap: 6px;
  }
  .dp-bar-name {
    font-size: 13px;
  }
  .dp-bar-value {
    font-size: 13px;
  }
  .dp-card {
    padding: 13px;
  }
  .dp-card h2 {
    font-size: 26px;
  }
  .dp-reset {
    margin-left: 0;
  }
}
.dp .two{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px;margin-bottom:14px}
.dp section.dp-card{margin:0 0 14px}
.dp .two section.dp-card{margin:0}
.dp .pies{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:14px;margin-bottom:14px}
.dp .pies section.dp-card{margin:0}
.dp .pie{width:170px;height:170px;border-radius:50%;margin:12px auto}
.dp .key{display:grid;gap:5px;font-size:14px}
.dp .key i,.dp .dot{display:inline-block;width:10px;height:10px;border-radius:3px;margin-right:6px}
.dp .row{display:grid;grid-template-columns:130px 1fr 80px;gap:8px;align-items:center;font-size:14px;margin:10px 0}
.dp .stack{display:flex;height:13px}
.dp .row>span:last-child{text-align:right}
@media(max-width:850px){.dp .two{grid-template-columns:1fr}.dp .row{grid-template-columns:100px 1fr 60px}}
.dp .story{background:light-dark(#16181c,#1b2a4d);color:#fff;border-radius:15px;padding:22px;margin-bottom:14px}
.dp .story h2{color:#fff;font-size:30px;margin:10px 0}
.dp .story p{font-size:16px;line-height:1.7;max-width:620px}
.dp .story-body{display:grid;grid-template-columns:1fr 220px;gap:24px;align-items:center;min-height:250px}
.dp .dots{display:grid;grid-template-columns:repeat(10,1fr);gap:6px}
.dp .dots i{aspect-ratio:1;border-radius:50%;background:#ffffff2e}
.dp .dots i.on{background:#e5c18a}
.dp .story button{border:1px solid light-dark(#ffffff55,#2a344955);background:transparent;color:#fff;border-radius:8px;padding:8px 12px;margin:4px 6px 0 0}
.dp .story button[aria-current="step"]{background:#e5c18a;border-color:#e5c18a;color:#16181c}
.dp .story button:disabled{opacity:.4}
@media(max-width:700px){.dp .story-body{grid-template-columns:1fr}.dp .dots{max-width:220px}}
.dp .views{display:flex;gap:4px;flex-wrap:wrap;margin:8px 0}
.dp .views button{border:1px solid light-dark(#d5e1d9,#2a3449);background:light-dark(#f4f8f5,#171d29);color:light-dark(#16181c,#eef2f8);border-radius:7px;padding:5px 9px;font-size:13px}
.dp .views button[aria-pressed="true"]{background:light-dark(#16181c,#5b8def);color:light-dark(#fff,#08101f)}
.dp .viz{position:relative}
.dp .viz svg{display:block;width:100%;height:auto}
.dp .viz svg text{font-size:12px;fill:light-dark(#626a75,#b8c4d8)}
.dp .tip{position:absolute;z-index:5;pointer-events:none;background:light-dark(#16181c,#1b2a4d);color:#fff;border-radius:8px;padding:7px 10px;font-size:13px;white-space:nowrap;transform:translate(-50%,-125%)}
.dp .tiles{display:grid;grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:8px}
.dp .tiles div{border:1px solid light-dark(#dfe8e1,#2a3449);border-radius:10px;padding:10px;font-size:13px}
.dp .tiles b{display:block;font-size:22px}
.dp .split{display:flex;flex-direction:column;justify-content:space-between;min-height:430px;max-height:470px;overflow:auto}
`;
function Kpi({ label, value, detail }: { label: string; value: string; detail: string }) {
  return (
    <div className="dp-kpi">
      <span>{label}</span>
      <strong>{value}</strong>
      <small>{detail}</small>
    </div>
  );
}
function Select({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: string[];
}) {
  return (
    <label>
      {label}
      <select value={value} onChange={(e) => onChange(e.target.value)}>
        {options.map((x) => (
          <option key={x} value={x}>
            {x}
          </option>
        ))}
      </select>
    </label>
  );
}

type Cell = { without: number; hired: number; total: number };
type District = { name: string; vid: boolean; rural: Cell; urban: Cell; combined: Cell };
type Sector = "combined" | "rural" | "urban";
type Worker = "total" | "without" | "hired";
const SECTORS: Record<Sector, string> = {
  combined: "Rural + urban",
  rural: "Rural",
  urban: "Urban",
};
const WORKERS: Record<Worker, string> = {
  total: "All establishments",
  without: "Without hired workers",
  hired: "With at least one hired worker",
};
const COLORS = [
  "light-dark(#2d4365,#6199ef)",
  "light-dark(#c5893b,#efb261)",
  "light-dark(#5b6fb5,#6181ef)",
  "light-dark(#b5576b,#ef617f)",
  "light-dark(#7a9a3a,#c0ef61)",
  "light-dark(#8a68a8,#ad61ef)",
  "light-dark(#486da4,#619aef)",
  "light-dark(#a0705a,#ef8e61)",
  "light-dark(#646c77,#b8c4d8)",
  "light-dark(#d1a72c,#efcb61)",
  "light-dark(#16181c,#eef2f8)",
];

const fmt = (v: number, d = 0) =>
  v.toLocaleString("en-IN", { maximumFractionDigits: d, minimumFractionDigits: d });
const pct = (a: number, b: number) => (b ? (a / b) * 100 : 0);
const cell = (c: any): Cell => ({
  without: c.without_hired_workers,
  hired: c.with_at_least_one_hired_worker,
  total: c.total,
});

function Card({
  title,
  note,
  children,
}: {
  title: string;
  note: string;
  children: React.ReactNode;
}) {
  return (
    <section className="dp-card">
      <h2>{title}</h2>
      <p className="dp-note">{note}</p>
      {children}
    </section>
  );
}

type View = "split" | "pie" | "donut" | "bars" | "columns" | "line" | "cards";
const VIEWS: Record<View, string> = {
  split: "Rural / urban",
  pie: "Pie",
  donut: "Donut",
  bars: "Bars",
  columns: "Columns",
  line: "Line",
  cards: "KPI cards",
};

function Pie({
  title,
  note,
  parts,
  split,
  start = "pie",
}: {
  title: string;
  note: string;
  parts: { name: string; value: number }[];
  split?: React.ReactNode;
  start?: View;
}) {
  const [view, setView] = useState<View>(start);
  const [tip, setTip] = useState<{ text: string; x: number; y: number } | null>(null);
  const sum = parts.reduce((a, p) => a + p.value, 0);
  const max = Math.max(1, ...parts.map((p) => p.value));
  const color = (i: number) => COLORS[i % COLORS.length];
  const text = (i: number) =>
    `${parts[i].name}: ${fmt(parts[i].value)} (${fmt(pct(parts[i].value, sum), 1)}%)`;

  // Mouse, touch and keyboard all open the same tooltip.
  const hover = (i: number) => {
    const show = (el: Element, x?: number, y?: number) => {
      const box = el.closest(".viz")!.getBoundingClientRect();
      const own = el.getBoundingClientRect();
      const px = (x ?? own.left + own.width / 2) - box.left;
      setTip({
        text: text(i),
        x: Math.min(Math.max(px, 90), box.width - 90),
        y: (y ?? own.top + own.height / 2) - box.top,
      });
    };
    return {
      tabIndex: 0,
      "aria-label": text(i),
      onMouseMove: (e: React.MouseEvent) => show(e.currentTarget, e.clientX, e.clientY),
      onClick: (e: React.MouseEvent) => show(e.currentTarget, e.clientX, e.clientY),
      onFocus: (e: React.FocusEvent) => show(e.currentTarget),
      onMouseLeave: () => setTip(null),
      onBlur: () => setTip(null),
    };
  };

  let angle = -Math.PI / 2;
  const point = (a: number) => `${100 + 95 * Math.cos(a)} ${100 + 95 * Math.sin(a)}`;
  const slices = parts.map((p, i) => {
    if (!p.value) return null;
    const from = angle;
    angle += (p.value / sum) * Math.PI * 2;
    if (p.value === sum)
      return (
        <circle key={p.name} cx={100} cy={100} r={95} fill={color(i)} {...hover(i)} />
      );
    const large = angle - from > Math.PI ? 1 : 0;
    return (
      <path
        key={p.name}
        fill={color(i)}
        stroke="light-dark(#fff,#171d29)"
        strokeWidth={0.7}
        {...hover(i)}
        d={`M100 100 L${point(from)} A95 95 0 ${large} 1 ${point(angle)} Z`}
      />
    );
  });

  const x = (i: number) => 45 + ((i + 0.5) * 540) / parts.length;
  const y = (v: number) => 200 - (v / max) * 180;
  const options = (Object.keys(VIEWS) as View[]).filter((v) => v !== "split" || split);

  return (
    <Card title={title} note={note}>
      <div className="views">
        {options.map((v) => (
          <button
            key={v}
            aria-pressed={view === v}
            onClick={() => {
              setView(v);
              setTip(null);
            }}
          >
            {VIEWS[v]}
          </button>
        ))}
      </div>
      {view === "split" ? (
        split
      ) : !sum ? (
        <div className="dp-empty">No persons recorded.</div>
      ) : (
        <div className="viz">
          {(view === "pie" || view === "donut") && (
            <>
              <svg viewBox="0 0 200 200" style={{ maxWidth: 240, margin: "8px auto" }}>
                {slices}
                {view === "donut" && <circle cx={100} cy={100} r={52} fill="light-dark(#fff,#171d29)" />}
              </svg>
              <div className="key">
                {parts.map((p, i) => (
                  <span key={p.name}>
                    <i style={{ background: color(i) }} />
                    {text(i)}
                  </span>
                ))}
              </div>
            </>
          )}
          {view === "bars" &&
            parts.map((p, i) => (
              <div className="row" key={p.name} {...hover(i)}>
                <span>{p.name}</span>
                <span className="stack">
                  <i style={{ width: `${pct(p.value, max)}%`, background: color(i) }} />
                </span>
                <span>{fmt(p.value)}</span>
              </div>
            ))}
          {(view === "columns" || view === "line") && (
            <svg viewBox="0 0 600 290">
              {[0, 0.5, 1].map((t) => (
                <g key={t}>
                  <line
                    x1={45}
                    x2={590}
                    y1={y(max * t)}
                    y2={y(max * t)}
                    stroke="light-dark(#e6ede7,#2a3449)"
                  />
                  <text x={40} y={y(max * t) + 4} textAnchor="end">
                    {fmt(max * t)}
                  </text>
                </g>
              ))}
              {view === "line" && (
                <polyline
                  fill="none"
                  stroke="light-dark(#2d4365,#6199ef)"
                  strokeWidth={2.5}
                  points={parts.map((p, i) => `${x(i)},${y(p.value)}`).join(" ")}
                />
              )}
              {parts.map((p, i) => (
                <g key={p.name}>
                  {view === "columns" ? (
                    <rect
                      x={x(i) - 200 / parts.length}
                      y={y(p.value)}
                      width={400 / parts.length}
                      height={200 - y(p.value)}
                      fill={color(i)}
                      {...hover(i)}
                    />
                  ) : (
                    <circle
                      cx={x(i)}
                      cy={y(p.value)}
                      r={6}
                      fill="light-dark(#2d4365,#6199ef)"
                      {...hover(i)}
                    />
                  )}
                  <text transform={`translate(${x(i)},212) rotate(-55)`} textAnchor="end">
                    {p.name}
                  </text>
                </g>
              ))}
            </svg>
          )}
          {view === "cards" && (
            <div className="tiles">
              {parts.map((p) => (
                <div key={p.name}>
                  {p.name}
                  <b>{fmt(p.value)}</b>
                  {fmt(pct(p.value, sum), 1)}%
                </div>
              ))}
            </div>
          )}
          {tip && (
            <div className="tip" style={{ left: tip.x, top: tip.y }}>
              {tip.text}
            </div>
          )}
        </div>
      )}
    </Card>
  );
}

type Chapter = { tab: string; title: string; text: string; share: number; dots: string };

function Story({ all }: { all: District[] }) {
  const [step, setStep] = useState(0);
  const add = (list: District[], f: (d: District) => number) =>
    list.reduce((n, d) => n + f(d), 0);
  const vid = all.filter((d) => d.vid);
  const total = add(vid, (d) => d.combined.total);
  const state = add(all, (d) => d.combined.total);
  const sorted = [...vid].sort((a, b) => b.combined.total - a.combined.total);
  const top = sorted.slice(0, 3);
  const last = sorted[sorted.length - 1];
  const urban = pct(
    add(vid, (d) => d.urban.total),
    add(all, (d) => d.urban.total),
  );
  const rural = pct(
    add(vid, (d) => d.rural.total),
    add(all, (d) => d.rural.total),
  );
  const hired = pct(
    add(vid, (d) => d.combined.hired),
    total,
  );
  const n = (v: number) => Math.round(v);

  const chapters: Chapter[] = [
    {
      tab: "Big picture",
      title: `About ${n(pct(total, state))} of every 100 workers`,
      text: `In 2013, ${fmt(state)} people worked in manufacturing in Maharashtra. ${fmt(total)} of them were in Vidarbha, which has ${vid.length} of the state’s ${all.length} districts.`,
      share: pct(total, state),
      dots: "Vidarbha’s share of the state",
    },
    {
      tab: "Three districts",
      title: `${top[0].name} is far ahead`,
      text: `${top.map((d) => `${d.name} (${fmt(d.combined.total)})`).join(", ")} together hold about ${n(
        pct(
          add(top, (d) => d.combined.total),
          total,
        ),
      )}% of the region’s manufacturing employment. At the other end, ${last.name} had ${fmt(last.combined.total)}.`,
      share: pct(
        add(top, (d) => d.combined.total),
        total,
      ),
      dots: "Share of Vidarbha held by the top three",
    },
    {
      tab: "Village and town",
      title: urban > rural ? "Stronger in towns" : "Stronger in villages",
      text: `Vidarbha had ${n(urban)}% of Maharashtra’s urban manufacturing workers and ${n(rural)}% of its rural ones. Rural and urban describe where the establishment was counted.`,
      share: rural,
      dots: "Vidarbha’s share of rural workers",
    },
    {
      tab: "Kind of work",
      title: "Self-run work matters",
      text: `About ${n(hired)} of every 100 Vidarbha workers were in an establishment with at least one hired worker. The other ${n(100 - hired)} were in units without any, often a person or family working on their own account.`,
      share: hired,
      dots: "In establishments with hired workers",
    },
    {
      tab: "Takeaway",
      title: "Room to grow, led by one district",
      text: `Vidarbha holds about ${n(pct(total, state))}% of the state’s manufacturing employment, and ${top[0].name} alone has a large part of it. This is a 2013 snapshot: it cannot show change since then, wages or output.`,
      share: pct(top[0].combined.total, total),
      dots: `${top[0].name}’s share of Vidarbha`,
    },
  ];
  const c = chapters[step];

  return (
    <section className="story" aria-label="What the data says">
      {chapters.map((x, i) => (
        <button
          key={x.tab}
          aria-current={i === step ? "step" : undefined}
          onClick={() => setStep(i)}
        >
          {i + 1}. {x.tab}
        </button>
      ))}
      <div className="story-body" aria-live="polite">
        <div>
          <h2>{c.title}</h2>
          <p>{c.text}</p>
        </div>
        <div>
          <div className="dots" role="img" aria-label={`${c.dots}: ${n(c.share)} of 100`}>
            {Array.from({ length: 100 }, (_, i) => (
              <i key={i} className={i < n(c.share) ? "on" : ""} />
            ))}
          </div>
          <p>
            {c.dots}: {n(c.share)}%
          </p>
        </div>
      </div>
      <button disabled={step === 0} onClick={() => setStep(step - 1)}>
        ← Back
      </button>
      <button disabled={step === chapters.length - 1} onClick={() => setStep(step + 1)}>
        Next →
      </button>
    </section>
  );
}

type Mode = "count" | "perDistrict" | "mix";
const MODES: Record<Mode, string> = {
  count: "Persons",
  perDistrict: "Average per district",
  mix: "% of region’s own total",
};

function RegionCompare({ all }: { all: District[] }) {
  const [mode, setMode] = useState<Mode>("count");
  const [view, setView] = useState("Bars");
  const [tip, setTip] = useState("");
  const regions = [
    { name: "Vidarbha", list: all.filter((d) => d.vid), color: COLORS[0] },
    { name: "Rest of Maharashtra", list: all.filter((d) => !d.vid), color: COLORS[1] },
  ];
  const measures: [string, (d: District) => number][] = [
    ["Total", (d) => d.combined.total],
    ["Rural", (d) => d.rural.total],
    ["Urban", (d) => d.urban.total],
    ["Without hired", (d) => d.combined.without],
    ["With hired", (d) => d.combined.hired],
  ];
  const add = (l: District[], f: (d: District) => number) =>
    l.reduce((n, d) => n + f(d), 0);
  const data = measures.map(([name, f]) => ({
    name,
    values: regions.map((r) => {
      const v = add(r.list, f);
      if (mode === "count") return v;
      if (mode === "perDistrict") return v / r.list.length;
      return pct(
        v,
        add(r.list, (d) => d.combined.total),
      );
    }),
  }));
  const max = Math.max(...data.flatMap((d) => d.values));
  const show = (v: number) => (mode === "mix" ? `${fmt(v, 1)}%` : fmt(v));
  const text = (i: number, k: number) =>
    `${regions[k].name}, ${data[i].name}: ${show(data[i].values[k])}`;
  const hover = (i: number, k: number) => ({
    onMouseEnter: () => setTip(text(i, k)),
    onClick: () => setTip(text(i, k)),
  });
  const x = (i: number) => 100 + i * 115;
  const y = (v: number) => 220 - (v / max) * 195;

  return (
    <Card
      title="Vidarbha vs Rest of Maharashtra"
      note="11 districts against the other 24, Census 2013."
    >
      <div className="views">
        {Object.entries(MODES).map(([k, v]) => (
          <button
            key={k}
            aria-pressed={mode === k}
            onClick={() => {
              setMode(k as Mode);
              setTip("");
            }}
          >
            {v}
          </button>
        ))}
      </div>
      <div className="views">
        {["Bars", "Columns", "Line", "Share split", "KPI cards"].map((v) => (
          <button key={v} aria-pressed={view === v} onClick={() => setView(v)}>
            {v}
          </button>
        ))}
      </div>
      <div className="viz">
        {view === "Bars" &&
          data.map((d, i) => (
            <div key={d.name}>
              <p className="dp-note">{d.name}</p>
              {regions.map((r, k) => (
                <div className="row" key={r.name} {...hover(i, k)} title={text(i, k)}>
                  <span>{k ? "Rest" : "Vidarbha"}</span>
                  <span className="stack">
                    <i
                      style={{ width: `${pct(d.values[k], max)}%`, background: r.color }}
                    />
                  </span>
                  <span>{show(d.values[k])}</span>
                </div>
              ))}
            </div>
          ))}
        {(view === "Columns" || view === "Line") && (
          <svg viewBox="0 0 640 250">
            {[0, 0.5, 1].map((t) => (
              <g key={t}>
                <line x1={55} x2={630} y1={y(max * t)} y2={y(max * t)} stroke="#e6ede7" />
                <text x={50} y={y(max * t) + 4} textAnchor="end">
                  {mode === "mix" ? `${fmt(max * t)}%` : fmt(max * t)}
                </text>
              </g>
            ))}
            {data.map((d, i) => (
              <text key={d.name} x={x(i)} y={240} textAnchor="middle">
                {d.name}
              </text>
            ))}
            {regions.map((r, k) => (
              <g key={r.name} fill={r.color}>
                {view === "Line" && (
                  <polyline
                    fill="none"
                    stroke={r.color}
                    strokeWidth={3}
                    points={data.map((d, i) => `${x(i)},${y(d.values[k])}`).join(" ")}
                  />
                )}
                {data.map((d, i) =>
                  view === "Line" ? (
                    <circle
                      key={d.name}
                      cx={x(i)}
                      cy={y(d.values[k])}
                      r={6}
                      {...hover(i, k)}
                    >
                      <title>{text(i, k)}</title>
                    </circle>
                  ) : (
                    <rect
                      key={d.name}
                      x={x(i) - 36 + k * 37}
                      y={y(d.values[k])}
                      width={35}
                      height={220 - y(d.values[k])}
                      {...hover(i, k)}
                    >
                      <title>{text(i, k)}</title>
                    </rect>
                  ),
                )}
              </g>
            ))}
          </svg>
        )}
        {view === "Share split" &&
          measures.map(([name, f]) => {
            const v = add(regions[0].list, f);
            const share = pct(v, add(all, f));
            return (
              <div
                className="row"
                key={name}
                title={`${name}: Vidarbha ${fmt(share, 1)}%`}
              >
                <span>{name}</span>
                <span className="stack" style={{ background: COLORS[1] }}>
                  <i style={{ width: `${share}%`, background: COLORS[0] }} />
                </span>
                <span>{fmt(share, 1)}%</span>
              </div>
            );
          })}
        {view === "KPI cards" && (
          <div className="tiles">
            {data.map((d) => (
              <div key={d.name}>
                {d.name}
                <b>{show(d.values[0])}</b>
                Rest: {show(d.values[1])}
              </div>
            ))}
          </div>
        )}
      </div>
      <p className="dp-note" aria-live="polite">
        {view === "Share split"
          ? "Green is Vidarbha’s share of the state total; gold is the rest."
          : tip || "Green is Vidarbha, gold is the rest. Hover or tap for values."}
      </p>
    </Card>
  );
}

export default function ManufacturingEmployment() {
  const [all, setAll] = useState<District[]>([]);
  const [error, setError] = useState("");
  const [sector, setSector] = useState<Sector>("combined");
  const [worker, setWorker] = useState<Worker>("total");
  const [scope, setScope] = useState("vid");
  const [query, setQuery] = useState("");
  const [a, setA] = useState("Nagpur");
  const [b, setB] = useState("Amravati");

  useEffect(() => {
    const c = new AbortController();
    fetch("/data/via/sixth_economic_census_2013_maharashtra_table_4_6.json", {
      signal: c.signal,
    })
      .then((r) => {
        if (!r.ok) throw new Error(`Unable to load dataset (${r.status})`);
        return r.json();
      })
      .then((j) =>
        setAll(
          j.districts.map((d: any) => ({
            name: d.district_name,
            vid: isVidarbhaDistrict(d.district_name),
            rural: cell(d.rural),
            urban: cell(d.urban),
            combined: cell(d.combined),
          })),
        ),
      )
      .catch((e) => {
        if (!c.signal.aborted) setError(String(e));
      });
    return () => c.abort();
  }, []);

  if (!all.length)
    return (
      <main className="dp">
        <style>{CSS}</style>
        <div className="dp-empty">{error || "Loading manufacturing data…"}</div>
      </main>
    );

  const get = (d: District) => d[sector][worker];
  const add = (list: District[], f: (d: District) => number) =>
    list.reduce((n, d) => n + f(d), 0);
  const vid = all.filter((d) => d.vid);
  const rest = all.filter((d) => !d.vid);
  const groups = [vid, rest, all];
  const scoped = scope === "vid" ? vid : all;
  const ranked = [...scoped].sort((p, q) => get(q) - get(p));
  const max = Math.max(1, get(ranked[0]));
  const rows = ranked.filter((d) =>
    d.name.toLowerCase().includes(query.trim().toLowerCase()),
  );
  const vidRanked = [...vid].sort((p, q) => get(q) - get(p));
  const leader = vidRanked[0];
  const pair = [a, b].map((n) => all.find((d) => d.name === n)!);
  const names = all.map((d) => d.name);
  const label = `${SECTORS[sector]}, ${WORKERS[worker].toLowerCase()}`;

  const lines: [string, (l: District[]) => string][] = [
    ["Persons employed", (l) => fmt(add(l, get))],
    ["Share of Maharashtra", (l) => `${fmt(pct(add(l, get), add(all, get)), 1)}%`],
    ["Average per district", (l) => fmt(add(l, get) / l.length)],
    [
      "Rural share",
      (l) =>
        `${fmt(
          pct(
            add(l, (d) => d.rural[worker]),
            add(l, (d) => d.combined[worker]),
          ),
          1,
        )}%`,
    ],
    [
      "In establishments with hired workers",
      (l) =>
        `${fmt(
          pct(
            add(l, (d) => d[sector].hired),
            add(l, (d) => d[sector].total),
          ),
          1,
        )}%`,
    ],
  ];

  const download = () => {
    const keys = Object.keys(SECTORS) as Sector[];
    const csv = [
      [
        "District",
        "Region",
        ...keys.flatMap((k) => Object.values(WORKERS).map((w) => `${SECTORS[k]} - ${w}`)),
      ].join(","),
      ...rows.map((d) =>
        [
          d.name,
          d.vid ? "Vidarbha" : "Rest of Maharashtra",
          ...keys.flatMap((k) => (Object.keys(WORKERS) as Worker[]).map((w) => d[k][w])),
        ].join(","),
      ),
    ].join("\n");
    const link = document.createElement("a");
    link.href = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
    link.download = "manufacturing-employment-2013.csv";
    link.click();
    URL.revokeObjectURL(link.href);
  };

  return (
    <main className="dp">
      <style>{CSS}</style>
      <a className="dp-back" href="#/">
        ← Back to VIA home
      </a>
      <header className="dp-hero">
        <div>
          <h1>Manufacturing Employment</h1>
          <p>Persons employed in Vidarbha, compared with the rest of Maharashtra.</p>
        </div>
        <div className="dp-period">
          <b>2013</b>Sixth Economic Census
        </div>
      </header>

      <Story all={all} />

      <div className="dp-controls">
        <label>
          Sector
          <select value={sector} onChange={(e) => setSector(e.target.value as Sector)}>
            {Object.entries(SECTORS).map(([k, v]) => (
              <option key={k} value={k}>
                {v}
              </option>
            ))}
          </select>
        </label>
        <label>
          Establishment type
          <select value={worker} onChange={(e) => setWorker(e.target.value as Worker)}>
            {Object.entries(WORKERS).map(([k, v]) => (
              <option key={k} value={k}>
                {v}
              </option>
            ))}
          </select>
        </label>
        <label>
          Districts shown
          <select value={scope} onChange={(e) => setScope(e.target.value)}>
            <option value="vid">Vidarbha</option>
            <option value="all">All Maharashtra</option>
          </select>
        </label>
        <button
          className="dp-reset"
          onClick={() => {
            setSector("combined");
            setWorker("total");
            setScope("vid");
            setQuery("");
          }}
        >
          Reset filters
        </button>
      </div>

      <div className="dp-kpis">
        <Kpi
          label="Vidarbha persons employed"
          value={fmt(add(vid, get))}
          detail={label}
        />
        <Kpi
          label="Share of Maharashtra"
          value={`${fmt(pct(add(vid, get), add(all, get)), 1)}%`}
          detail={`State total ${fmt(add(all, get))}`}
        />
        <Kpi
          label="Leading Vidarbha district"
          value={leader.name}
          detail={`${fmt(get(leader))} persons`}
        />
        <Kpi
          label="Top 3 districts’ share"
          value={`${fmt(pct(add(vidRanked.slice(0, 3), get), add(vid, get)), 1)}%`}
          detail="Of the Vidarbha total"
        />
      </div>

      <details className="dp-card" style={{ marginBottom: 14 }}>
        <summary>What do these words mean?</summary>
        <p>
          <b>Persons employed:</b> people working, not the number of units or the output.
        </p>
        <p>
          <b>Establishment:</b> a place or unit where the work is carried out.
        </p>
        <p>
          <b>Hired worker:</b> a person employed for pay, as opposed to unpaid family or
          own work.
        </p>
      </details>

      <div className="pies">
        <Pie
          title="Share of the state"
          note={label}
          parts={[
            { name: "Vidarbha", value: add(vid, get) },
            { name: "Rest", value: add(rest, get) },
          ]}
        />
        <Pie
          title="Rural and urban"
          note={`Vidarbha, ${WORKERS[worker].toLowerCase()}`}
          parts={(["rural", "urban"] as const).map((k) => ({
            name: SECTORS[k],
            value: add(vid, (d) => d[k][worker]),
          }))}
        />
        <Pie
          title="Hired workers"
          note={`Vidarbha, ${SECTORS[sector].toLowerCase()}`}
          parts={(["without", "hired"] as const).map((k) => ({
            name: k === "hired" ? "With hired" : "Without hired",
            value: add(vid, (d) => d[sector][k]),
          }))}
        />
      </div>

      <RegionCompare all={all} />

      <Card title="Vidarbha vs Maharashtra" note={label}>
        <div className="dp-table-wrap">
          <table>
            <thead>
              <tr>
                {["Measure", "Vidarbha", "Rest of Maharashtra", "Maharashtra"].map(
                  (h) => (
                    <th key={h}>{h}</th>
                  ),
                )}
              </tr>
            </thead>
            <tbody>
              {lines.map(([name, f]) => (
                <tr key={name}>
                  <td>{name}</td>
                  {groups.map((g, i) => (
                    <td key={i}>{f(g)}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <div className="two">
        <Pie
          title="District ranking"
          note={`${WORKERS[worker]}. In the rural / urban view, green is rural and gold is urban.`}
          start="split"
          parts={ranked.map((d) => ({ name: d.name, value: get(d) }))}
          split={
            <div className="split">
              {ranked.map((d) => (
                <div className="row" key={d.name}>
                  <span>
                    {d.vid && scope === "all" ? "★ " : ""}
                    {d.name}
                  </span>
                  <span className="stack">
                    {(["rural", "urban"] as const).map((k, i) =>
                      sector === "combined" || sector === k ? (
                        <i
                          key={k}
                          title={`${SECTORS[k]}: ${fmt(d[k][worker])}`}
                          style={{
                            width: `${pct(d[k][worker], max)}%`,
                            background: COLORS[i],
                          }}
                        />
                      ) : null,
                    )}
                  </span>
                  <span>{fmt(get(d))}</span>
                </div>
              ))}
            </div>
          }
        />
        <Pie
          title="District share of Vidarbha"
          note={label}
          parts={vidRanked.map((d) => ({ name: d.name, value: get(d) }))}
        />
      </div>

      <Card
        title="Self-run work by district"
        note={`Share of workers in units without hired workers, ${SECTORS[sector].toLowerCase()}. State average: ${fmt(
          pct(
            add(all, (d) => d[sector].without),
            add(all, (d) => d[sector].total),
          ),
          1,
        )}%.`}
      >
        {[...scoped]
          .sort(
            (p, q) =>
              pct(q[sector].without, q[sector].total) -
              pct(p[sector].without, p[sector].total),
          )
          .map((d) => (
            <div className="row" key={d.name}>
              <span>{d.name}</span>
              <span className="stack">
                <i
                  style={{
                    width: `${pct(d[sector].without, d[sector].total)}%`,
                    background: COLORS[0],
                  }}
                />
              </span>
              <span>{fmt(pct(d[sector].without, d[sector].total), 1)}%</span>
            </div>
          ))}
      </Card>

      <Card title="Compare two districts" note="Pick any two of the 35 districts.">
        <div className="dp-controls">
          <Select label="First" value={a} onChange={setA} options={names} />
          <Select label="Second" value={b} onChange={setB} options={names} />
        </div>
        {(Object.keys(SECTORS) as Sector[]).map((k) => (
          <div key={k}>
            <p className="dp-note">{SECTORS[k]}</p>
            {pair.map((d, i) => (
              <div className="row" key={i}>
                <span>{d.name}</span>
                <span className="stack">
                  <i
                    style={{
                      background: COLORS[i],
                      width: `${pct(d[k][worker], Math.max(pair[0][k][worker], pair[1][k][worker]))}%`,
                    }}
                  />
                </span>
                <span>{fmt(d[k][worker])}</span>
              </div>
            ))}
          </div>
        ))}
      </Card>

      <Card
        title="District table"
        note={`${SECTORS[sector]}. Sorted by the selected establishment type.`}
      >
        <div className="dp-controls">
          <label>
            Find district
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search district"
            />
          </label>
          <button className="dp-reset" onClick={download} disabled={!rows.length}>
            Download CSV
          </button>
        </div>
        <div className="dp-table-wrap">
          <table>
            <thead>
              <tr>
                {["District", "Without hired", "With hired", "Total"].map((h) => (
                  <th key={h}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((d) => (
                <tr key={d.name}>
                  <td>{d.name}</td>
                  <td>{fmt(d[sector].without)}</td>
                  <td>{fmt(d[sector].hired)}</td>
                  <td>{fmt(d[sector].total)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {!rows.length && <div className="dp-empty">No district matches “{query}”.</div>}
        </div>
      </Card>

      <p className="dp-foot">
        Source: Sixth Economic Census 2013, Maharashtra, Table 4.6, Directorate of
        Economics and Statistics. Figures count persons employed, not factories or
        production.
      </p>
    </main>
  );
}