import { useEffect, useState } from "react";
import { VIDARBHA_DISTRICTS } from "../vidarbha";

const BASE = ["total", "micro", "small", "medium", "mfg", "svc"] as const;
type Agg = Record<(typeof BASE)[number], number>;
type Row = Agg & { id: string; name: string };

const div = (a: number, b: number) => (b ? a / b : 0);
const num = (n: number) => Math.round(n).toLocaleString("en-IN");
const per = (n: number, d = 1) => `${n.toFixed(d)}%`;
const signed = (n: number) => `${n > 0 ? "+" : ""}${n.toFixed(2)} pts`;
const title = (s: string) => s.toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase());

// Har metric ek district, division ya state total par same tarah chalta hai
type Metric = { key: string; label: string; f: (a: Agg) => number; kind: "count" | "share" | "ratio" };
const METRICS: Metric[] = [
  { key: "total", label: "Total MSME", f: (a) => a.total, kind: "count" },
  { key: "micro", label: "Micro", f: (a) => a.micro, kind: "count" },
  { key: "small", label: "Small", f: (a) => a.small, kind: "count" },
  { key: "medium", label: "Medium", f: (a) => a.medium, kind: "count" },
  { key: "mfg", label: "Manufacturing", f: (a) => a.mfg, kind: "count" },
  { key: "svc", label: "Service", f: (a) => a.svc, kind: "count" },
  { key: "microP", label: "Micro share", f: (a) => div(a.micro, a.total) * 100, kind: "share" },
  { key: "smallP", label: "Small share", f: (a) => div(a.small, a.total) * 100, kind: "share" },
  { key: "mediumP", label: "Medium share", f: (a) => div(a.medium, a.total) * 100, kind: "share" },
  { key: "smP", label: "Small + Medium share", f: (a) => div(a.small + a.medium, a.total) * 100, kind: "share" },
  { key: "mfgP", label: "Manufacturing share", f: (a) => div(a.mfg, a.total) * 100, kind: "share" },
  { key: "svcP", label: "Service share", f: (a) => div(a.svc, a.total) * 100, kind: "share" },
  { key: "ratio", label: "Service per manufacturing unit", f: (a) => div(a.svc, a.mfg), kind: "ratio" },
];
const show = (m: Metric, v: number) => (m.kind === "count" ? num(v) : m.kind === "share" ? per(v, 2) : v.toFixed(2));

const agg = (rows: Agg[]): Agg =>
  rows.reduce<Agg>(
    (t, r) => {
      BASE.forEach((k) => (t[k] += r[k]));
      return t;
    },
    { total: 0, micro: 0, small: 0, medium: 0, mfg: 0, svc: 0 },
  );

const VID = new Set<string>(VIDARBHA_DISTRICTS.map((d) => d.toUpperCase()));
const AMRAVATI_DIV = new Set(["AKOLA", "AMRAVATI", "BULDHANA", "WASHIM", "YAVATMAL"]);
const C = { micro: "#2d4365", small: "#d9a21b", medium: "#b4533c", mfg: "#2f7d6d", svc: "#426bd0" };

const CSS = `
.ms{max-width:1140px;margin:0 auto;padding:40px 16px 60px;color:#16181c}
.ms h1{font:800 clamp(34px,6vw,64px)/1 "Bricolage Grotesque",sans-serif;margin:0 0 12px}
.ms h2{font:800 24px "Bricolage Grotesque",sans-serif;margin:36px 0 12px}
.ms h3{margin:0 0 10px;font-size:16px}
.ms p,.ms small{color:#4c535c;margin:0}
.ms-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:12px}
.ms-two{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,420px),1fr));gap:12px}
.ms-box{background:#f7f9f5;border:1px solid #d5ddd5;border-radius:14px;padding:16px;min-width:0}
.ms-box b.big{display:block;font:800 30px "Bricolage Grotesque",sans-serif;margin:6px 0}
.ms-box small{display:block}
.ms-tabs{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:12px}
.ms button,.ms select{border:1px solid #cbd4cb;background:#f7f9f5;color:#16181c;border-radius:99px;padding:7px 14px;cursor:pointer}
.ms button[aria-pressed="true"]{background:#16181c;color:#fff}
.ms-bar{display:grid;grid-template-columns:90px 1fr 120px;gap:10px;align-items:center;padding:5px 0;font-size:14px;cursor:pointer}
.ms-track{position:relative;height:14px}
.ms-track i{display:block;height:100%;background:#426bd0;border-radius:4px}
.ms-track em{position:absolute;top:-3px;bottom:-3px;border-left:2px dashed #b4533c}
.ms-bar>span:last-child{text-align:right}
.ms-stack{display:flex;height:24px;border-radius:6px;overflow:hidden;margin:4px 0 10px}
.ms-legend{display:flex;flex-wrap:wrap;gap:12px;font-size:13px}
.ms-legend i{display:inline-block;width:10px;height:10px;margin-right:5px}
.ms svg{width:100%;height:auto;font-size:11px}
.ms-scroll{overflow-x:auto}
.ms table{width:100%;border-collapse:collapse;font-size:14px;white-space:nowrap}
.ms th,.ms td{padding:9px 10px;border-bottom:1px solid #d5ddd5;text-align:right}
.ms th:first-child,.ms td:first-child{text-align:left}
.ms th button{border:0;background:none;padding:0;font-weight:700}
.ms tfoot td{font-weight:700}
.ms .up{color:#1d6b45}.ms .down{color:#a63d2a}
`;

