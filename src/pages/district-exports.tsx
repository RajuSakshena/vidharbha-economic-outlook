import { useEffect, useMemo, useState } from "react";
import { isVidarbhaDistrict } from "../vidarbha";

type Row = Record<string, any>;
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
`;
function useJSON(url: string) {
  const [data, setData] = useState<any>(null);
  const [error, setError] = useState("");
  useEffect(() => {
    const c = new AbortController();
    fetch(url, { signal: c.signal })
      .then((r) => {
        if (!r.ok) throw new Error(`Unable to load dataset (${r.status})`);
        return r.json();
      })
      .then(setData)
      .catch((e) => {
        if (!c.signal.aborted) setError(String(e));
      });
    return () => c.abort();
  }, [url]);
  return { data, error };
}
const fmt = (v: number, d = 0) =>
  Number.isFinite(v)
    ? v.toLocaleString("en-IN", { maximumFractionDigits: d, minimumFractionDigits: d })
    : "—";
const sum = (a: number[]) => a.filter(Number.isFinite).reduce((x, y) => x + y, 0);
function Kpi({ label, value, detail }: { label: string; value: string; detail: string }) {
  return (
    <div className="dp-kpi">
      <span>{label}</span>
      <strong>{value}</strong>
      <small>{detail}</small>
    </div>
  );
}
function Header({
  kicker,
  title,
  description,
  period,
}: {
  kicker: string;
  title: string;
  description: string;
  period: string;
}) {
  return (
    <>
      <a className="dp-back" href="#/">
        ← Back to VIA home
      </a>
      <header className="dp-hero">
        <div>
          <div className="dp-kicker">{kicker}</div>
          <h1>{title}</h1>
          <p>{description}</p>
        </div>
        <div className="dp-period">
          <b>{period}</b>VIDARBHA
          <br />
          11 DISTRICTS
        </div>
      </header>
    </>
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

const METRICS = ["2026 YTD value", "2025 value", "Share change"];

const signed = (v: number) => `${v > 0 ? "+" : ""}${fmt(v, 2)} pts`;

const COLORS = ["#167c70", "#d98e2b", "#3d6fa8", "#b4483c", "#7a5ea8", "#5f8f3e", "#c2679a", "#2f9fb0", "#8a6d3b", "#546e7a", "#a3a32b"];
const AMRAVATI = ["akola", "amravati", "buldhana", "washim", "yavatmal"];

type Item = { rank25: number; rank26: number; name: string; v25: number; v26: number; share25: number; share26: number; vid: boolean };

function Line({ label, value, max, text, color, mark }: { label: string; value: number; max: number; text: string; color: string; mark?: number }) {
  return (
    <div className="dx-bar" title={`${label}: ${text}`}>
      <span>{label}</span>
      <span className="dx-track">
        <i style={{ width: `${(value / max) * 100}%`, background: color }} />
        {mark !== undefined && <em style={{ left: `${(mark / max) * 100}%` }} />}
      </span>
      <b>{text}</b>
    </div>
  );
}

function Charts({ all, statePace }: { all: Item[]; statePace: number }) {
  const [noNagpur, setNoNagpur] = useState(false);
  const [topN, setTopN] = useState(10);
  const vid = all.filter((r) => r.vid).sort((a, b) => b.v26 - a.v26);
  const shown = vid.filter((r) => !noNagpur || r.name !== "Nagpur");
  const total = sum(shown.map((r) => r.v26));
  const maxShare = Math.max(...shown.flatMap((r) => [r.share25, r.share26]));
  const pace = shown.map((r) => ({ ...r, pace: (r.v26 / r.v25) * 100 })).sort((a, b) => b.pace - a.pace);
  const maxPace = Math.max(statePace, ...pace.map((r) => r.pace));
  const state = [...all].sort((a, b) => b.v26 - a.v26);
  const stateTotal = sum(all.map((r) => r.v26));
  const topShare = (sum(state.slice(0, topN).map((r) => r.v26)) / stateTotal) * 100;
  const divisions = ["Amravati Division", "Nagpur Division"].map((name, i) => {
    const group = vid.filter((r) => AMRAVATI.includes(r.name.toLowerCase()) === (i === 0));
    return { name, v25: sum(group.map((r) => r.v25)), v26: sum(group.map((r) => r.v26)) };
  });
  const maxDivision = Math.max(...divisions.flatMap((d) => [d.v25, d.v26]));

  let start = 0;
  const slices = shown.map((r, i) => {
    const from = start;
    start += (r.v26 / total) * 100;
    return `${COLORS[i]} ${from}% ${start}%`;
  });

  return (
    <>
      <label className="dx-check">
        <input type="checkbox" checked={noNagpur} onChange={(e) => setNoNagpur(e.target.checked)} />
        Hide Nagpur in the district charts, to see the smaller districts
      </label>
      <div className="dx-two">
        <section className="dp-card">
          <h2>Who makes up the exports</h2>
          <p>2026 YTD, {noNagpur ? "Vidarbha without Nagpur" : "Vidarbha"}: ${fmt(total, 2)}m</p>
          <div className="dx-donut" role="img" aria-label="District composition of exports" style={{ background: `conic-gradient(${slices.join(",")})` }} />
          <div className="dx-legend">
            {shown.map((r, i) => (
              <span key={r.name}>
                <i style={{ background: COLORS[i] }} />
                {r.name} {fmt((r.v26 / total) * 100, 1)}%
              </span>
            ))}
          </div>
        </section>
        <section className="dp-card">
          <h2>Amravati vs Nagpur division</h2>
          <p>Export value in USD million.</p>
          {divisions.map((d) => (
            <div className="dx-pair" key={d.name}>
              <h3>{d.name}</h3>
              <Line label="2025" value={d.v25} max={maxDivision} text={`$${fmt(d.v25, 2)}m`} color="#9aaba6" />
              <Line label="2026 YTD" value={d.v26} max={maxDivision} text={`$${fmt(d.v26, 2)}m`} color="#167c70" />
            </div>
          ))}
        </section>
        <section className="dp-card">
          <h2>YTD pace against 2025</h2>
          <p>2026 YTD as % of full-year 2025. The dark mark is Maharashtra: {fmt(statePace, 1)}%.</p>
          {pace.map((r) => (
            <Line key={r.name} label={r.name} value={r.pace} max={maxPace} mark={statePace} text={`${fmt(r.pace, 1)}%`} color={r.pace >= statePace ? "#167c70" : "#b4483c"} />
          ))}
        </section>
        <section className="dp-card">
          <h2>State rank: 2025 to 2026</h2>
          <p>Rank among {all.length} districts. A smaller number is better.</p>
          {shown.map((r) => {
            const move = r.rank25 - r.rank26;
            return (
              <div className="dx-move" key={r.name}>
                <span>{r.name}</span>
                <span>{r.rank25} → {r.rank26}</span>
                <b className={move > 0 ? "up" : move < 0 ? "down" : ""}>{move > 0 ? `▲ ${move}` : move < 0 ? `▼ ${-move}` : "No change"}</b>
              </div>
            );
          })}
        </section>
      </div>
      <section className="dp-card">
        <h2>Export value: 2025 and 2026 YTD</h2>
        <p>Grey is 2025, green is 2026 YTD, in USD million. Hover a column for its value.</p>
        <div className="dx-columns">
          {shown.map((r) => {
            const high = Math.max(...shown.flatMap((x) => [x.v25, x.v26]));
            return (
              <div key={r.name} title={`${r.name}: 2025 $${fmt(r.v25, 2)}m, 2026 YTD $${fmt(r.v26, 2)}m`}>
                <b>{fmt(r.v26, 0)}</b>
                <div>
                  <i style={{ height: `${(r.v25 / high) * 100}%` }} />
                  <i style={{ height: `${(r.v26 / high) * 100}%` }} />
                </div>
                <span>{r.name}</span>
              </div>
            );
          })}
        </div>
      </section>
        <section className="dp-card">
          <h2>Share of state exports</h2>
          <p>Grey is 2025, green is 2026 YTD.</p>
          <div className="dx-cols">
          {shown.map((r) => (
            <div className="dx-pair" key={r.name}>
              <Line label={r.name} value={r.share25} max={maxShare} text={`${fmt(r.share25, 2)}%`} color="#9aaba6" />
              <Line label="" value={r.share26} max={maxShare} text={`${fmt(r.share26, 2)}%`} color="#167c70" />
            </div>
          ))}
          </div>
        </section>
      <section className="dp-card">
        <h2>How concentrated is Maharashtra?</h2>
        <label className="dx-pick">
          Top {topN} districts hold {fmt(topShare, 1)}% of 2026 YTD exports
          <input type="range" min={1} max={15} value={topN} onChange={(e) => setTopN(Number(e.target.value))} />
        </label>
        <div className="dx-cols">
        {state.slice(0, topN).map((r) => (
          <Line key={r.name} label={r.name} value={r.v26} max={state[0].v26} text={`$${fmt(r.v26, 2)}m`} color={r.vid ? "#d98e2b" : "#167c70"} />
        ))}
        </div>
      </section>
    </>
  );
}

const REGIONS: Record<string, string[]> = {
  Konkan: ["Mumbai", "Mumbai Suburban", "Thane", "Palghar", "Raigad", "Ratnagiri", "Sindhudurg"],
  Pune: ["Pune", "Satara", "Sangli", "Solapur", "Kolhapur"],
  Nashik: ["Nashik", "Dhule", "Nandurbar", "Jalgaon", "Ahmednagar"],
  "Aurangabad (Marathwada)": ["Aurangabad", "Jalna", "Parbhani", "Hingoli", "Nanded", "Latur", "Osmanabad", "Beed"],
  Amravati: ["Amravati", "Akola", "Buldhana", "Washim", "Yavatmal"],
  Nagpur: ["Nagpur", "Wardha", "Bhandara", "Gondia", "Chandrapur", "Gadchiroli"],
};

const median = (values: number[]) => {
  const a = [...values].sort((x, y) => x - y);
  return (a[Math.floor((a.length - 1) / 2)] + a[Math.ceil((a.length - 1) / 2)]) / 2;
};

function VsState({ all, total26 }: { all: Item[]; total26: number }) {
  const vid = all.filter((r) => r.vid);
  const rest = all.filter((r) => !r.vid);
  const stats = (group: Item[]) => {
    const v25 = sum(group.map((r) => r.v25));
    const v26 = sum(group.map((r) => r.v26));
    return {
      count: group.length, v25, v26,
      share: (v26 / total26) * 100,
      average: v26 / group.length,
      median: median(group.map((r) => r.v26)),
      pace: (v26 / v25) * 100,
      top: (Math.max(...group.map((r) => r.v26)) / v26) * 100,
    };
  };
  if (!vid.length || !rest.length) return null;
  const a = stats(vid);
  const b = stats(rest);
  const rank = 1 + rest.filter((r) => r.v26 > a.v26).length;
  const stateMedian = median(all.map((r) => r.v26));
  const rows: [string, (s: typeof a) => string][] = [
    ["Districts", (s) => fmt(s.count)],
    ["Exports 2025 · USD m", (s) => fmt(s.v25, 2)],
    ["Exports 2026 YTD · USD m", (s) => fmt(s.v26, 2)],
    ["Share of state, 2026 YTD", (s) => `${fmt(s.share, 2)}%`],
    ["Average per district · USD m", (s) => fmt(s.average, 2)],
    ["Median district · USD m", (s) => fmt(s.median, 2)],
    ["YTD as % of 2025", (s) => `${fmt(s.pace, 1)}%`],
    ["Largest district's part of the group", (s) => `${fmt(s.top, 1)}%`],
  ];
  const regions = Object.entries(REGIONS)
    .map(([name, names]) => {
      const group = all.filter((r) => names.includes(r.name));
      const v26 = sum(group.map((r) => r.v26));
      return { name, v26, average: v26 / group.length, vid: name === "Amravati" || name === "Nagpur" };
    })
    .sort((x, y) => y.v26 - x.v26);

  return (
    <>
      <section className="dp-card">
        <h2>Vidarbha vs the rest of Maharashtra</h2>
        <div className="dx-split" role="img" aria-label={`Vidarbha holds ${fmt(a.share, 2)}% of state exports`}>
          <i style={{ width: `${a.share}%` }} />
        </div>
        <p><strong>Vidarbha {fmt(a.share, 2)}%</strong> of 2026 YTD state exports, from {a.count} of {all.length} districts.</p>
        <div className="dp-table-wrap">
          <table>
            <thead>
              <tr><th>Measure</th><th>Vidarbha</th><th>Rest of Maharashtra</th></tr>
            </thead>
            <tbody>
              {rows.map(([label, get]) => (
                <tr key={label}><td>{label}</td><td>{get(a)}</td><td>{get(b)}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="dx-stats dx-gap">
          <Kpi label="If Vidarbha were one district" value={`Rank ${rank}`} detail={`Against the other ${rest.length} districts, 2026 YTD`} />
          <Kpi label="Above the state median" value={`${vid.filter((r) => r.v26 > stateMedian).length} of ${a.count}`} detail={`Vidarbha districts above $${fmt(stateMedian, 2)}m`} />
        </div>
      </section>
      <div className="dx-two">
        <section className="dp-card">
          <h2>Six divisions: total exports</h2>
          <p>2026 YTD. Orange divisions are in Vidarbha.</p>
          {regions.map((r) => (
            <Line key={r.name} label={r.name} value={r.v26} max={regions[0].v26} text={`$${fmt(r.v26, 2)}m`} color={r.vid ? "#d98e2b" : "#167c70"} />
          ))}
        </section>
        <section className="dp-card">
          <h2>Six divisions: average per district</h2>
          <p>Adjusts for the number of districts in each division.</p>
          {[...regions].sort((x, y) => y.average - x.average).map((r, _, list) => (
            <Line key={r.name} label={r.name} value={r.average} max={list[0].average} text={`$${fmt(r.average, 2)}m`} color={r.vid ? "#d98e2b" : "#167c70"} />
          ))}
        </section>
      </div>
    </>
  );
}

export default function DistrictExports() {
  const { data, error } = useJSON("/data/via/district_exports_2025_2026_ytd.json");
  const [scope, setScope] = useState("Vidarbha");
  const [metric, setMetric] = useState(METRICS[0]);
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState("Nagpur");
  const [sort, setSort] = useState({ col: 3, dir: -1 });

  const records: Row[] = data?.records ?? [];
  const named = records.filter((r) => r.district_name !== "Unspecified");
  const total25 = data?.summary?.export_2025_total_usd_million ?? NaN;
  const total26 = data?.summary?.export_2026_ytd_total_usd_million ?? NaN;
  const rankBy = (r: Row, key: string) => 1 + named.filter((o) => o[key] > r[key]).length;
  const all = named.map((r) => {
    const share25 = (r.export_2025_usd_million / total25) * 100;
    return {
      name: r.district_name as string,
      v25: r.export_2025_usd_million as number,
      v26: r.export_2026_ytd_usd_million as number,
      share25,
      share26: r.share_2026_percent as number,
      shift: Math.round((r.share_2026_percent - share25) * 100) / 100 || 0,
      rank25: rankBy(r, "export_2025_usd_million"),
      rank26: rankBy(r, "export_2026_ytd_usd_million"),
      vid: isVidarbhaDistrict(r.district_name),
    };
  });
  const vid = all.filter((r) => r.vid);
  const scoped = (scope === "Vidarbha" ? vid : all).filter((r) =>
    r.name.toLowerCase().includes(query.toLowerCase()),
  );
  const value = (r: (typeof all)[number]) =>
    metric === METRICS[0] ? r.v26 : metric === METRICS[1] ? r.v25 : r.shift;
  const show = (v: number) => (metric === METRICS[2] ? signed(v) : `$${fmt(v, 2)}m`);
  const ranked = [...scoped].sort((a, b) => value(b) - value(a));
  const max = Math.max(0.0001, ...ranked.map((r) => Math.abs(value(r))));
  const vid25 = sum(vid.map((r) => r.v25));
  const vid26 = sum(vid.map((r) => r.v26));
  const top = [...vid].sort((a, b) => b.v26 - a.v26)[0];
  const byShift = [...vid].sort((a, b) => b.shift - a.shift);
  const focus = all.find((r) => r.name === selected);

  const headers = ["District", "State rank 2025", "State rank 2026", "2026 YTD · USD m", "2025 · USD m", "Share 2025 %", "Share 2026 %", "Share change"];
  const cells = scoped.map((r) => [r.name, r.rank25, r.rank26, r.v26, r.v25, r.share25, r.share26, r.shift]);
  const sorted = [...cells].sort((a, b) =>
    sort.col === 0
      ? sort.dir * String(a[0]).localeCompare(String(b[0]))
      : sort.dir * (Number(a[sort.col]) - Number(b[sort.col])),
  );

  const downloadCSV = () => {
    const csv = [headers, ...sorted.map((r) => r.map((v, i) => (i > 4 ? Number(v).toFixed(2) : v)))]
      .map((r) => r.join(","))
      .join("\n");
    const link = document.createElement("a");
    link.href = URL.createObjectURL(new Blob(["\ufeff" + csv], { type: "text/csv;charset=utf-8" }));
    link.download = "district-exports.csv";
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 1000);
  };

  return (
    <main className="dp">
      <style>{CSS + EXTRA}</style>
      <Header
        kicker="TRADE · DISTRICT EXPORT PERFORMANCE"
        title="District Exports"
        description="Vidarbha's exports in 2025 and 2026 year-to-date, set against all of Maharashtra. Values are in USD million. 2026 YTD is a partial year."
        period="2025–26"
      />
      {error && <p className="dp-empty">Unable to load export data: {error}</p>}
      {!error && !data && <p className="dp-empty">Loading export data…</p>}
      {data && (
        <>
          <div className="dp-kpis">
            <Kpi label="Vidarbha exports · 2026 YTD" value={`$${fmt(vid26, 2)}m`} detail={`2025 full year: $${fmt(vid25, 2)}m`} />
            <Kpi label="Vidarbha share of Maharashtra" value={`${fmt((vid26 / total26) * 100, 2)}%`} detail={`2025: ${fmt((vid25 / total25) * 100, 2)}%`} />
            <Kpi label="Top Vidarbha exporter" value={top?.name ?? "—"} detail={top ? `${fmt((top.v26 / vid26) * 100, 1)}% of Vidarbha's YTD exports` : ""} />
            <Kpi label="Districts gaining share" value={`${vid.filter((r) => r.shift > 0).length} of ${vid.length}`} detail="Vidarbha, share of state exports" />
          </div>

          <VsState all={all} total26={total26} />

          <div className="dp-grid">
            <aside className="dp-callout">
              <h2>What changed</h2>
              {byShift.length > 0 && (
                <>
                  <p>Biggest share gain: <strong>{byShift[0].name}</strong>, {signed(byShift[0].shift)}.</p>
                  <p>Biggest share loss: <strong>{byShift[byShift.length - 1].name}</strong>, {signed(byShift[byShift.length - 1].shift)}.</p>
                </>
              )}
              <p>Shares compare each period with its own state total, so they are more comparable than raw values. 2026 is still partial.</p>
              <h3>Share change, Vidarbha districts</h3>
              {byShift.map((r) => (
                <Line key={r.name} label={r.name} value={Math.abs(r.shift)} max={Math.max(0.01, ...byShift.map((x) => Math.abs(x.shift)))} text={signed(r.shift)} color={r.shift < 0 ? "#e0766a" : "#e9b266"} />
              ))}
            </aside>
            {focus && (
              <section className="dp-card">
                <label className="dx-pick">
                  District profile
                  <select value={selected} onChange={(e) => setSelected(e.target.value)}>
                    {all.map((r) => <option key={r.name}>{r.name}</option>)}
                  </select>
                </label>
                <div className="dx-stats">
                  <Kpi label="2026 YTD" value={`$${fmt(focus.v26, 2)}m`} detail={`State rank ${focus.rank26}`} />
                  <Kpi label="2025" value={`$${fmt(focus.v25, 2)}m`} detail={`State rank ${focus.rank25}`} />
                  <Kpi label="Share of state" value={`${fmt(focus.share26, 2)}%`} detail={`${signed(focus.shift)} vs 2025`} />
                  <Kpi label="YTD vs full 2025" value={`${fmt((focus.v26 / focus.v25) * 100, 1)}%`} detail="Partial year against full year" />
                </div>
                <h3>{focus.name}: export value</h3>
                <Line label="2025" value={focus.v25} max={Math.max(focus.v25, focus.v26)} text={`$${fmt(focus.v25, 2)}m`} color="#9aaba6" />
                <Line label="2026 YTD" value={focus.v26} max={Math.max(focus.v25, focus.v26)} text={`$${fmt(focus.v26, 2)}m`} color="#167c70" />
                <h3>Compared with the average district</h3>
                <Line label={focus.name} value={focus.v26} max={Math.max(focus.v26, sum(all.map((r) => r.v26)) / all.length)} text={`$${fmt(focus.v26, 2)}m`} color="#d98e2b" />
                <Line label="State average" value={sum(all.map((r) => r.v26)) / all.length} max={Math.max(focus.v26, sum(all.map((r) => r.v26)) / all.length)} text={`$${fmt(sum(all.map((r) => r.v26)) / all.length, 2)}m`} color="#167c70" />
              </section>
            )}
          </div>

          <div className="dp-controls">
            <Select label="Show" value={scope} onChange={setScope} options={["Vidarbha", "All Maharashtra"]} />
            <Select label="Rank by" value={metric} onChange={setMetric} options={METRICS} />
            <label>
              Find district
              <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search district" />
            </label>
            <button className="dp-reset" onClick={() => { setScope("Vidarbha"); setMetric(METRICS[0]); setQuery(""); }}>
              Reset filters
            </button>
          </div>

          <section className="dp-card">
            <h2>{metric} by district</h2>
            <p>Select a district to open its profile. Vidarbha districts are orange in the state view.</p>
            {ranked.length === 0 && <p className="dp-empty">No district matches your search.</p>}
            <div className="dx-cols">
            {ranked.map((r, i) => (
              <button key={r.name} className={`dx-bar${r.name === selected ? " on" : ""}`} onClick={() => setSelected(r.name)}>
                <span>{i + 1}. {r.name}</span>
                <span className="dx-track">
                  <i
                    className={value(r) < 0 ? "down" : scope !== "Vidarbha" && r.vid ? "vid" : ""}
                    style={{ width: `${(Math.abs(value(r)) / max) * 100}%` }}
                  />
                </span>
                <b>{show(value(r))}</b>
              </button>
            ))}
            </div>
            {metric === METRICS[2] && <p>Red bars are a loss of share.</p>}
          </section>

          <Charts all={all} statePace={(total26 / total25) * 100} />

          <section className="dp-card">
            <div className="dp-card-head">
              <h2>District export table</h2>
              <button className="dp-reset" onClick={downloadCSV} disabled={!sorted.length}>Download CSV</button>
            </div>
            <div className="dp-table-wrap">
              <table>
                <thead>
                  <tr>
                    {headers.map((h, i) => (
                      <th key={h}>
                        <button className="dx-sort" onClick={() => setSort({ col: i, dir: sort.col === i ? -sort.dir : -1 })}>
                          {h} {sort.col === i ? (sort.dir > 0 ? "↑" : "↓") : ""}
                        </button>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {sorted.map((r) => (
                    <tr key={r[0]}>
                      {r.map((v, i) => (
                        <td key={i}>{i === 7 ? signed(Number(v)) : i > 2 ? fmt(Number(v), 2) : v}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="dp-note">
              Source file: {data.metadata.source_file}. State totals include the Unspecified record; it is not ranked.
              2025 share, share change and ranks are calculated on this page. 2026 share is as supplied.
            </p>
          </section>
        </>
      )}
    </main>
  );
}

const EXTRA = `
.dx-cols{columns:2 440px;column-gap:28px}
.dx-cols>*{break-inside:avoid}
.dx-move{display:grid;grid-template-columns:1fr auto 100px;gap:12px;padding:5px 4px;border-bottom:1px solid #e4ebe6;font-weight:700;font-size:14px}
.dx-move b{text-align:right}
.dx-move .up{color:#167c70}
.dx-move .down{color:#b4483c}
.dx-columns{display:flex;gap:8px;overflow-x:auto}
.dx-columns>div{flex:1;min-width:64px;display:grid;justify-items:center;gap:6px;font-size:13px;font-weight:700}
.dx-columns>div>div{height:180px;display:flex;align-items:flex-end;gap:3px}
.dx-columns i{width:18px;min-height:2px;border-radius:4px 4px 0 0;background:#9aaba6}
.dx-columns i+i{background:#167c70}
.dx-split{height:22px;background:#167c70;border-radius:99px;overflow:hidden;margin:10px 0}
.dx-split i{display:block;height:100%;background:#d98e2b}
.dx-gap{margin-top:14px}
.dx-two{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,500px),1fr));gap:14px;margin-bottom:14px}
.dx-two .dp-card{margin:0;min-width:0}
.dx-track{position:relative}
.dx-track em{position:absolute;top:0;bottom:0;width:3px;background:#172c2b}
.dx-pair{margin-bottom:8px}
.dx-pair .dx-bar{padding:2px 4px}
.dx-check{display:flex;gap:8px;align-items:center;font-weight:700;margin:0 0 10px}
.dx-donut{width:220px;height:220px;border-radius:50%;margin:16px auto;-webkit-mask:radial-gradient(circle,transparent 58px,#000 59px);mask:radial-gradient(circle,transparent 58px,#000 59px)}
.dx-legend{display:flex;flex-wrap:wrap;gap:8px 16px;font-weight:700;font-size:14px}
.dx-legend i{display:inline-block;width:11px;height:11px;border-radius:3px;margin-right:6px}
.dp-card{margin-bottom:14px}
.dx-pick{display:grid;gap:4px;max-width:260px;font-weight:700;margin-bottom:12px}
.dx-pick select{padding:8px;border-radius:8px;border:1px solid #dfe6e1}
.dx-stats{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
.dx-stats .dp-kpi strong{font-size:22px;white-space:normal;overflow:visible;overflow-wrap:anywhere}
.dx-bar{display:grid;grid-template-columns:minmax(90px,140px) 1fr minmax(96px,auto);gap:10px;align-items:center;width:100%;border:0;background:none;padding:6px 4px;text-align:left;color:inherit;font-size:14px;font-weight:700;border-radius:8px}
.dx-bar:hover,.dx-bar.on{background:#eaf1ec}
.dx-bar b{text-align:right}
.dx-track{height:10px;background:#e4ebe6;border-radius:99px;overflow:hidden}
.dx-track i{display:block;height:100%;background:#167c70}
.dx-track i.vid{background:#d98e2b}
.dx-track i.down{background:#b4483c}
.dx-sort{background:none;border:0;padding:0;font:inherit;color:inherit;font-weight:700;white-space:nowrap}
`;