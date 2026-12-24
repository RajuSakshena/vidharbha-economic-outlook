import { Contributions } from "../components/Contributions";
import { useEffect, useMemo, useState } from "react";
import type { CSSProperties } from "react";

type FinancialYear = "2021-22" | "2022-23" | "2023-24" | "2024-25";
type GDDPRecord = {
  sr_no: number;
  district_name: string;
  division: string;
  real_gddp_crore: Record<FinancialYear, number>;
};
type DivisionTotal = {
  division: string;
  real_gddp_crore: Record<FinancialYear, number>;
  record_type: string;
};
type GDDPDataset = {
  metadata: {
    dataset_title: string;
    source_document: string;
    source: string;
    annexure: string;
    printed_page: number;
    unit: string;
    price_basis: string;
    years: FinancialYear[];
    district_count: number;
    division_count: number;
    state_total_note: string;
  };
  districts: GDDPRecord[];
  division_totals: DivisionTotal[];
  state_total: {
    real_gddp_crore: Record<FinancialYear, number>;
    record_type: string;
    is_official_printed_state_total: boolean;
  };
};

const DATA_URL = "/data/via/maharashtra_real_gddp_2022_23_to_2024_25.json";
const YEARS: FinancialYear[] = ["2021-22", "2022-23", "2023-24", "2024-25"];
const VIDARBHA_DIVISIONS = ["Amravati Division", "Nagpur Division"];
const METRICS = ["GDDP value", "Yearly growth", "4-year change", "Share of Maharashtra"];
const TABS = ["Overview", "Division analysis", "Vidarbha vs rest", "District explorer", "District comparison"];

