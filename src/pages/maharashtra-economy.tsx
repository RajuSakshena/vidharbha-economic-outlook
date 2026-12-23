import { useEffect, useMemo, useState } from "react";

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
.dp-directory {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
  margin-top: 16px;
}
@media (max-width: 850px) {
  .dp-grid {
    grid-template-columns: 1fr;
  }
  .dp-directory {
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
function Bars({
  rows,
  value,
  label,
  unit = "",
  limit = 12,
}: {
  rows: Row[];
  value: (r: Row) => number;
  label: (r: Row) => string;
  unit?: string;
  limit?: number;
}) {
  const sorted = [...rows]
    .filter((r) => Number.isFinite(value(r)))
    .sort((a, b) => value(b) - value(a))
    .slice(0, limit);
  const max = Math.max(1, ...sorted.map(value));
  return (
    <div className="dp-bars">
      {sorted.map((r, i) => (
        <div className="dp-bar" key={`${label(r)}-${i}`}>
          <span className="dp-bar-name" title={label(r)}>
            {label(r)}
          </span>
          <span className="dp-track">
            <i style={{ width: `${Math.max(1, (value(r) / max) * 100)}%` }} />
          </span>
          <span className="dp-bar-value">
            {fmt(value(r), unit === "%" ? 2 : 0)}
            {unit}
          </span>
        </div>
      ))}
    </div>
  );
}
function Table({ headers, rows }: { headers: string[]; rows: (string | number)[][] }) {
  return (
    <div className="dp-table-wrap">
      <table>
        <thead>
          <tr>
            {headers.map((h) => (
              <th key={h}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>
              {r.map((v, j) => (
                <td key={j}>
                  {typeof v === "number" ? fmt(v, Number.isInteger(v) ? 0 : 2) : v}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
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
          <b>{period}</b>MAHARASHTRA
          <br />
          DISTRICT DATA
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

export default function MaharashtraEconomyDirectory() {
  const items = [
    [
      "real-gddp",
      "Real GDDP",
      "District output at constant 2011–12 prices",
      "11 Vidarbha districts · 2022–23 to 2024–25",
    ],
    [
      "district-exports",
      "District Exports",
      "Annual and year-to-date district export values",
      "2025 vs 2026 YTD",
    ],
    [
      "factory-statistics",
      "Factory Statistics",
      "Working factories and workers by district",
      "11 Vidarbha districts · 2012",
    ],
    [
      "mining-quarrying",
      "Mining & Quarrying",
      "Rural, urban and combined employment",
      "11 Vidarbha districts · Census 2013 · Table 4.5",
    ],
    [
      "manufacturing-employment",
      "Manufacturing Employment",
      "Rural, urban and combined manufacturing employment",
      "11 Vidarbha districts · Census 2013 · Table 4.6",
    ],
    [
      "upi-statistics",
      "UPI Statistics",
      "Monthly transaction volume and value",
      "January–October 2026",
    ],
  ];
  return (
    <main className="dp">
      <style>{CSS}</style>
      <Header
        kicker="VIDARBHA · DATASET DIRECTORY"
        title="Vidarbha Dashboards"
        description="Choose an individual dataset dashboard. Each page is independently presented and filtered to the 11 Vidarbha districts. Datasets are not merged into a common measure."
        period="6 pages"
      />
      <div className="dp-directory">
        {items.map(([slug, title, desc, period], i) => (
          <a
            key={slug}
            href={`#/${slug}`}
            className="dp-card"
            style={{ textDecoration: "none", minHeight: 160 }}
          >
            <span className="dp-eyebrow">DATASET {String(i + 1).padStart(2, "0")}</span>
            <h2 style={{ marginTop: 10 }}>{title} ↗</h2>
            <p style={{ fontSize: 11, lineHeight: 1.6, color: "#718178" }}>{desc}</p>
            <span className="dp-pill">{period}</span>
          </a>
        ))}
      </div>
      <div className="dp-foot">
        Each dashboard is independent. Source periods, units and geographic coverage are
        labelled separately on their respective pages.
      </div>
    </main>
  );
}
