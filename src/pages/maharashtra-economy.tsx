import { useEffect, useMemo, useState } from "react";

type Row = Record<string, any>;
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
            <p style={{ fontSize: 11, lineHeight: 1.6, color: "light-dark(#6e7884,#b8c4d8)" }}>{desc}</p>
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