const CSS = String.raw`
.dp .dp-bar-value{font-size:14px;font-weight:700}
.dp-two{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,320px),1fr));gap:18px}
.dp-sort{background:none;border:0;padding:0;font:inherit;color:inherit;font-weight:700;cursor:pointer;white-space:nowrap}
.dp-card+.dp-card{margin-top:14px}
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
  margin: 4px 0 18px;
  color: light-dark(#626a75,#b8c4d8);
  font-size: 14px;
  font-weight: 750;
  text-decoration: none;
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
  color: light-dark(#2e4568,#619aef);
  font-size: 13px;
  font-weight: 850;
  letter-spacing: 0.16em;
  text-transform: uppercase;
}
.dp h1 {
  margin: 9px 0;
  color: light-dark(#16181c,#eef2f8);
  font:
    800 clamp(42px, 5.8vw, 72px) / 0.94 "Bricolage Grotesque",
    sans-serif;
  letter-spacing: -0.02em;
}
.dp-hero p {
  max-width: 760px;
  margin: 0;
  color: light-dark(#646c77,#b8c4d8);
  font-size: 16px;
  line-height: 1.7;
}
.dp-period {
  min-width: 150px;
  color: light-dark(#7d8793,#b8c4d8);
  font-size: 13px;
  line-height: 1.5;
  text-align: right;
}
.dp-period b {
  display: block;
  margin-bottom: 5px;
  color: light-dark(#2d4365,#6199ef);
  font:
    800 26px/1.1 "Bricolage Grotesque",
    sans-serif;
}
.dp-controls {
  display: flex;
  align-items: flex-end;
  flex-wrap: wrap;
  gap: 10px;
  margin: 15px 0;
  padding: 13px;
  border: 1px solid light-dark(#dfe8e1,#2a3449);
  border-radius: 13px;
  background: light-dark(#f6f8f4,#171d29);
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
  padding: 9px 10px;
  border: 1px solid light-dark(#dce5de,#2a3449);
  border-radius: 8px;
  background: light-dark(#fbfcfa,#171d29);
  color: light-dark(#16181c,#eef2f8);
  font-size: 14px;
}
.dp-reset {
  margin-left: auto;
  padding: 9px 12px;
  border: 1px solid light-dark(#d5e1d9,#2a3449);
  border-radius: 8px;
  background: light-dark(#f4f8f5,#171d29);
  color: light-dark(#16181c,#eef2f8);
  font-size: 14px;
  font-weight: 750;
}
.dp-kpis {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 10px;
  margin-bottom: 14px;
}
.dp-kpi,
.dp-card {
  min-width: 0;
  padding: 16px;
  border: 1px solid light-dark(#dfe8e1,#2a3449);
  border-radius: 15px;
  background: light-dark(#f6f8f4,#171d29);
  box-shadow: 0 5px 20px #183b3006;
}
.dp-kpi span {
  display: block;
  color: light-dark(#6f7884,#b8c4d8);
  font-size: 13px;
  font-weight: 750;
}
.dp-kpi strong {
  display: block;
  overflow: hidden;
  margin: 8px 0 5px;
  color: light-dark(#16181c,#eef2f8);
  font:
    800 clamp(22px, 2.4vw, 32px) / 1.1 "Bricolage Grotesque",
    sans-serif;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.dp-kpi small {
  color: light-dark(#88919c,#b8c4d8);
  font-size: 13px;
  line-height: 1.4;
}
.dp-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.2fr) minmax(260px, 0.8fr);
  gap: 14px;
  margin-bottom: 14px;
}
.dp-card-head {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 12px;
  margin-bottom: 15px;
}
.dp-card h2 {
  margin: 5px 0 7px;
  color: light-dark(#16181c,#eef2f8);
  font:
    800 26px/1 "Bricolage Grotesque",
    sans-serif;
}
.dp-card-head p {
  max-width: 650px;
  margin: 0;
  color: light-dark(#747e8b,#b8c4d8);
  font-size: 14px;
  line-height: 1.5;
}
.dp-eyebrow {
  color: light-dark(#2e4568,#619aef);
  font-size: 13px;
  font-weight: 850;
  letter-spacing: 0.15em;
  text-transform: uppercase;
}
.dp-pill {
  display: inline-block;
  padding: 5px 9px;
  border: 1px solid light-dark(#dce7df,#2a3449);
  border-radius: 99px;
  background: light-dark(#edf4ef,#202839);
  color: light-dark(#606872,#b8c4d8);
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
  align-items: center;
  gap: 9px;
}
.dp-bar-name {
  overflow: hidden;
  font-size: 14px;
  font-weight: 750;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.dp-track {
  height: 12px;
  overflow: hidden;
  border-radius: 99px;
  background: light-dark(#edf2ee,#202839);
}
.dp-track i {
  display: block;
  height: 100%;
  border-radius: 99px;
  background: linear-gradient(90deg, light-dark(#2d4365,#6199ef), light-dark(#6688bc,#7dabf2));
}
.dp-bar-value {
  color: light-dark(#4d545d,#b8c4d8);
  font:
    500 9px "IBM Plex Sans",
    monospace;
  text-align: right;
  white-space: nowrap;
}
.dp-callout {
  padding: 20px;
  border-radius: 15px;
  background: light-dark(#16181c,#1b2a4d);
  color: #fff;
}
.dp-callout .dp-eyebrow {
  color: #a3b8d7;
}
.dp-callout h2 {
  margin: 10px 0;
  color: #fff;
  font:
    800 30px/1 "Bricolage Grotesque",
    sans-serif;
}
.dp-callout p {
  margin: 0 0 10px;
  color: #d4e3db;
  font-size: 14px;
  line-height: 1.7;
}
.dp-callout strong {
  color: #e5c18a;
}
.dp-table-wrap {
  max-height: 560px;
  overflow: auto;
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
  padding: 10px 9px;
  background: light-dark(#edf4ef,#202839);
  color: light-dark(#525963,#b8c4d8);
  font-size: 13px;
  letter-spacing: 0.04em;
  text-align: right;
  text-transform: uppercase;
}
.dp th:first-child,
.dp td:first-child {
  text-align: left;
}
.dp td {
  padding: 9px;
  border-top: 1px solid light-dark(#edf1ee,#2a3449);
  color: light-dark(#4e545d,#b8c4d8);
  text-align: right;
}
.dp td:first-child {
  color: light-dark(#16181c,#eef2f8);
  font-weight: 750;
}
.dp tr:hover td {
  background: light-dark(#f7faf7,#171d29);
}
.dp-note {
  margin: 12px 0 0;
  color: light-dark(#7f8894,#b8c4d8);
  font-size: 13px;
  line-height: 1.65;
}
.dp-foot {
  margin-top: 18px;
  padding-top: 12px;
  border-top: 1px solid light-dark(#dfe8e1,#2a3449);
  color: light-dark(#848d98,#b8c4d8);
  font-size: 13px;
  line-height: 1.6;
}
.dp-empty {
  padding: 28px;
  color: light-dark(#7f8894,#b8c4d8);
  font-size: 15px;
  text-align: center;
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

.dp-section-tabs{display:flex;flex-wrap:wrap;gap:8px;margin:4px 0 16px}
.dp-section-tab{padding:9px 13px;border:1px solid light-dark(#dce7df,#2a3449);border-radius:999px;background:light-dark(#fff,#171d29);color:light-dark(#56645a,#b8c4d8);font-size:13px;font-weight:800}
.dp-section-tab[aria-pressed="true"]{background:light-dark(#294f38,#5b8def);border-color:light-dark(#294f38,#4a5874);color:light-dark(#fff,#08101f)}
.dp-region-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px}
.dp-region-card{padding:18px;border:1px solid light-dark(#dfe8e1,#2a3449);border-radius:14px;background:light-dark(#fff,#171d29)}
.dp-region-card h3{margin:0 0 5px;font-size:17px}
.dp-region-value{display:block;margin:8px 0;color:light-dark(#234c34,#61ef9c);font:800 27px/1.1 "Bricolage Grotesque",sans-serif}
.dp-region-card p{margin:0 0 12px;color:light-dark(#778279,#b8c4d8);font-size:13px;line-height:1.5}
.dp-highlight-row td{background:light-dark(#f0f6f0,#202839)!important;font-weight:800}
.dp-source-tag{display:inline-block;margin-left:6px;padding:3px 7px;border-radius:99px;background:light-dark(#edf4ef,#202839);color:light-dark(#526a58,#b8c4d8);font-size:10px;font-weight:800}
.dp-legend{display:flex;gap:14px;flex-wrap:wrap;margin:10px 0;color:light-dark(#6e7a70,#b8c4d8);font-size:12px}
.dp-legend span{display:inline-flex;align-items:center;gap:6px}
.dp-dot{width:9px;height:9px;border-radius:50%;background:light-dark(#315f43,#61ef99)}
.dp-dot.rest{background:#9cae9e}
.dp-mini-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}
.dp-mini{padding:13px;border-radius:12px;background:light-dark(#f5f8f4,#171d29);border:1px solid light-dark(#e2eae3,#2a3449)}
.dp-mini span{display:block;color:light-dark(#778279,#b8c4d8);font-size:11px;font-weight:800}
.dp-mini strong{display:block;margin-top:6px;font:800 20px "Bricolage Grotesque",sans-serif;color:light-dark(#203d2a,#eef2f8)}
.dp-table-actions{display:flex;gap:8px;flex-wrap:wrap;align-items:center}
.dp-subtitle{margin:0 0 14px;color:light-dark(#748078,#b8c4d8);font-size:13px;line-height:1.6}
@media(max-width:720px){.dp-region-grid{grid-template-columns:1fr}.dp-mini-grid{grid-template-columns:1fr 1fr}}
`;