function Mix({ name, a, parts }: { name: string; a: Agg; parts: (keyof typeof C)[] }) {
  return (
    <>
      <small>{name}</small>
      <div className="ms-stack">
        {parts.map((k) => (
          <i key={k} title={`${k}: ${num(a[k])} (${per(div(a[k], a.total) * 100, 2)})`} style={{ width: `${div(a[k], a.total) * 100}%`, background: C[k] }} />
        ))}
      </div>
    </>
  );
}

function Legend({ items }: { items: [string, string][] }) {
  return (
    <div className="ms-legend">
      {items.map(([l, c]) => (
        <span key={l}><i style={{ background: c }} />{l}</span>
      ))}
    </div>
  );
}

export default function Page() {
  const [rows, setRows] = useState<Row[]>([]);
  const [error, setError] = useState("");
  const [key, setKey] = useState("total");
  const [picked, setPicked] = useState("NAGPUR");

  useEffect(() => {
    const load = (file: string) =>
      fetch(`${import.meta.env.BASE_URL}data/via/${file}.json`).then((r) => {
        if (!r.ok) throw new Error(`${file}: HTTP ${r.status}`);
        return r.json();
      });
    const maharashtra = (json: any): any[] =>
      json.data.filter((r: any) => r.StateName.trim().toUpperCase() === "MAHARASHTRA");

    // Dono datasets ko DISTRICT_ID se jodte hain
    Promise.all([load("uam_msme"), load("uam_msme_manufacturing_and_service_unit")])
      .then(([msme, units]) => {
        const unitById = new Map(maharashtra(units).map((r) => [r.DISTRICT_ID, r]));
        setRows(
          maharashtra(msme).map((r) => {
            const u = unitById.get(r.DISTRICT_ID);
            const micro = Number(r.TotalNoOf_Micro) || 0;
            const small = Number(r.TotalNoOf_Small) || 0;
            const medium = Number(r.TotalNoOf_Medium) || 0;
            return {
              id: r.DISTRICT_ID,
              name: r.DistrictName.trim().replace("NAN DED", "NANDED"),
              micro,
              small,
              medium,
              total: micro + small + medium,
              mfg: Number(u?.TotalManufacturingUnit) || 0,
              svc: Number(u?.TotalServiceUnit) || 0,
            };
          }),
        );
      })
      .catch((e) => setError(String(e.message)));
  }, []);

  if (error) return <main className="ms"><style>{CSS}</style><p>Data load nahi hua: {error}</p></main>;
  if (!rows.length) return <main className="ms"><style>{CSS}</style><p>Loading…</p></main>;

  const metric = METRICS.find((m) => m.key === key)!;
  const vidRows = rows.filter((r) => VID.has(r.name));
  const vid = [...vidRows].sort((a, b) => metric.f(b) - metric.f(a));
  const V = agg(vidRows);
  const M = agg(rows);
  const R = agg(rows.filter((r) => !VID.has(r.name)));
  const nRest = rows.length - vidRows.length;
  const rank = (r: Row) => 1 + rows.filter((x) => metric.f(x) > metric.f(r)).length;
  // Count ke liye reference = state ka per-district average, share/ratio ke liye state value
  const ref = metric.kind === "count" ? metric.f(M) / rows.length : metric.f(M);
  const max = Math.max(ref, ...vid.map(metric.f)) || 1;
  const sel = vidRows.find((r) => r.name === picked) ?? vid[0];
  const divisions = [
    ["Amravati division", vidRows.filter((r) => AMRAVATI_DIV.has(r.name))],
    ["Nagpur division", vidRows.filter((r) => !AMRAVATI_DIV.has(r.name))],
  ] as const;

  // Scatter: x = total (log scale, kyunki Nagpur bahut bada hai), y = manufacturing share
  const lx = vidRows.map((r) => Math.log(r.total || 1));
  const ys = vidRows.map((r) => div(r.mfg, r.total) * 100);
  const x0 = Math.min(...lx), x1 = Math.max(...lx);
  const y0 = Math.min(...ys) - 2, y1 = Math.max(...ys) + 2;
  const sx = (v: number) => 45 + div(Math.log(v || 1) - x0, x1 - x0) * 500;
  const sy = (v: number) => 260 - div(v - y0, y1 - y0) * 240;
  const stateMfg = div(M.mfg, M.total) * 100;

  const download = () => {
    const head = ["DISTRICT_ID", "District", ...METRICS.map((m) => m.label)];
    const body = vid.map((r) => [r.id, r.name, ...METRICS.map((m) => Number(m.f(r).toFixed(2)))]);
    const url = URL.createObjectURL(new Blob([[head, ...body].join("\n")], { type: "text/csv" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = "vidarbha-msme.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <main className="ms">
      <style>{CSS}</style>
      <h1>MSME in Vidarbha</h1>
      <p>Vidarbha ke {vidRows.length} districts vs poora Maharashtra ({rows.length} districts). UAM extract, Feb 2022.</p>

      <h2>Key figures</h2>
      <div className="ms-grid">
        {METRICS.map((m) => {
          const v = m.f(V), s = m.f(M);
          return (
            <div className="ms-box" key={m.key}>
              {m.label}
              <b className="big">{show(m, v)}</b>
              <small>Maharashtra: {show(m, s)}</small>
              <small className={m.kind === "count" ? "" : v >= s ? "up" : "down"}>
                {m.kind === "count" ? `${per(div(v, s) * 100)} of state` : m.kind === "share" ? `${signed(v - s)} vs state` : `${v >= s ? "+" : ""}${(v - s).toFixed(2)} vs state`}
              </small>
            </div>
          );
        })}
      </div>

      <h2>Vidarbha vs Maharashtra mix</h2>
      <div className="ms-two">
        <div className="ms-box">
          <h3>Enterprise size</h3>
          <Mix name="Vidarbha" a={V} parts={["micro", "small", "medium"]} />
          <Mix name="Maharashtra" a={M} parts={["micro", "small", "medium"]} />
          <Legend items={[["Micro", C.micro], ["Small", C.small], ["Medium", C.medium]]} />
        </div>
        <div className="ms-box">
          <h3>Manufacturing vs service</h3>
          <Mix name="Vidarbha" a={V} parts={["mfg", "svc"]} />
          <Mix name="Maharashtra" a={M} parts={["mfg", "svc"]} />
          <Legend items={[["Manufacturing", C.mfg], ["Service", C.svc]]} />
        </div>
      </div>

      <h2>Difference table</h2>
      <div className="ms-box ms-scroll">
        <table>
          <thead>
            <tr><th>Measure</th><th>Vidarbha</th><th>Rest of Maharashtra</th><th>Maharashtra</th><th>Vidarbha − Rest</th></tr>
          </thead>
          <tbody>
            {METRICS.map((m) => {
              // Counts ko per-district average banate hain taaki 11 vs 25 districts fair rahe
              const c = m.kind === "count";
              const a = c ? m.f(V) / vidRows.length : m.f(V);
              const b = c ? m.f(R) / nRest : m.f(R);
              const s = c ? m.f(M) / rows.length : m.f(M);
              const d = a - b;
              return (
                <tr key={m.key}>
                  <td>{m.label}{c ? " (avg per district)" : ""}</td>
                  <td>{show(m, a)}</td><td>{show(m, b)}</td><td>{show(m, s)}</td>
                  <td className={d >= 0 ? "up" : "down"}>
                    {c ? `${d > 0 ? "+" : ""}${num(d)}` : m.kind === "share" ? signed(d) : `${d > 0 ? "+" : ""}${d.toFixed(2)}`}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <h2>District comparison</h2>
      <div className="ms-tabs">
        {METRICS.map((m) => (
          <button key={m.key} aria-pressed={key === m.key} onClick={() => setKey(m.key)}>{m.label}</button>
        ))}
      </div>
      <div className="ms-box">
        {vid.map((r) => (
          <div className="ms-bar" key={r.id} onClick={() => setPicked(r.name)}>
            <span>{title(r.name)}</span>
            <span className="ms-track">
              <i style={{ width: `${(metric.f(r) / max) * 100}%` }} />
              <em style={{ left: `${(ref / max) * 100}%` }} />
            </span>
            <span>{show(metric, metric.f(r))}</span>
          </div>
        ))}
        <small>Dashed line = Maharashtra {metric.kind === "count" ? "district average" : "value"}: {show(metric, ref)}</small>
      </div>

      <h2>District vs Maharashtra</h2>
      <div className="ms-tabs">
        <select aria-label="District chunein" value={sel.name} onChange={(e) => setPicked(e.target.value)}>
          {vidRows.map((r) => <option key={r.id} value={r.name}>{title(r.name)}</option>)}
        </select>
      </div>
      <div className="ms-grid">
        {METRICS.map((m) => {
          const c = m.kind === "count";
          const s = c ? m.f(M) / rows.length : m.f(M);
          const d = m.f(sel) - s;
          return (
            <div className="ms-box" key={m.key}>
              {m.label}
              <b className="big">{show(m, m.f(sel))}</b>
              <small>State {c ? "avg" : "value"}: {show(m, s)}</small>
              <small className={d >= 0 ? "up" : "down"}>
                {c ? `${d > 0 ? "+" : ""}${num(d)}` : m.kind === "share" ? signed(d) : `${d > 0 ? "+" : ""}${d.toFixed(2)}`}
              </small>
              <small>State rank {1 + rows.filter((x) => m.f(x) > m.f(sel)).length} / {rows.length}</small>
              {c && <small>{per(div(m.f(sel), m.f(V)) * 100)} of Vidarbha</small>}
            </div>
          );
        })}
      </div>

      <h2>Size vs manufacturing focus</h2>
      <div className="ms-two">
        <div className="ms-box">
          <svg viewBox="0 0 600 300" role="img" aria-label="Total MSME vs manufacturing share">
            <line x1="45" y1="260" x2="560" y2="260" stroke="#aab4aa" />
            <line x1="45" y1="20" x2="45" y2="260" stroke="#aab4aa" />
            <line x1="45" y1={sy(stateMfg)} x2="560" y2={sy(stateMfg)} stroke={C.medium} strokeDasharray="5 4" visibility={stateMfg >= y0 && stateMfg <= y1 ? "visible" : "hidden"} />
            {vidRows.map((r) => {
              const x = sx(r.total), y = sy(div(r.mfg, r.total) * 100);
              return (
                <g key={r.id} onClick={() => setPicked(r.name)} style={{ cursor: "pointer" }}>
                  <circle cx={x} cy={y} r={r.name === sel.name ? 9 : 6} fill={r.name === sel.name ? C.small : C.micro}>
                    <title>{`${title(r.name)}: ${num(r.total)} MSME, ${per((r.mfg / r.total) * 100)} manufacturing`}</title>
                  </circle>
                  <text x={x} y={y - 11} textAnchor="middle">{title(r.name)}</text>
                </g>
              );
            })}
            <text x="300" y="292" textAnchor="middle">Total MSME (log scale)</text>
            <text x="4" y="14">Manufacturing %</text>
            <text x="4" y={sy(y1) + 14}>{per(y1, 0)}</text>
            <text x="4" y="260">{per(y0, 0)}</text>
          </svg>
          <small>Dashed line = Maharashtra manufacturing share ({per(stateMfg)})</small>
        </div>
        <div className="ms-box ms-scroll">
          <h3>Amravati vs Nagpur division</h3>
          <table>
            <thead><tr><th>Measure</th>{divisions.map(([n]) => <th key={n}>{n.split(" ")[0]}</th>)}</tr></thead>
            <tbody>
              {METRICS.map((m) => (
                <tr key={m.key}>
                  <td>{m.label}</td>
                  {divisions.map(([n, set]) => <td key={n}>{show(m, m.f(agg([...set])))}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <h2>All figures</h2>
      <div className="ms-box ms-scroll">
        <table>
          <thead>
            <tr>
              <th>District</th>
              <th>ID</th>
              {METRICS.map((m) => (
                <th key={m.key}><button onClick={() => setKey(m.key)}>{m.label}{key === m.key ? " ↓" : ""}</button></th>
              ))}
              <th>State rank ({metric.label})</th>
            </tr>
          </thead>
          <tbody>
            {vid.map((r) => (
              <tr key={r.id}>
                <td>{title(r.name)}</td>
                <td>{r.id}</td>
                {METRICS.map((m) => <td key={m.key}>{show(m, m.f(r))}</td>)}
                <td>{rank(r)} / {rows.length}</td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            {([["Vidarbha total", V], ["Maharashtra total", M]] as const).map(([name, a]) => (
              <tr key={name}>
                <td>{name}</td>
                <td />
                {METRICS.map((m) => <td key={m.key}>{show(m, m.f(a))}</td>)}
                <td />
              </tr>
            ))}
          </tfoot>
        </table>
      </div>
      <p style={{ margin: "16px 0" }}><button onClick={download}>Download CSV</button></p>
    </main>
  );
}