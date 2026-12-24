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
  align-items: start;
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
.dp-seg{display:flex;gap:4px;flex-wrap:wrap}
.dp-seg button{border:1px solid light-dark(#d5e1d9,#2a3449);background:light-dark(#f4f8f5,#171d29);color:light-dark(#16181c,#eef2f8);border-radius:8px;padding:8px 12px;font-size:14px;font-weight:750}
.dp-seg button[aria-pressed="true"]{background:light-dark(#16181c,#5b8def);border-color:light-dark(#16181c,#4a5874);color:light-dark(#fff,#08101f)}
.dp section.dp-card{margin-bottom:14px}
.dp-row{display:grid;grid-template-columns:150px minmax(40px,1fr) 90px;gap:9px;align-items:center;font-size:14px;margin-bottom:8px}
.dp-row i{display:block;height:12px;border-radius:99px;background:#b9c9bf}
.dp-row i.v{background:light-dark(#2d4365,#6199ef)}
.dp-row span:last-child{text-align:right}
.dp-scroll{max-height:460px;overflow:auto}
.dp-svg{width:100%;height:auto;display:block}
.dp-svg text{font-size:12px;fill:light-dark(#626a75,#b8c4d8)}
.dp th button{background:none;border:0;padding:0;color:inherit;font-weight:800;text-transform:inherit}
.dp tr.v td{background:light-dark(#eef7f2,#202839)}
@media(max-width:560px){.dp-row{grid-template-columns:96px minmax(30px,1fr) 70px}}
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

type District = { name: string; f: number; w: number; avg: number; vid: boolean };
type Metric = "f" | "w" | "avg";
const METRICS: Record<Metric, string> = {
  f: "Factories",
  w: "Workers",
  avg: "Workers per factory",
};
const URL_ =
  "/data/via/factory_statistics_2012_maharashtra_district_factories_workers.json";

const fmt = (v: number, d = 0) =>
  v.toLocaleString("en-IN", { maximumFractionDigits: d, minimumFractionDigits: d });
const show = (v: number, m: Metric) => fmt(v, m === "avg" ? 1 : 0);
const pct = (a: number, b: number) => (b ? (a / b) * 100 : 0);

function totals(list: District[]) {
  const f = list.reduce((a, d) => a + d.f, 0);
  const w = list.reduce((a, d) => a + d.w, 0);
  return { f, w, avg: f ? w / f : 0, n: list.length };
}

function Seg<T extends string>({
  value,
  options,
  onChange,
}: {
  value: T;
  options: [T, string][];
  onChange: (v: T) => void;
}) {
  return (
    <div className="dp-seg">
      {options.map(([k, label]) => (
        <button key={k} aria-pressed={value === k} onClick={() => onChange(k)}>
          {label}
        </button>
      ))}
    </div>
  );
}

function Bar({
  name,
  value,
  max,
  text,
  vid,
}: {
  name: string;
  value: number;
  max: number;
  text: string;
  vid?: boolean;
}) {
  return (
    <div className="dp-row">
      <span>{name}</span>
      <span>
        <i className={vid ? "v" : ""} style={{ width: `${pct(value, max)}%` }} />
      </span>
      <span>{text}</span>
    </div>
  );
}

function Head({ title, note }: { title: string; note: string }) {
  return (
    <div className="dp-card-head">
      <div>
        <h2>{title}</h2>
        <p>{note}</p>
      </div>
    </div>
  );
}

function Scatter({ list }: { list: District[] }) {
  const [hover, setHover] = useState<District | null>(null);
  // Log scale keeps small districts readable next to Pune and Thane.
  const scale = (v: number, lo: number, hi: number, a: number, b: number) =>
    a + ((Math.log10(v) - Math.log10(lo)) / (Math.log10(hi) - Math.log10(lo))) * (b - a);
  const x = (v: number) => scale(v, 40, 10000, 60, 680);
  const y = (v: number) => scale(v, 1500, 700000, 320, 20);
  return (
    <>
      <svg
        className="dp-svg"
        viewBox="0 0 700 360"
        role="img"
        aria-label="Factories against workers for each district, log scale"
      >
        {[100, 1000, 10000].map((t) => (
          <g key={t}>
            <line x1={x(t)} x2={x(t)} y1={20} y2={320} stroke="light-dark(#e6ede7,#2a3449)" />
            <text x={x(t)} y={338} textAnchor="middle">
              {fmt(t)}
            </text>
          </g>
        ))}
        {[10000, 100000].map((t) => (
          <g key={t}>
            <line x1={60} x2={680} y1={y(t)} y2={y(t)} stroke="light-dark(#e6ede7,#2a3449)" />
            <text x={54} y={y(t) + 4} textAnchor="end">
              {fmt(t)}
            </text>
          </g>
        ))}
        <text x={370} y={356} textAnchor="middle">
          Factories (log scale)
        </text>
        <text x={4} y={12}>
          Workers (log scale)
        </text>
        {list.map((d) => (
          <circle
            key={d.name}
            cx={x(d.f)}
            cy={y(d.w)}
            r={hover?.name === d.name ? 9 : 6}
            fill={d.vid ? "light-dark(#2d4365,#6199ef)" : "light-dark(#c59a5b,#efb661)"}
            fillOpacity={0.8}
            tabIndex={0}
            onMouseEnter={() => setHover(d)}
            onFocus={() => setHover(d)}
            onClick={() => setHover(d)}
          >
            <title>{`${d.name}: ${fmt(d.f)} factories, ${fmt(d.w)} workers`}</title>
          </circle>
        ))}
      </svg>
      <p className="dp-note" aria-live="polite">
        {hover
          ? `${hover.name}: ${fmt(hover.f)} factories, ${fmt(hover.w)} workers, ${fmt(hover.avg, 1)} per factory.`
          : "Green is Vidarbha, gold is the rest of Maharashtra. Hover or tap a dot."}
      </p>
    </>
  );
}

export default function FactoryStatistics() {
  const [all, setAll] = useState<District[]>([]);
  const [error, setError] = useState("");
  const [metric, setMetric] = useState<Metric>("f");
  const [scope, setScope] = useState<"vid" | "all">("vid");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<{ key: Metric | "name"; dir: 1 | -1 }>({
    key: "w",
    dir: -1,
  });
  const [a, setA] = useState("Nagpur");
  const [b, setB] = useState("Pune");

  useEffect(() => {
    const c = new AbortController();
    fetch(URL_, { signal: c.signal })
      .then((r) => {
        if (!r.ok) throw new Error(`Unable to load dataset (${r.status})`);
        return r.json();
      })
      .then((json) =>
        setAll(
          json.districts.map((r: any) => ({
            name: r.district_name,
            f: r.no_of_factories,
            w: r.no_of_workers,
            avg: r.no_of_workers / r.no_of_factories,
            vid: isVidarbhaDistrict(r.district_name),
          })),
        ),
      )
      .catch((e) => {
        if (!c.signal.aborted) setError(String(e));
      });
    return () => c.abort();
  }, []);

  if (error || !all.length)
    return (
      <main className="dp">
        <style>{CSS}</style>
        <div className="dp-empty">{error || "Loading factory data…"}</div>
      </main>
    );

  const vid = totals(all.filter((d) => d.vid));
  const mh = totals(all);
  const rest = totals(all.filter((d) => !d.vid));
  const scoped = all.filter((d) => scope === "all" || d.vid);
  const ranked = [...scoped].sort((p, q) => q[metric] - p[metric]);
  const stateRank = (d: District) => all.filter((o) => o[metric] > d[metric]).length + 1;
  const rows = scoped
    .filter((d) => d.name.toLowerCase().includes(query.trim().toLowerCase()))
    .sort((p, q) =>
      sort.key === "name"
        ? sort.dir * p.name.localeCompare(q.name)
        : sort.dir * (p[sort.key] - q[sort.key]),
    );
  const pair = [a, b].map((n) => all.find((d) => d.name === n)!);

  const download = () => {
    const csv = [
      "District,Region,Factories,Workers,Workers per factory",
      ...rows.map((d) =>
        [
          d.name,
          d.vid ? "Vidarbha" : "Rest of Maharashtra",
          d.f,
          d.w,
          d.avg.toFixed(1),
        ].join(","),
      ),
    ].join("\n");
    const link = document.createElement("a");
    link.href = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
    link.download = `factory-statistics-2012-${scope === "vid" ? "vidarbha" : "maharashtra"}.csv`;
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
          <div className="dp-kicker">Industrial base</div>
          <h1>Factory Statistics</h1>
          <p>
            Working factories and workers in Vidarbha, compared with the rest of
            Maharashtra.
          </p>
        </div>
        <div className="dp-period">
          <b>2012</b>11 of 35 districts
        </div>
      </header>

      <div className="dp-controls">
        <Seg
          value={scope}
          onChange={setScope}
          options={[
            ["vid", "Vidarbha"],
            ["all", "All Maharashtra"],
          ]}
        />
        <Seg
          value={metric}
          onChange={setMetric}
          options={Object.entries(METRICS) as [Metric, string][]}
        />
      </div>

      <div className="dp-kpis">
        <Kpi
          label="Vidarbha factories"
          value={fmt(vid.f)}
          detail={`${fmt(pct(vid.f, mh.f), 1)}% of Maharashtra`}
        />
        <Kpi
          label="Vidarbha workers"
          value={fmt(vid.w)}
          detail={`${fmt(pct(vid.w, mh.w), 1)}% of Maharashtra`}
        />
        <Kpi
          label="Workers per factory"
          value={fmt(vid.avg, 1)}
          detail={`State average ${fmt(mh.avg, 1)}`}
        />
        <Kpi
          label="Nagpur’s share of Vidarbha workers"
          value={`${fmt(pct(all.find((d) => d.name === "Nagpur")!.w, vid.w), 1)}%`}
          detail="How concentrated the region is"
        />
      </div>

      <section className="dp-card">
        <Head
          title="Vidarbha vs rest of Maharashtra"
          note={`${METRICS[metric]}. Vidarbha has ${vid.n} districts, the rest has ${rest.n}.`}
        />
        <Bar
          vid
          name="Vidarbha"
          value={vid[metric]}
          max={Math.max(vid[metric], rest[metric])}
          text={show(vid[metric], metric)}
        />
        <Bar
          name="Rest of Maharashtra"
          value={rest[metric]}
          max={Math.max(vid[metric], rest[metric])}
          text={show(rest[metric], metric)}
        />
        {metric !== "avg" && (
          <>
            <Bar
              vid
              name="Vidarbha per district"
              value={vid[metric] / vid.n}
              max={rest[metric] / rest.n}
              text={fmt(vid[metric] / vid.n)}
            />
            <Bar
              name="Rest per district"
              value={rest[metric] / rest.n}
              max={rest[metric] / rest.n}
              text={fmt(rest[metric] / rest.n)}
            />
          </>
        )}
      </section>

      <div className="dp-grid">
        <section className="dp-card">
          <Head
            title={`${METRICS[metric]} ranking`}
            note="The number before each name is its rank among all 35 districts."
          />
          <div className="dp-scroll">
            {ranked.map((d) => (
              <Bar
                key={d.name}
                vid={d.vid}
                name={`${stateRank(d)}. ${d.name}`}
                value={d[metric]}
                max={ranked[0][metric]}
                text={show(d[metric], metric)}
              />
            ))}
          </div>
        </section>

        <section className="dp-card">
          <Head title="Compare two districts" note="Pick any two of the 35 districts." />
          <div className="dp-controls">
            <Select
              label="First"
              value={a}
              onChange={setA}
              options={all.map((d) => d.name)}
            />
            <Select
              label="Second"
              value={b}
              onChange={setB}
              options={all.map((d) => d.name)}
            />
          </div>
          {(Object.keys(METRICS) as Metric[]).map((m) => (
            <div key={m}>
              <p className="dp-note">{METRICS[m]}</p>
              {pair.map((d, i) => (
                <Bar
                  key={i}
                  vid={d.vid}
                  name={d.name}
                  value={d[m]}
                  max={Math.max(pair[0][m], pair[1][m])}
                  text={show(d[m], m)}
                />
              ))}
            </div>
          ))}
        </section>
      </div>

      <section className="dp-card">
        <Head
          title="Factory size pattern"
          note="Districts higher up for the same number of factories employ more people per factory."
        />
        <Scatter list={scoped} />
      </section>

      <section className="dp-card">
        <Head title="District table" note="Select a column heading to sort." />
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
                {(
                  [["name", "District"], ...Object.entries(METRICS)] as [
                    Metric | "name",
                    string,
                  ][]
                ).map(([key, label]) => (
                  <th
                    key={key}
                    aria-sort={
                      sort.key === key
                        ? sort.dir === 1
                          ? "ascending"
                          : "descending"
                        : "none"
                    }
                  >
                    <button
                      onClick={() =>
                        setSort({
                          key,
                          dir: sort.key === key && sort.dir === -1 ? 1 : -1,
                        })
                      }
                    >
                      {label}
                      {sort.key === key ? (sort.dir === 1 ? " ▲" : " ▼") : ""}
                    </button>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((d) => (
                <tr key={d.name} className={scope === "all" && d.vid ? "v" : ""}>
                  <td>{d.name}</td>
                  <td>{fmt(d.f)}</td>
                  <td>{fmt(d.w)}</td>
                  <td>{fmt(d.avg, 1)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {!rows.length && <div className="dp-empty">No district matches “{query}”.</div>}
        </div>
      </section>

      <p className="dp-foot">
        Source: Factory Statistics 2012, Directorate of Industrial Safety and Health,
        Maharashtra State Data Bank. State figures here add up the district rows:{" "}
        {fmt(mh.f)} factories, while the source prints a total of 37,339. The worker total
        matches.
      </p>
    </main>
  );
}