function useJSON<T>(url: string) {
  const [data, setData] = useState<T | null>(null);
  const [error, setError] = useState("");
  useEffect(() => {
    const controller = new AbortController();
    fetch(url, { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error(`Unable to load dataset (${response.status})`);
        return response.json() as Promise<T>;
      })
      .then(setData)
      .catch((fetchError: unknown) => {
        if (!controller.signal.aborted) {
          setError(fetchError instanceof Error ? fetchError.message : "Unable to load dataset");
        }
      });
    return () => controller.abort();
  }, [url]);
  return { data, error };
}

const formatNumber = (value: number, decimals = 0) =>
  Number.isFinite(value)
    ? value.toLocaleString("en-IN", { maximumFractionDigits: decimals, minimumFractionDigits: decimals })
    : "—";
const pct = (value: number) => Number.isFinite(value) ? `${formatNumber(value, 2)}%` : "—";
const sum = (values: number[]) => values.filter(Number.isFinite).reduce((total, value) => total + value, 0);
const change = (current: number, previous: number) => previous > 0 ? (current / previous - 1) * 100 : NaN;
const cagr = (current: number, previous: number, periods: number) =>
  current >= 0 && previous > 0 ? (Math.pow(current / previous, 1 / periods) - 1) * 100 : NaN;
const currency = (value: number) => `₹${formatNumber(value)} cr`;

function Kpi({ label, value, detail }: { label: string; value: string; detail: string }) {
  return <div className="dp-kpi"><span>{label}</span><strong>{value}</strong><small>{detail}</small></div>;
}

function Select({
  label, value, onChange, options,
}: {
  label: string; value: string; onChange: (value: string) => void; options: string[];
}) {
  return (
    <label>{label}
      <select value={value} onChange={(event) => onChange(event.target.value)}>
        {options.map((option) => <option key={option} value={option}>{option}</option>)}
      </select>
    </label>
  );
}

function Bars({
  rows, value, label, format = currency, limit = 20,
}: {
  rows: GDDPRecord[]; value: (row: GDDPRecord) => number; label: (row: GDDPRecord) => string;
  format?: (value: number) => string; limit?: number;
}) {
  const sorted = [...rows].filter((row) => Number.isFinite(value(row)))
    .sort((a, b) => value(b) - value(a)).slice(0, limit);
  const max = Math.max(1, ...sorted.map(value));
  return (
    <div className="dp-bars">
      {sorted.map((row, index) => {
        const amount = value(row);
        return (
          <div className="dp-bar" key={`${label(row)}-${index}`}>
            <span className="dp-bar-name" title={label(row)}>{label(row)}</span>
            <span className="dp-track"><i style={{ width: `${Math.max(0, amount / max * 100)}%` } as CSSProperties} /></span>
            <span className="dp-bar-value">{format(amount)}</span>
          </div>
        );
      })}
    </div>
  );
}

