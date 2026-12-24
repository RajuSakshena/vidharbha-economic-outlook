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
.dp section.dp-card{margin:0}
.dp .full{margin-bottom:14px}
.dp svg{width:100%;height:auto;display:block}
.dp svg text{font-size:13px;fill:light-dark(#626a75,#b8c4d8)}
.dp .key{display:flex;gap:12px;flex-wrap:wrap;font-size:13px;margin-top:8px}
.dp .key i{display:inline-block;width:10px;height:10px;border-radius:3px;margin-right:5px}
.dp .row{display:grid;grid-template-columns:100px 1fr 100px;gap:8px;align-items:center;font-size:14px;margin:11px 0}
.dp .row i{display:block;height:13px;border-radius:9px;background:light-dark(#2d4365,#6199ef)}
.dp .row span:last-child{text-align:right}
.dp .heat td{text-align:center}
@media(max-width:850px){.dp .two{grid-template-columns:1fr}}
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

type T = { vol: number; val: number; n: number };
type Month = {
  name: string;
  state: T;
  vid?: T;
  rest?: T;
  districts: (T & { name: string })[];
};
type Metric = "vol" | "val" | "ticket";
const METRICS: Record<Metric, string> = {
  vol: "Volume (million)",
  val: "Value (₹ crore)",
  ticket: "Average payment (₹)",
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
// ₹ crore / million transactions × 10 = rupees per transaction
const get = (t: T, m: Metric) => (m === "ticket" ? (t.val / t.vol) * 10 : t[m]);
const show = (v: number, m: Metric) => fmt(v, m === "vol" ? 1 : 0);
const change = (a: number, b: number) =>
  `${a >= b ? "+" : ""}${fmt((a / b - 1) * 100, 1)}%`;
const total = (rows: any[]): T => ({
  vol: rows.reduce((a, r) => a + (r.volume_mn ?? 0), 0),
  val: rows.reduce((a, r) => a + (r.value_inr_crore ?? 0), 0),
  n: rows.length,
});

function parse(json: any): Month[] {
  return Object.entries<any>(json.monthly_data).map(([name, block]) => {
    const mh = block.records.filter(
      (r: any) => r.state_or_union_territory.toUpperCase() === "MAHARASHTRA",
    );
    if (block.geography_level !== "district")
      return { name, state: total(mh), districts: [] };
    const inVid = (r: any) => isVidarbhaDistrict(r.district);
    return {
      name,
      state: total(mh),
      vid: total(mh.filter(inVid)),
      rest: total(mh.filter((r: any) => !inVid(r))),
      districts: mh.filter(inVid).map((r: any) => ({
        name: r.district[0] + r.district.slice(1).toLowerCase(),
        ...total([r]),
      })),
    };
  });
}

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

function Line({
  labels,
  series,
}: {
  labels: string[];
  series: { name: string; data: number[] }[];
}) {
  const all = series.flatMap((s) => s.data);
  const pad = (Math.max(...all) - Math.min(...all)) * 0.12 || 1;
  const lo = Math.min(...all) - pad;
  const hi = Math.max(...all) + pad;
  const x = (i: number) => 64 + (i * 512) / (labels.length - 1);
  const y = (v: number) => 230 - ((v - lo) / (hi - lo)) * 215;
  const d = hi - lo < 20 ? 1 : 0;
  return (
    <>
      <svg
        viewBox="0 0 600 260"
        role="img"
        aria-label={series.map((s) => s.name).join(", ")}
      >
        {[0, 1, 2, 3].map((k) => {
          const v = lo + ((hi - lo) * k) / 3;
          return (
            <g key={k}>
              <line x1={64} x2={576} y1={y(v)} y2={y(v)} stroke="light-dark(#e6ede7,#2a3449)" />
              <text x={56} y={y(v) + 4} textAnchor="end">
                {fmt(v, d)}
              </text>
            </g>
          );
        })}
        {labels.map((l, i) => (
          <text key={l} x={x(i)} y={252} textAnchor="middle">
            {l.slice(0, 3)}
          </text>
        ))}
        {series.map((s, k) => (
          <g key={s.name} fill={COLORS[k]}>
            <polyline
              fill="none"
              stroke={COLORS[k]}
              strokeWidth={3}
              points={s.data.map((v, i) => `${x(i)},${y(v)}`).join(" ")}
            />
            {s.data.map((v, i) => (
              <circle key={i} cx={x(i)} cy={y(v)} r={5}>
                <title>{`${s.name}, ${labels[i]}: ${fmt(v, 1)}`}</title>
              </circle>
            ))}
          </g>
        ))}
      </svg>
      <div className="key">
        {series.map((s, k) => (
          <span key={s.name}>
            <i style={{ background: COLORS[k] }} />
            {s.name}
          </span>
        ))}
      </div>
    </>
  );
}

export default function UPIStatistics() {
  const [data, setData] = useState<Month[]>([]);
  const [error, setError] = useState("");
  const [month, setMonth] = useState("October");
  const [metric, setMetric] = useState<Metric>("val");
  const [a, setA] = useState("Nagpur");
  const [b, setB] = useState("Amravati");

  useEffect(() => {
    const c = new AbortController();
    fetch("/data/via/upi_2026_jan_oct_master.json", { signal: c.signal })
      .then((r) => {
        if (!r.ok) throw new Error(`Unable to load dataset (${r.status})`);
        return r.json();
      })
      .then((j) => setData(parse(j)))
      .catch((e) => {
        if (!c.signal.aborted) setError(String(e));
      });
    return () => c.abort();
  }, []);

  if (!data.length)
    return (
      <main className="dp">
        <style>{CSS}</style>
        <div className="dp-empty">{error || "Loading UPI data…"}</div>
      </main>
    );

  const months = data.filter((m) => m.vid);
  const labels = months.map((m) => m.name);
  const at = Math.max(0, labels.indexOf(month));
  const cur = months[at];
  const prev = months[at - 1];
  const vid = cur.vid!;
  const rest = cur.rest!;
  const ranked = [...cur.districts].sort((p, q) => get(q, metric) - get(p, metric));
  const names = cur.districts.map((d) => d.name).sort();
  const max = get(ranked[0], metric);
  const series = (name: string) =>
    months.map((m) => get(m.districts.find((d) => d.name === name)!, metric));
  const share = (t: T, s: T, k: "vol" | "val") => (t[k] / s[k]) * 100;
  const heatMax = Math.max(
    ...months.flatMap((m) => m.districts.map((d) => get(d, metric))),
  );
  const nagpur = cur.districts.find((d) => d.name === "Nagpur")!;

  // Donut uses volume or value; an average cannot be split into shares.
  const part = metric === "vol" ? "vol" : "val";
  let start = 0;
  const slices = [...cur.districts]
    .sort((p, q) => q[part] - p[part])
    .map((d, i) => {
      const size = share(d, vid, part);
      const slice = { name: d.name, size, from: start, color: COLORS[i] };
      start += size;
      return slice;
    });

  const download = () => {
    const csv = ["Month,District,Volume (mn),Value (INR crore),Average payment (INR)"]
      .concat(
        months.flatMap((m) =>
          m.districts.map((d) =>
            [m.name, d.name, d.vol, d.val, get(d, "ticket").toFixed(0)].join(","),
          ),
        ),
      )
      .join("\n");
    const link = document.createElement("a");
    link.href = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
    link.download = "vidarbha-upi-2026.csv";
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
          <h1>UPI Statistics</h1>
          <p>Digital payments in Vidarbha’s 11 districts, compared with Maharashtra.</p>
        </div>
        <div className="dp-period">
          <b>2026</b>January to October
        </div>
      </header>

      <div className="dp-controls">
        <label>
          Month
          <select value={month} onChange={(e) => setMonth(e.target.value)}>
            {labels.map((m) => (
              <option key={m}>{m}</option>
            ))}
          </select>
        </label>
        <label>
          Measure
          <select value={metric} onChange={(e) => setMetric(e.target.value as Metric)}>
            {Object.entries(METRICS).map(([k, v]) => (
              <option key={k} value={k}>
                {v}
              </option>
            ))}
          </select>
        </label>
        <button className="dp-reset" onClick={download}>
          Download CSV
        </button>
      </div>

      <div className="dp-kpis">
        {(Object.keys(METRICS) as Metric[]).map((m) => (
          <Kpi
            key={m}
            label={`Vidarbha ${METRICS[m].toLowerCase()}`}
            value={show(get(vid, m), m)}
            detail={
              prev
                ? `${change(get(vid, m), get(prev.vid!, m))} from ${prev.name}`
                : "First district month"
            }
          />
        ))}
        <Kpi
          label="Nagpur’s share of Vidarbha value"
          value={`${fmt(share(nagpur, vid, "val"), 1)}%`}
          detail={`${fmt(share(nagpur, vid, "vol"), 1)}% of volume`}
        />
      </div>

      <div className="full">
        <Card
          title="Vidarbha vs Maharashtra"
          note={`${cur.name} 2026. Growth compares ${cur.name} with March.`}
        >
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
                {(Object.keys(METRICS) as Metric[]).flatMap((m) => [
                  <tr key={m}>
                    <td>{METRICS[m]}</td>
                    {[vid, rest, cur.state].map((t, i) => (
                      <td key={i}>{show(get(t, m), m)}</td>
                    ))}
                  </tr>,
                  <tr key={`${m}g`}>
                    <td>{METRICS[m]} growth</td>
                    {(["vid", "rest", "state"] as const).map((k) => (
                      <td key={k}>{change(get(cur[k]!, m), get(months[0][k]!, m))}</td>
                    ))}
                  </tr>,
                ])}
                {(["vol", "val"] as const).map((k) => (
                  <tr key={k}>
                    <td>{k === "vol" ? "Volume" : "Value"} per district</td>
                    {[vid, rest, cur.state].map((t, i) => (
                      <td key={i}>{show(t[k] / t.n, k)}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>

      <div className="two">
        <Card
          title="Growth race"
          note={`${METRICS[metric]}, indexed so that March = 100.`}
        >
          <Line
            labels={labels}
            series={(["vid", "rest"] as const).map((k) => ({
              name: k === "vid" ? "Vidarbha" : "Rest of Maharashtra",
              data: months.map(
                (m) => (get(m[k]!, metric) / get(months[0][k]!, metric)) * 100,
              ),
            }))}
          />
        </Card>
        <Card
          title="Vidarbha’s share of the state"
          note="Per cent of Maharashtra, March to October."
        >
          <Line
            labels={labels}
            series={(["vol", "val"] as const).map((k) => ({
              name: k === "vol" ? "Volume share" : "Value share",
              data: months.map((m) => share(m.vid!, m.state, k)),
            }))}
          />
        </Card>
        <Card
          title="Maharashtra since January"
          note={`${METRICS[metric]}. State total for all ten months.`}
        >
          <Line
            labels={data.map((m) => m.name)}
            series={[
              { name: "Maharashtra", data: data.map((m) => get(m.state, metric)) },
            ]}
          />
        </Card>
        <Card title="Average payment size" note="Rupees per UPI transaction.">
          <Line
            labels={labels}
            series={(["vid", "rest"] as const).map((k) => ({
              name: k === "vid" ? "Vidarbha" : "Rest of Maharashtra",
              data: months.map((m) => get(m[k]!, "ticket")),
            }))}
          />
        </Card>
        <Card title="District ranking" note={`${METRICS[metric]}, ${cur.name}.`}>
          {ranked.map((d) => (
            <div className="row" key={d.name}>
              <span>{d.name}</span>
              <span>
                <i style={{ width: `${(get(d, metric) / max) * 100}%` }} />
              </span>
              <span>{show(get(d, metric), metric)}</span>
            </div>
          ))}
        </Card>
        <Card
          title="District share"
          note={`Share of Vidarbha ${part === "vol" ? "volume" : "value"}, ${cur.name}.`}
        >
          <svg
            viewBox="0 0 42 42"
            style={{ maxWidth: 300, margin: "0 auto" }}
            role="img"
            aria-label="District share donut"
          >
            {slices.map((s) => (
              <circle
                key={s.name}
                cx={21}
                cy={21}
                r={15.915}
                fill="none"
                stroke={s.color}
                strokeWidth={8}
                strokeDasharray={`${s.size} ${100 - s.size}`}
                strokeDashoffset={25 - s.from}
              >
                <title>{`${s.name}: ${fmt(s.size, 1)}%`}</title>
              </circle>
            ))}
          </svg>
          <div className="key">
            {slices.map((s) => (
              <span key={s.name}>
                <i style={{ background: s.color }} />
                {s.name} {fmt(s.size, 1)}%
              </span>
            ))}
          </div>
        </Card>
      </div>

      <div className="full">
        <Card
          title="Compare two districts"
          note={`${METRICS[metric]}, March to October.`}
        >
          <div className="dp-controls">
            <Select label="First" value={a} onChange={setA} options={names} />
            <Select label="Second" value={b} onChange={setB} options={names} />
          </div>
          <div style={{ maxWidth: 850, margin: "0 auto" }}>
            <Line
              labels={labels}
              series={[
                { name: a, data: series(a) },
                { name: b === a ? `${b} ` : b, data: series(b) },
              ]}
            />
          </div>
        </Card>
      </div>

      <Card
        title="District heatmap"
        note={`${METRICS[metric]}. Darker cells are higher.`}
      >
        <div className="dp-table-wrap">
          <table className="heat">
            <thead>
              <tr>
                <th>District</th>
                {labels.map((l) => (
                  <th key={l}>{l.slice(0, 3)}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {ranked.map((r) => (
                <tr key={r.name}>
                  <td>{r.name}</td>
                  {series(r.name).map((v, i) => {
                    // Square root keeps smaller districts visible next to Nagpur.
                    const shade = Math.sqrt(v / heatMax);
                    return (
                      <td
                        key={i}
                        style={{
                          background: `rgba(22,124,112,${shade})`,
                          color: shade > 0.55 ? "light-dark(#fff,#171d29)" : "light-dark(#16181c,#eef2f8)",
                        }}
                      >
                        {show(v, metric)}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <p className="dp-foot">
        Source: state-wise UPI product statistics workbooks, 2026. January and February
        have state totals only, so district and Vidarbha figures start in March.
      </p>
    </main>
  );
}