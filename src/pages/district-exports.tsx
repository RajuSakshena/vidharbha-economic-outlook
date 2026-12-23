import { useEffect, useState } from "react";
import { isVidarbhaDistrict } from "../vidarbha";

const CSS = String.raw`
.dp {
  max-width: 1380px;
  margin: 0 auto;
  padding: 25px 26px 60px;
  color: #173a34;
  font-family: Geist, Inter, system-ui, sans-serif;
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
  color: #5e796d;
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
  border-bottom: 1px solid #dfe8e1;
}
.dp-kicker {
  font-size: 13px;
  font-weight: 850;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: #168071;
}
.dp h1 {
  font:
    800 clamp(42px, 5.8vw, 72px) / 0.94 Impact,
    "Arial Narrow",
    sans-serif;
  letter-spacing: -0.02em;
  margin: 9px 0;
  color: #173e39;
}
.dp-hero p {
  font-size: 16px;
  line-height: 1.7;
  color: #64776d;
  max-width: 760px;
  margin: 0;
}
.dp-period {
  min-width: 135px;
  text-align: right;
  color: #809087;
  font-size: 13px;
  line-height: 1.5;
}
.dp-period b {
  display: block;
  color: #167c70;
  font:
    800 26px/1.1 Impact,
    "Arial Narrow",
    sans-serif;
  margin-bottom: 5px;
}
.dp-controls {
  display: flex;
  align-items: end;
  gap: 10px;
  flex-wrap: wrap;
  padding: 13px;
  background: #fff;
  border: 1px solid #dfe8e1;
  border-radius: 13px;
  margin: 15px 0;
}
.dp-controls label {
  display: grid;
  gap: 5px;
  color: #718178;
  font-size: 13px;
  font-weight: 850;
  letter-spacing: 0.1em;
  text-transform: uppercase;
}
.dp-controls select,
.dp-controls input {
  min-width: 150px;
  border: 1px solid #dce5de;
  border-radius: 8px;
  padding: 9px 10px;
  background: #fbfcfa;
  color: #29483e;
  font-size: 14px;
}
.dp-reset {
  margin-left: auto;
  border: 1px solid #d5e1d9;
  background: #f4f8f5;
  color: #34584b;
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
  background: #fff;
  border: 1px solid #dfe8e1;
  border-radius: 15px;
  padding: 16px;
  min-width: 0;
  box-shadow: 0 5px 20px #183b3006;
}
.dp-kpi span {
  display: block;
  font-size: 13px;
  font-weight: 750;
  color: #718279;
}
.dp-kpi strong {
  display: block;
  font:
    800 clamp(22px, 2.4vw, 32px) / 1.1 Impact,
    "Arial Narrow",
    sans-serif;
  color: #173f39;
  margin: 8px 0 5px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.dp-kpi small {
  font-size: 13px;
  line-height: 1.4;
  color: #8b9991;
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
    800 26px/1 Impact,
    "Arial Narrow",
    sans-serif;
  margin: 5px 0 7px;
  color: #173e39;
}
.dp-card-head p {
  font-size: 14px;
  line-height: 1.5;
  color: #78877f;
  margin: 0;
  max-width: 650px;
}
.dp-eyebrow {
  font-size: 13px;
  font-weight: 850;
  letter-spacing: 0.15em;
  text-transform: uppercase;
  color: #168071;
}
.dp-pill {
  display: inline-block;
  border: 1px solid #dce7df;
  background: #edf4ef;
  color: #5d7569;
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
  background: #edf2ee;
  border-radius: 99px;
  overflow: hidden;
}
.dp-track i {
  display: block;
  height: 100%;
  border-radius: 99px;
  background: linear-gradient(90deg, #167c70, #75ad91);
}
.dp-bar-value {
  font:
    500 9px "Geist Mono",
    monospace;
  text-align: right;
  color: #496157;
  white-space: nowrap;
}
.dp-callout {
  background: #173f39;
  color: #fff;
  border-radius: 15px;
  padding: 20px;
}
.dp-callout .dp-eyebrow {
  color: #a8d2c4;
}
.dp-callout h2 {
  font:
    800 30px/1 Impact,
    "Arial Narrow",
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
  border: 1px solid #e6ede7;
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
  background: #edf4ef;
  color: #4e675a;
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
  border-top: 1px solid #edf1ee;
  text-align: right;
  color: #4a6156;
}
.dp td:first-child {
  font-weight: 750;
  color: #1c4238;
}
.dp tr:hover td {
  background: #f7faf7;
}
.dp-note {
  font-size: 13px;
  line-height: 1.65;
  color: #829188;
  margin: 12px 0 0;
}
.dp-foot {
  border-top: 1px solid #dfe8e1;
  margin-top: 18px;
  padding-top: 12px;
  font-size: 13px;
  line-height: 1.6;
  color: #87958d;
}
.dp-empty {
  padding: 28px;
  text-align: center;
  color: #829188;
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
.dp .story{background:#173f39;color:#fff;border-radius:15px;padding:22px;margin-bottom:14px}
.dp .story h2{color:#fff;font-size:30px;margin:10px 0}
.dp .story p{font-size:16px;line-height:1.7;max-width:620px}
.dp .story-body{display:grid;grid-template-columns:1fr 220px;gap:24px;align-items:center;min-height:250px}
.dp .dots{display:grid;grid-template-columns:repeat(10,1fr);gap:6px}
.dp .dots i{aspect-ratio:1;border-radius:50%;background:#ffffff2e}
.dp .dots i.on{background:#e5c18a}
.dp .story button{border:1px solid #ffffff55;background:transparent;color:#fff;border-radius:8px;padding:8px 12px;margin:4px 6px 0 0}
.dp .story button[aria-current="step"]{background:#e5c18a;border-color:#e5c18a;color:#173f39}
.dp .story button:disabled{opacity:.4}
@media(max-width:700px){.dp .story-body{grid-template-columns:1fr}.dp .dots{max-width:220px}}
.dp .views{display:flex;gap:4px;flex-wrap:wrap;margin:8px 0}
.dp .views button{border:1px solid #d5e1d9;background:#f4f8f5;color:#34584b;border-radius:7px;padding:5px 9px;font-size:13px}
.dp .views button[aria-pressed="true"]{background:#173f39;color:#fff}
.dp .viz{position:relative}
.dp .viz svg{display:block;width:100%;height:auto}
.dp .viz svg text{font-size:12px;fill:#5e796d}
.dp .tip{position:absolute;z-index:5;pointer-events:none;background:#102c28;color:#fff;border-radius:8px;padding:7px 10px;font-size:13px;white-space:nowrap;transform:translate(-50%,-125%)}
.dp .tiles{display:grid;grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:8px}
.dp .tiles div{border:1px solid #dfe8e1;border-radius:10px;padding:10px;font-size:13px}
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

type District = { name: string; vid: boolean; y25: number; y26: number; share: number };
type Year = "y26" | "y25";
const YEARS: Record<Year, string> = { y26: "2026 YTD", y25: "2025" };
const fmt = (v: number, d = Math.abs(v) < 1000 ? 1 : 0) =>
  v.toLocaleString("en-IN", { maximumFractionDigits: d, minimumFractionDigits: d });
const pct = (a: number, b: number) => (b ? (a / b) * 100 : 0);
const add = (l: District[], k: Year) => l.reduce((n, d) => n + d[k], 0);
// 2026 is a part year, so it is read as progress against 2025, never as growth.
const pace = (l: District[]) => pct(add(l, "y26"), add(l, "y25"));

const COLORS = [
  "#167c70",
  "#c5893b",
  "#5b6fb5",
  "#b5576b",
  "#7a9a3a",
  "#8a68a8",
  "#3c93b0",
  "#a0705a",
  "#66756e",
  "#d1a72c",
  "#2f4f46",
];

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
        stroke="#fff"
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
        <div className="dp-empty">No exports recorded.</div>
      ) : (
        <div className="viz">
          {(view === "pie" || view === "donut") && (
            <>
              <svg viewBox="0 0 200 200" style={{ maxWidth: 240, margin: "8px auto" }}>
                {slices}
                {view === "donut" && <circle cx={100} cy={100} r={52} fill="#fff" />}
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
                    stroke="#e6ede7"
                  />
                  <text x={40} y={y(max * t) + 4} textAnchor="end">
                    {fmt(max * t)}
                  </text>
                </g>
              ))}
              {view === "line" && (
                <polyline
                  fill="none"
                  stroke="#167c70"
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
                      fill="#167c70"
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

function Story({ all }: { all: District[] }) {
  const [step, setStep] = useState(0);
  const vid = all.filter((d) => d.vid);
  const by = (n: string) => all.find((d) => d.name === n)!;
  const nagpur = by("Nagpur");
  const gad = by("Gadchiroli");
  const chapters = [
    {
      tab: "Big picture",
      title: `About ${fmt(pct(add(vid, "y26"), add(all, "y26")), 1)} of every 100 dollars`,
      text: `Vidarbha’s ${vid.length} districts exported goods worth USD ${fmt(add(vid, "y26"))} million in 2026 so far, out of the state’s USD ${fmt(add(all, "y26"))} million.`,
      share: pct(add(vid, "y26"), add(all, "y26")),
      dots: "Vidarbha’s share of state exports",
    },
    {
      tab: "Nagpur",
      title: "One district carries the region",
      text: `Nagpur exported USD ${fmt(nagpur.y26)} million. The other ten Vidarbha districts together make up the rest.`,
      share: pct(nagpur.y26, add(vid, "y26")),
      dots: "Nagpur’s share of Vidarbha exports",
    },
    {
      tab: "Gadchiroli",
      title: "The surprise",
      text: `Gadchiroli has already exported USD ${fmt(gad.y26)} million in part of 2026, against USD ${fmt(gad.y25)} million in all of 2025. The data does not say why.`,
      share: pct(gad.y26, add(vid, "y26")),
      dots: "Gadchiroli’s share of Vidarbha exports",
    },
    {
      tab: "Read with care",
      title: "2026 is not over",
      text: `Vidarbha has reached ${fmt(pace(vid), 0)}% of its 2025 figure, and the state ${fmt(pace(all), 0)}%. A lower 2026 number is not yet a fall.`,
      share: pace(vid),
      dots: "Vidarbha’s 2026 YTD against 2025",
    },
  ];
  const c = chapters[step];
  const on = Math.min(100, Math.round(c.share));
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
          <div className="dots" role="img" aria-label={`${c.dots}: ${fmt(c.share, 1)}%`}>
            {Array.from({ length: 100 }, (_, i) => (
              <i key={i} className={i < on ? "on" : ""} />
            ))}
          </div>
          <p>
            {c.dots}: {fmt(c.share, 1)}%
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

export default function DistrictExports() {
  const [all, setAll] = useState<District[]>([]);
  const [other, setOther] = useState({ y25: 0, y26: 0 });
  const [error, setError] = useState("");
  const [year, setYear] = useState<Year>("y26");
  const [scope, setScope] = useState("vid");
  const [query, setQuery] = useState("");
  const [a, setA] = useState("Nagpur");
  const [b, setB] = useState("Pune");

  useEffect(() => {
    const c = new AbortController();
    fetch("/data/via/district_exports_2025_2026_ytd.json", { signal: c.signal })
      .then((r) => {
        if (!r.ok) throw new Error(`Unable to load dataset (${r.status})`);
        return r.json();
      })
      .then((j) => {
        const rows: District[] = j.records.map((r: any) => ({
          name: r.district_name,
          vid: isVidarbhaDistrict(r.district_name),
          y25: r.export_2025_usd_million,
          y26: r.export_2026_ytd_usd_million,
          share: r.share_2026_percent,
        }));
        setOther(rows.find((d) => d.name === "Unspecified") ?? { y25: 0, y26: 0 });
        setAll(rows.filter((d) => d.name !== "Unspecified"));
      })
      .catch((e) => {
        if (!c.signal.aborted) setError(String(e));
      });
    return () => c.abort();
  }, []);

  if (!all.length)
    return (
      <main className="dp">
        <style>{CSS}</style>
        <div className="dp-empty">{error || "Loading export data…"}</div>
      </main>
    );

  const vid = all.filter((d) => d.vid);
  const rest = all.filter((d) => !d.vid);
  const scoped = scope === "vid" ? vid : all;
  const sorted = (l: District[], k: Year) => [...l].sort((p, q) => q[k] - p[k]);
  const ranked = sorted(scoped, year);
  const rows = ranked.filter((d) =>
    d.name.toLowerCase().includes(query.trim().toLowerCase()),
  );
  const rank = (d: District, k: Year) => all.filter((o) => o[k] > d[k]).length + 1;
  const max = Math.max(...ranked.map((d) => Math.max(d.y25, d.y26)));
  const pair = [a, b].map((n) => all.find((d) => d.name === n)!);
  const names = all.map((d) => d.name);
  const top = (l: District[]) => {
    const list = sorted(l, year);
    const parts = list.slice(0, 10).map((d) => ({ name: d.name, value: d[year] }));
    if (list.length > 10)
      parts.push({ name: "Others", value: add(list.slice(10), year) });
    return parts;
  };
  const stateTotal = (k: Year) => add(all, k) + other[k];

  const lines: [string, (l: District[]) => string][] = [
    ["2025 (USD million)", (l) => fmt(add(l, "y25"))],
    ["2026 YTD (USD million)", (l) => fmt(add(l, "y26"))],
    ["2026 YTD as % of 2025", (l) => `${fmt(pace(l), 1)}%`],
    [
      "Share of districts’ total, 2025",
      (l) => `${fmt(pct(add(l, "y25"), add(all, "y25")), 1)}%`,
    ],
    [
      "Share of districts’ total, 2026",
      (l) => `${fmt(pct(add(l, "y26"), add(all, "y26")), 1)}%`,
    ],
    [`Average per district, ${YEARS[year]}`, (l) => fmt(add(l, year) / l.length)],
    ["Top district", (l) => sorted(l, year)[0].name],
  ];

  const bars = (list: District[]) =>
    list.map((d) => (
      <div key={d.name}>
        <p className="dp-note">{d.name}</p>
        {(["y25", "y26"] as const).map((k, i) => (
          <div
            className="row"
            key={k}
            title={`${d.name}, ${YEARS[k]}: USD ${fmt(d[k])} million`}
          >
            <span>{YEARS[k]}</span>
            <span className="stack">
              <i
                style={{
                  width: `${pct(d[k], Math.max(max, ...list.map((o) => Math.max(o.y25, o.y26))))}%`,
                  background: COLORS[i],
                }}
              />
            </span>
            <span>{fmt(d[k])}</span>
          </div>
        ))}
      </div>
    ));

  const download = () => {
    const csv = ["District,Region,2025 USD mn,2026 YTD USD mn,Share 2026 %"]
      .concat(
        rows.map((d) =>
          [
            d.name,
            d.vid ? "Vidarbha" : "Rest of Maharashtra",
            d.y25,
            d.y26,
            d.share,
          ].join(","),
        ),
      )
      .join("\n");
    const link = document.createElement("a");
    link.href = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
    link.download = "district-exports-2025-2026.csv";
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
          <h1>District Exports</h1>
          <p>
            Vidarbha’s exports by district, compared with the rest of Maharashtra. Values
            in USD million.
          </p>
        </div>
        <div className="dp-period">
          <b>2025–26</b>2026 is year to date
        </div>
      </header>

      <Story all={all} />

      <div className="dp-controls">
        <label>
          Year
          <select value={year} onChange={(e) => setYear(e.target.value as Year)}>
            {Object.entries(YEARS).map(([k, v]) => (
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
            setYear("y26");
            setScope("vid");
            setQuery("");
          }}
        >
          Reset filters
        </button>
      </div>

      <div className="dp-kpis">
        <Kpi
          label={`Vidarbha exports, ${YEARS[year]}`}
          value={fmt(add(vid, year))}
          detail="USD million"
        />
        <Kpi
          label="Share of Maharashtra"
          value={`${fmt(pct(add(vid, year), stateTotal(year)), 1)}%`}
          detail={`State total USD ${fmt(stateTotal(year))} million`}
        />
        <Kpi
          label="Top Vidarbha district"
          value={sorted(vid, year)[0].name}
          detail={`USD ${fmt(sorted(vid, year)[0][year])} million`}
        />
        <Kpi
          label="2026 YTD vs 2025"
          value={`${fmt(pace(vid), 1)}%`}
          detail={`State ${fmt(pace(all), 1)}%`}
        />
      </div>

      <div className="two">
        <Pie
          title="Vidarbha vs rest"
          note={`${YEARS[year]}, USD million`}
          parts={[
            { name: "Vidarbha", value: add(vid, year) },
            { name: "Rest of Maharashtra", value: add(rest, year) },
          ]}
        />
        <Pie
          title="Inside Vidarbha"
          note={`${YEARS[year]}, share by district`}
          start="donut"
          parts={sorted(vid, year).map((d) => ({ name: d.name, value: d[year] }))}
        />
        <Pie
          title="State’s top 10 districts"
          note={`${YEARS[year]}, with the others combined`}
          start="bars"
          parts={top(all)}
        />
        <Card
          title="2026 progress against 2025"
          note="100% means the 2025 figure has already been matched."
        >
          <div style={{ maxHeight: 520, overflow: "auto" }}>
            {[...scoped]
              .sort((p, q) => pace([q]) - pace([p]))
              .map((d) => (
                <div
                  className="row"
                  key={d.name}
                  title={`${d.name}: ${fmt(pace([d]), 1)}%`}
                >
                  <span>{d.name}</span>
                  <span className="stack">
                    <i
                      style={{
                        width: `${Math.min(100, pace([d]))}%`,
                        background: COLORS[pace([d]) >= 100 ? 1 : 0],
                      }}
                    />
                  </span>
                  <span>{fmt(pace([d]), 0)}%</span>
                </div>
              ))}
          </div>
          <p className="dp-note">Gold bars have passed 2025. Bars stop at 100%.</p>
        </Card>
      </div>

      <Card
        title="Vidarbha vs Maharashtra"
        note="District-attributed exports. Unspecified exports are left out."
      >
        <div className="dp-table-wrap">
          <table>
            <thead>
              <tr>
                {["Measure", "Vidarbha", "Rest of Maharashtra", "All districts"].map(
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
                  {[vid, rest, all].map((g, i) => (
                    <td key={i}>{f(g)}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <Card title="Compare two districts" note="USD million, 2025 and 2026 YTD.">
        <div className="dp-controls">
          <Select label="First" value={a} onChange={setA} options={names} />
          <Select label="Second" value={b} onChange={setB} options={names} />
        </div>
        {bars(a === b ? [pair[0]] : pair)}
      </Card>

      <Card
        title="District table"
        note="State rank is among 36 districts. A rank change can still move as 2026 fills in."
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
                {[
                  "District",
                  "2025",
                  "2026 YTD",
                  "Share 2026",
                  "Rank 2025",
                  "Rank 2026",
                ].map((h) => (
                  <th key={h}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((d) => (
                <tr key={d.name}>
                  <td>{d.name}</td>
                  <td>{fmt(d.y25, 2)}</td>
                  <td>{fmt(d.y26, 2)}</td>
                  <td>{fmt(d.share, 2)}%</td>
                  <td>{rank(d, "y25")}</td>
                  <td>{rank(d, "y26")}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {!rows.length && <div className="dp-empty">No district matches “{query}”.</div>}
        </div>
      </Card>

      <p className="dp-foot">
        Source: District-wise share of exports (District-wise_share_% Export.csv). The
        source does not state the month up to which 2026 is counted.
      </p>
    </main>
  );
}