function ValueBars({ items, format = currency }: {
  items: { name: string; value: number }[]; format?: (value: number) => string;
}) {
  const max = Math.max(1, ...items.map((item) => item.value));
  return (
    <div className="dp-bars">
      {items.map((item) => (
        <div className="dp-bar" key={item.name}>
          <span className="dp-bar-name" title={item.name}>{item.name}</span>
          <span className="dp-track"><i style={{ width: `${Math.max(0, item.value / max * 100)}%` } as CSSProperties} /></span>
          <span className="dp-bar-value">{format(item.value)}</span>
        </div>
      ))}
    </div>
  );
}

type Cell = string | number;
function Table({ headers, rows, highlightFirstColumn = false }: {
  headers: string[]; rows: Cell[][]; highlightFirstColumn?: boolean;
}) {
  const [sort, setSort] = useState({ col: 1, dir: -1 });
  const sorted = [...rows].sort((a, b) => {
    const x = a[sort.col], y = b[sort.col];
    const numericX = typeof x === "number" ? x : Number(String(x).replace(/,/g, ""));
    const numericY = typeof y === "number" ? y : Number(String(y).replace(/,/g, ""));
    const bothNumeric = String(x).trim() !== "" && String(y).trim() !== ""
      && Number.isFinite(numericX) && Number.isFinite(numericY);
    return sort.dir * (bothNumeric
      ? numericX - numericY
      : String(x).localeCompare(String(y), "en", { numeric: true }));
  });
  return (
    <div className="dp-table-wrap">
      <table>
        <thead><tr>{headers.map((header, index) => (
          <th key={header}>
            <button className="dp-sort" onClick={() =>
              setSort((current) => ({ col: index, dir: current.col === index ? -current.dir : -1 }))
            }>{header} {sort.col === index ? (sort.dir > 0 ? "↑" : "↓") : ""}</button>
          </th>
        ))}</tr></thead>
        <tbody>{sorted.map((row, rowIndex) => (
          <tr key={`${row[0]}-${rowIndex}`} className={highlightFirstColumn && String(row[0]).includes("Vidarbha") ? "dp-highlight-row" : undefined}>
            {row.map((cell, index) => <td key={index}>{cell}</td>)}
          </tr>
        ))}</tbody>
      </table>
    </div>
  );
}

function RegionBreakdown({ year, divisionTotals }: { year: FinancialYear; divisionTotals: DivisionTotal[] }) {
  const vidarbha = sum(divisionTotals.filter((item) => VIDARBHA_DIVISIONS.includes(item.division))
    .map((item) => item.real_gddp_crore[year]));
  const rest = sum(divisionTotals.filter((item) => !VIDARBHA_DIVISIONS.includes(item.division))
    .map((item) => item.real_gddp_crore[year]));
  const total = vidarbha + rest;
  return (
    <div className="dp-region-grid">
      <div className="dp-region-card">
        <span className="dp-eyebrow">VIDARBHA · 11 DISTRICTS</span>
        <strong className="dp-region-value">{currency(vidarbha)}</strong>
        <p>Amravati Division + Nagpur Division · {pct(vidarbha / total * 100)} of the six-division sum.</p>
        <ValueBars items={divisionTotals.filter((item) => VIDARBHA_DIVISIONS.includes(item.division))
          .map((item) => ({ name: item.division.replace(" Division", ""), value: item.real_gddp_crore[year] }))} />
      </div>
      <div className="dp-region-card">
        <span className="dp-eyebrow">REST OF MAHARASHTRA</span>
        <strong className="dp-region-value">{currency(rest)}</strong>
        <p>Konkan + Nashik + Pune + Chhatrapati Sambhajinagar · {pct(rest / total * 100)} of the six-division sum.</p>
        <ValueBars items={divisionTotals.filter((item) => !VIDARBHA_DIVISIONS.includes(item.division))
          .map((item) => ({ name: item.division.replace(" Division", ""), value: item.real_gddp_crore[year] }))} />
      </div>
    </div>
  );
}

export default function RealGDDP() {
  const { data, error } = useJSON<GDDPDataset>(DATA_URL);
  const [year, setYear] = useState<FinancialYear>("2024-25");
  const [activeTab, setActiveTab] = useState("Overview");
  const [division, setDivision] = useState("All divisions");
  const [query, setQuery] = useState("");
  const [metric, setMetric] = useState(METRICS[0]);
  const [firstDistrict, setFirstDistrict] = useState("Nagpur");
  const [secondDistrict, setSecondDistrict] = useState("Pune");

  const districts = data?.districts ?? [];
  const divisionTotals = data?.division_totals ?? [];
  const vidarbhaTotals = useMemo(() => divisionTotals.filter((item) => VIDARBHA_DIVISIONS.includes(item.division)), [divisionTotals]);
  const restDivisionTotals = useMemo(() => divisionTotals.filter((item) => !VIDARBHA_DIVISIONS.includes(item.division)), [divisionTotals]);

  const stateTotal = data?.state_total.real_gddp_crore[year] ?? 0;
  const vidarbhaTotal = sum(vidarbhaTotals.map((item) => item.real_gddp_crore[year]));
  const restTotal = sum(restDivisionTotals.map((item) => item.real_gddp_crore[year]));
  const vidarbhaShare = stateTotal > 0 ? vidarbhaTotal / stateTotal * 100 : NaN;
  const restShare = stateTotal > 0 ? restTotal / stateTotal * 100 : NaN;

  const selectedYearIndex = YEARS.indexOf(year);
  const previousYear = selectedYearIndex > 0 ? YEARS[selectedYearIndex - 1] : null;
  const previousVidarbha = previousYear
    ? sum(vidarbhaTotals.map((item) => item.real_gddp_crore[previousYear])) : NaN;
  const vidarbhaGrowth = previousYear ? change(vidarbhaTotal, previousVidarbha) : NaN;

  const filteredDistricts = useMemo(() => districts.filter((row) => {
    const matchesDivision = division === "All divisions" || row.division === division;
    const matchesQuery = row.district_name.toLowerCase().includes(query.toLowerCase().trim());
    return matchesDivision && matchesQuery;
  }), [districts, division, query]);

  const districtMetric = (row: GDDPRecord) => {
    if (metric === "Yearly growth") {
      if (!previousYear) return NaN;
      return change(row.real_gddp_crore[year], row.real_gddp_crore[previousYear]);
    }
    if (metric === "4-year change") {
      return change(row.real_gddp_crore["2024-25"], row.real_gddp_crore["2021-22"]);
    }
    if (metric === "Share of Maharashtra") {
      return stateTotal > 0 ? row.real_gddp_crore[year] / stateTotal * 100 : NaN;
    }
    return row.real_gddp_crore[year];
  };

  const leadingDistrict = [...filteredDistricts].sort((a, b) =>
    b.real_gddp_crore[year] - a.real_gddp_crore[year])[0];

  const districtTableRows: Cell[][] = filteredDistricts.map((row) => [
    row.district_name,
    row.division.replace(" Division", ""),
    formatNumber(row.real_gddp_crore["2021-22"]),
    formatNumber(row.real_gddp_crore["2022-23"]),
    formatNumber(row.real_gddp_crore["2023-24"]),
    formatNumber(row.real_gddp_crore["2024-25"]),
    pct(change(row.real_gddp_crore["2024-25"], row.real_gddp_crore["2023-24"])),
    isVidarbhaDivision(row.division) ? "Vidarbha" : "Rest of Maharashtra",
  ]);

  const divisionTableRows: Cell[][] = divisionTotals.map((item) => [
    item.division,
    ...YEARS.map((financialYear) => formatNumber(item.real_gddp_crore[financialYear])),
    VIDARBHA_DIVISIONS.includes(item.division) ? "Vidarbha" : "Rest of Maharashtra",
  ]);

  const allDistrictNames = districts.map((row) => row.district_name);
  const districtA = districts.find((row) => row.district_name === firstDistrict);
  const districtB = districts.find((row) => row.district_name === secondDistrict);

  function downloadCSV() {
    if (!data) return;
    const rows: (string | number)[][] = [
      ["DISTRICT-LEVEL DATA · ₹ CRORE"],
      ["District", "Division", ...YEARS, "Growth 2024-25 (%)", "Region"],
      ...districts.map((row) => [
        row.district_name, row.division, ...YEARS.map((financialYear) => row.real_gddp_crore[financialYear]),
        change(row.real_gddp_crore["2024-25"], row.real_gddp_crore["2023-24"]).toFixed(2),
        isVidarbhaDivision(row.division) ? "Vidarbha" : "Rest of Maharashtra",
      ]),
      [],
      ["DIVISION TOTALS · SOURCE-PRINTED · ₹ CRORE"],
      ["Division", ...YEARS, "Region"],
      ...divisionTotals.map((item) => [
        item.division, ...YEARS.map((financialYear) => item.real_gddp_crore[financialYear]),
        VIDARBHA_DIVISIONS.includes(item.division) ? "Vidarbha" : "Rest of Maharashtra",
      ]),
      [],
      ["MAHARASHTRA TOTAL · CALCULATED FROM SIX PRINTED DIVISION TOTALS"],
      ["Maharashtra", ...YEARS.map((financialYear) => data.state_total.real_gddp_crore[financialYear])],
      ["Vidarbha", ...YEARS.map((financialYear) => sum(vidarbhaTotals.map((item) => item.real_gddp_crore[financialYear])))],
      ["Rest of Maharashtra", ...YEARS.map((financialYear) => sum(restDivisionTotals.map((item) => item.real_gddp_crore[financialYear])))],
    ];
    const csv = rows.map((row) => row.map((cell) => `"${String(cell ?? "").replace(/"/g, '""')}"`).join(",")).join("\n");
    const url = URL.createObjectURL(new Blob(["\ufeff" + csv], { type: "text/csv;charset=utf-8" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = "maharashtra-real-gddp-complete.csv";
    link.click();
    URL.revokeObjectURL(url);
  }

  function resetFilters() {
    setYear("2024-25");
    setDivision("All divisions");
    setQuery("");
    setMetric(METRICS[0]);
    setActiveTab("Overview");
    setFirstDistrict("Nagpur");
    setSecondDistrict("Pune");
  }

  if (error) return <main className="dp"><style>{CSS}</style><section className="dp-card"><p className="dp-empty">Unable to load Real GDDP data: {error}<br/>Check that the JSON file exists at {DATA_URL}.</p></section></main>;
  if (!data) return <main className="dp"><style>{CSS}</style><section className="dp-card"><p className="dp-empty">Loading Maharashtra Real GDDP data…</p></section></main>;

  return (
    <main className="dp">
      <style>{CSS}</style>
      <a className="dp-back" href="#/">← Back to VIA home</a>

      <header className="dp-hero">
        <div>
          <div className="dp-kicker">MAHARASHTRA · DISTRICT & DIVISION ECONOMY</div>
          <h1>Real GDDP</h1>
          <p>Explore district and division-level economic output across Maharashtra. Compare Vidarbha's 11 districts (Amravati + Nagpur divisions) with the rest of Maharashtra across four years at constant 2011–12 prices. All values are in ₹ crore.</p>
        </div>
        <div className="dp-period"><b>2021–25</b>MAHARASHTRA<br/>34 DISTRICTS · 6 DIVISIONS</div>
      </header>

      <div className="dp-controls">
        <Select label="Financial year" value={year} onChange={(value) => setYear(value as FinancialYear)} options={YEARS}/>
        <Select label="Division filter" value={division} onChange={setDivision} options={["All divisions", ...divisionTotals.map((item) => item.division)]}/>
        <Select label="Rank by" value={metric} onChange={setMetric} options={METRICS}/>
        <label>Find district<input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search district"/></label>
        <button className="dp-reset" onClick={resetFilters}>Reset filters</button>
        <button className="dp-reset" onClick={downloadCSV}>Download complete CSV</button>
      </div>

      <nav className="dp-section-tabs" aria-label="Real GDDP sections">
        {TABS.map((tab) => <button key={tab} className="dp-section-tab" aria-pressed={activeTab === tab} onClick={() => setActiveTab(tab)}>{tab}</button>)}
      </nav>

      <div className="dp-kpis">
        <Kpi label={`Maharashtra · ${year}`} value={currency(stateTotal)} detail="Calculated sum of the six source-printed division subtotals"/>
        <Kpi label={`Vidarbha · ${year}`} value={currency(vidarbhaTotal)} detail="Amravati Division + Nagpur Division · 11 districts"/>
        <Kpi label={`Rest of Maharashtra · ${year}`} value={currency(restTotal)} detail="Other four divisions · 23 districts"/>
        <Kpi label="Vidarbha share" value={pct(vidarbhaShare)} detail={`${pct(restShare)} is the rest-of-Maharashtra share`}/>
      </div>

      {activeTab === "Overview" && (
        <>
          <div className="dp-grid">
            <section className="dp-card">
              <div className="dp-card-head"><div><span className="dp-eyebrow">DIVISION RANKING</span><h2>Real GDDP by division</h2><p>Source-printed division totals for the selected financial year.</p></div><span className="dp-pill">{year}</span></div>
              <ValueBars items={[...divisionTotals].sort((a, b) => b.real_gddp_crore[year] - a.real_gddp_crore[year]).map((item) => ({ name: item.division.replace(" Division", ""), value: item.real_gddp_crore[year] }))}/>
            </section>
            <aside className="dp-callout">
              <span className="dp-eyebrow">REGIONAL COMPARISON</span>
              <h2>Vidarbha is {pct(vidarbhaShare)} of Maharashtra</h2>
              <p>Vidarbha is defined here as <strong>Amravati Division + Nagpur Division</strong>, covering the 11 Vidarbha districts.</p>
              <p>The remaining four divisions form <strong>Rest of Maharashtra</strong>. All regional totals use the source's printed division subtotals.</p>
            </aside>
          </div>

          <Contributions route="real-gddp" metric={null} />

          <section className="dp-card">
            <div className="dp-card-head"><div><span className="dp-eyebrow">REGIONAL SPLIT</span><h2>Vidarbha vs rest of Maharashtra</h2><p>Selected year: {year}. The regional split is based on the division totals, not a recomputed sum of district records.</p></div><span className="dp-pill">{year}</span></div>
            <RegionBreakdown year={year} divisionTotals={divisionTotals}/>
          </section>

          <section className="dp-card">
            <div className="dp-card-head"><div><span className="dp-eyebrow">FOUR-YEAR TREND</span><h2>How the regional economy changed</h2><p>Each year uses the same two-region grouping and source-printed division totals.</p></div></div>
            <div className="dp-region-grid">
              <div className="dp-region-card"><h3>Vidarbha · 11 districts</h3><ValueBars items={YEARS.map((financialYear) => ({name: financialYear, value: sum(vidarbhaTotals.map((item) => item.real_gddp_crore[financialYear]))}))}/></div>
              <div className="dp-region-card"><h3>Rest of Maharashtra</h3><ValueBars items={YEARS.map((financialYear) => ({name: financialYear, value: sum(restDivisionTotals.map((item) => item.real_gddp_crore[financialYear]))}))}/></div>
            </div>
            <div className="dp-mini-grid" style={{marginTop:14}}>
              <div className="dp-mini"><span>VIDARBHA · 4-YEAR CAGR</span><strong>{pct(cagr(vidarbhaTotal, sum(vidarbhaTotals.map((item) => item.real_gddp_crore["2021-22"])), 3))}</strong></div>
              <div className="dp-mini"><span>REST · 4-YEAR CAGR</span><strong>{pct(cagr(restTotal, sum(restDivisionTotals.map((item) => item.real_gddp_crore["2021-22"])), 3))}</strong></div>
              <div className="dp-mini"><span>VIDARBHA · YEARLY GROWTH</span><strong>{pct(vidarbhaGrowth)}</strong></div>
            </div>
          </section>
        </>
      )}

      {activeTab === "Division analysis" && (
        <>
          <section className="dp-card">
            <div className="dp-card-head"><div><span className="dp-eyebrow">ALL SIX DIVISIONS</span><h2>Division totals · all years</h2><p>Every year is displayed together. These are source-printed subtotal values from Annexure 3.9.</p></div><span className="dp-pill">₹ crore</span></div>
            <Table headers={["Division", "2021–22", "2022–23", "2023–24", "2024–25", "Region"]} rows={divisionTableRows}/>
            <p className="dp-note">Amravati and Nagpur divisions together represent Vidarbha. The other four divisions represent the rest of Maharashtra.</p>
          </section>
          <section className="dp-card">
            <div className="dp-card-head"><div><span className="dp-eyebrow">STATE SUMMARY</span><h2>Maharashtra total by year</h2><p>Calculated as the sum of all six printed division totals. It is not a separately printed state-total row in the source.</p></div></div>
            <Table headers={["Region", "2021–22", "2022–23", "2023–24", "2024–25"]} rows={[
              ["Maharashtra · six-division sum", ...YEARS.map((financialYear) => formatNumber(data.state_total.real_gddp_crore[financialYear]))],
              ["Vidarbha · Amravati + Nagpur", ...YEARS.map((financialYear) => formatNumber(sum(vidarbhaTotals.map((item) => item.real_gddp_crore[financialYear]))))],
              ["Rest of Maharashtra", ...YEARS.map((financialYear) => formatNumber(sum(restDivisionTotals.map((item) => item.real_gddp_crore[financialYear]))))],
            ]} highlightFirstColumn/>
          </section>
        </>
      )}

      {activeTab === "Vidarbha vs rest" && (
        <>
          <section className="dp-card">
            <div className="dp-card-head"><div><span className="dp-eyebrow">REGIONAL COMPARISON</span><h2>Vidarbha vs rest of Maharashtra</h2><p>Compare absolute GDDP, percentage share and growth for every financial year.</p></div><span className="dp-pill">2021–22 to 2024–25</span></div>
            <Table headers={["Region", "2021–22", "2022–23", "2023–24", "2024–25", "Share 2024–25"]} rows={[
              ["Vidarbha · 11 districts", ...YEARS.map((financialYear) => formatNumber(sum(vidarbhaTotals.map((item) => item.real_gddp_crore[financialYear])))), pct(sum(vidarbhaTotals.map((item) => item.real_gddp_crore["2024-25"])) / data.state_total.real_gddp_crore["2024-25"] * 100)],
              ["Rest of Maharashtra", ...YEARS.map((financialYear) => formatNumber(sum(restDivisionTotals.map((item) => item.real_gddp_crore[financialYear])))), pct(sum(restDivisionTotals.map((item) => item.real_gddp_crore["2024-25"])) / data.state_total.real_gddp_crore["2024-25"] * 100)],
              ["Maharashtra · six-division sum", ...YEARS.map((financialYear) => formatNumber(data.state_total.real_gddp_crore[financialYear])), "100.00%"],
            ]} highlightFirstColumn/>
            <p className="dp-note">The state and regional totals use the six division subtotals as printed in the Economic Survey. District row sums may differ due to rounding/revisions.</p>
          </section>
          <section className="dp-card">
            <div className="dp-card-head"><div><span className="dp-eyebrow">SHARE OVER TIME</span><h2>Vidarbha's share of Maharashtra</h2><p>See whether Vidarbha's contribution to the six-division total has increased or decreased.</p></div></div>
            <ValueBars format={pct} items={YEARS.map((financialYear) => {
              const regional = sum(vidarbhaTotals.map((item) => item.real_gddp_crore[financialYear]));
              return { name: financialYear, value: regional / data.state_total.real_gddp_crore[financialYear] * 100 };
            })}/>
          </section>
        </>
      )}

      {activeTab === "District explorer" && (
        <>
          <div className="dp-grid">
            <section className="dp-card">
              <div className="dp-card-head"><div><span className="dp-eyebrow">DISTRICT RANKING</span><h2>{metric} by district</h2><p>Ranking is based on all districts matching the selected division and search filters.</p></div><span className="dp-pill">{year}</span></div>
              {metric === "Yearly growth" && !previousYear
                ? <p className="dp-empty">Yearly growth is not available for 2021–22 because 2020–21 is not included.</p>
                : <Bars rows={filteredDistricts} value={districtMetric} label={(row) => row.district_name}
                    format={metric === "GDDP value" ? currency : pct} limit={34}/>}
            </section>
            <aside className="dp-callout">
              <span className="dp-eyebrow">CURRENT FILTER</span><h2>{division}</h2>
              <p><strong>{filteredDistricts.length}</strong> districts match the selected filters.</p>
              <p>Leading district: <strong>{leadingDistrict?.district_name ?? "—"}</strong></p>
              <p>{leadingDistrict ? currency(leadingDistrict.real_gddp_crore[year]) : "No matching record"} in {year}.</p>
            </aside>
          </div>
          <section className="dp-card">
            <div className="dp-card-head"><div><span className="dp-eyebrow">SOURCE DATA</span><h2>All 34 Maharashtra districts</h2><p>All four financial-year values are retained. Sort any column using its heading.</p></div><button className="dp-reset" onClick={downloadCSV}>Download complete CSV</button></div>
            <Table headers={["District", "Division", "2021–22", "2022–23", "2023–24", "2024–25", "Growth 2024–25", "Region"]} rows={districtTableRows}/>
          </section>
        </>
      )}

      {activeTab === "District comparison" && (
        <section className="dp-card">
          <div className="dp-card-head"><div><span className="dp-eyebrow">DISTRICT-TO-DISTRICT</span><h2>Compare any two Maharashtra districts</h2><p>Choose districts from any division and compare their four-year output trend.</p></div></div>
          <div className="dp-controls">
            <Select label="First district" value={firstDistrict} onChange={setFirstDistrict} options={allDistrictNames}/>
            <Select label="Second district" value={secondDistrict} onChange={setSecondDistrict} options={allDistrictNames}/>
          </div>
          <div className="dp-two">
            {[districtA, districtB].map((row, index) => row && (
              <div className="dp-region-card" key={`${row.district_name}-${index}`}>
                <span className="dp-eyebrow">{row.division}</span><h3>{row.district_name}</h3>
                <strong className="dp-region-value">{currency(row.real_gddp_crore[year])}</strong>
                <p>{year} · {isVidarbhaDivision(row.division) ? "Vidarbha" : "Rest of Maharashtra"}</p>
                <ValueBars items={YEARS.map((financialYear) => ({name: financialYear, value: row.real_gddp_crore[financialYear]}))}/>
                <p className="dp-note">2021–22 to 2024–25 change: <strong>{pct(change(row.real_gddp_crore["2024-25"], row.real_gddp_crore["2021-22"]))}</strong></p>
              </div>
            ))}
          </div>
          <p className="dp-note">Each district card uses its own bar scale. Compare the displayed values and percentage changes rather than comparing bar lengths across cards.</p>
        </section>
      )}

      <footer className="dp-foot">
        Source: {data.metadata.source_document}, {data.metadata.source}, Annexure {data.metadata.annexure}, printed page {data.metadata.printed_page}. Unit: ₹ crore. Price basis: {data.metadata.price_basis}. District records and division subtotals are retained separately. Vidarbha = Amravati Division + Nagpur Division. Rest of Maharashtra = the other four divisions. The Maharashtra total is a calculated sum of six source-printed division subtotals because the source page does not print a separate state-total row.
      </footer>
    </main>
  );
}

function isVidarbhaDivision(division: string) {
  return VIDARBHA_DIVISIONS.includes(division);
}
