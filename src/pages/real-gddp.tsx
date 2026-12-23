import { useEffect, useMemo, useState } from "react";
import type { CSSProperties } from "react";
import { isVidarbhaDistrict } from "../vidarbha";

type FinancialYear = "2022-23" | "2023-24" | "2024-25";

type GDDPRecord = {
  sr_no: number;
  district_name: string;
  division: string;
  real_gddp_crore: Record<FinancialYear, number>;
};

type GDDPDataset = {
  metadata: {
    dataset_title: string;
    source_document: string;
    source_organization: string;
    annexure: string;
    printed_page: number;
    unit: string;
    price_basis: string;
    estimate_status?: Record<FinancialYear, string>;
    methodology_note: string;
  };
  districts: GDDPRecord[];
};

const DATA_URL = "/data/via/maharashtra_real_gddp_2022_23_to_2024_25.json";

const YEARS: FinancialYear[] = ["2022-23", "2023-24", "2024-25"];

const CSS = String.raw`
.dp .dp-bar-value{font-size:14px;font-weight:700}
.dp-two{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,320px),1fr));gap:18px}
.dp-sort{background:none;border:0;padding:0;font:inherit;color:inherit;font-weight:700;cursor:pointer;white-space:nowrap}
.dp-card+.dp-card{margin-top:14px}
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
  margin: 4px 0 18px;
  color: #5e796d;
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
  border-bottom: 1px solid #dfe8e1;
}
.dp-kicker {
  color: #168071;
  font-size: 13px;
  font-weight: 850;
  letter-spacing: 0.16em;
  text-transform: uppercase;
}
.dp h1 {
  margin: 9px 0;
  color: #173e39;
  font:
    800 clamp(42px, 5.8vw, 72px) / 0.94 Impact,
    "Arial Narrow",
    sans-serif;
  letter-spacing: -0.02em;
}
.dp-hero p {
  max-width: 760px;
  margin: 0;
  color: #64776d;
  font-size: 16px;
  line-height: 1.7;
}
.dp-period {
  min-width: 150px;
  color: #809087;
  font-size: 13px;
  line-height: 1.5;
  text-align: right;
}
.dp-period b {
  display: block;
  margin-bottom: 5px;
  color: #167c70;
  font:
    800 26px/1.1 Impact,
    "Arial Narrow",
    sans-serif;
}
.dp-controls {
  display: flex;
  align-items: flex-end;
  flex-wrap: wrap;
  gap: 10px;
  margin: 15px 0;
  padding: 13px;
  border: 1px solid #dfe8e1;
  border-radius: 13px;
  background: #fff;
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
  padding: 9px 10px;
  border: 1px solid #dce5de;
  border-radius: 8px;
  background: #fbfcfa;
  color: #29483e;
  font-size: 14px;
}
.dp-reset {
  margin-left: auto;
  padding: 9px 12px;
  border: 1px solid #d5e1d9;
  border-radius: 8px;
  background: #f4f8f5;
  color: #34584b;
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
  border: 1px solid #dfe8e1;
  border-radius: 15px;
  background: #fff;
  box-shadow: 0 5px 20px #183b3006;
}
.dp-kpi span {
  display: block;
  color: #718279;
  font-size: 13px;
  font-weight: 750;
}
.dp-kpi strong {
  display: block;
  overflow: hidden;
  margin: 8px 0 5px;
  color: #173f39;
  font:
    800 clamp(22px, 2.4vw, 32px) / 1.1 Impact,
    "Arial Narrow",
    sans-serif;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.dp-kpi small {
  color: #8b9991;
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
  color: #173e39;
  font:
    800 26px/1 Impact,
    "Arial Narrow",
    sans-serif;
}
.dp-card-head p {
  max-width: 650px;
  margin: 0;
  color: #78877f;
  font-size: 14px;
  line-height: 1.5;
}
.dp-eyebrow {
  color: #168071;
  font-size: 13px;
  font-weight: 850;
  letter-spacing: 0.15em;
  text-transform: uppercase;
}
.dp-pill {
  display: inline-block;
  padding: 5px 9px;
  border: 1px solid #dce7df;
  border-radius: 99px;
  background: #edf4ef;
  color: #5d7569;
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
  background: #edf2ee;
}
.dp-track i {
  display: block;
  height: 100%;
  border-radius: 99px;
  background: linear-gradient(90deg, #167c70, #75ad91);
}
.dp-bar-value {
  color: #496157;
  font:
    500 9px "Geist Mono",
    monospace;
  text-align: right;
  white-space: nowrap;
}
.dp-callout {
  padding: 20px;
  border-radius: 15px;
  background: #173f39;
  color: #fff;
}
.dp-callout .dp-eyebrow {
  color: #a8d2c4;
}
.dp-callout h2 {
  margin: 10px 0;
  color: #fff;
  font:
    800 30px/1 Impact,
    "Arial Narrow",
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
  padding: 10px 9px;
  background: #edf4ef;
  color: #4e675a;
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
  border-top: 1px solid #edf1ee;
  color: #4a6156;
  text-align: right;
}
.dp td:first-child {
  color: #1c4238;
  font-weight: 750;
}
.dp tr:hover td {
  background: #f7faf7;
}
.dp-note {
  margin: 12px 0 0;
  color: #829188;
  font-size: 13px;
  line-height: 1.65;
}
.dp-foot {
  margin-top: 18px;
  padding-top: 12px;
  border-top: 1px solid #dfe8e1;
  color: #87958d;
  font-size: 13px;
  line-height: 1.6;
}
.dp-empty {
  padding: 28px;
  color: #829188;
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
`;

function useJSON<T>(url: string) {
  const [data, setData] = useState<T | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    fetch(url, { signal: controller.signal })
      .then((response) => {
        if (!response.ok) {
          throw new Error(`Unable to load dataset (${response.status})`);
        }

        return response.json() as Promise<T>;
      })
      .then(setData)
      .catch((fetchError: unknown) => {
        if (!controller.signal.aborted) {
          setError(
            fetchError instanceof Error ? fetchError.message : "Unable to load dataset",
          );
        }
      });

    return () => controller.abort();
  }, [url]);

  return { data, error };
}

const formatNumber = (value: number, decimals = 0) => {
  if (!Number.isFinite(value)) {
    return "—";
  }

  return value.toLocaleString("en-IN", {
    maximumFractionDigits: decimals,
    minimumFractionDigits: decimals,
  });
};

const sum = (values: number[]) =>
  values.filter(Number.isFinite).reduce((total, value) => total + value, 0);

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
  ordered,
  rows,
  value,
  label,
  limit = 11,
  format = (v: number) => `₹${formatNumber(v)} cr`,
}: {
  format?: (v: number) => string;
  ordered?: boolean;
  rows: GDDPRecord[];
  value: (row: GDDPRecord) => number;
  label: (row: GDDPRecord) => string;
  limit?: number;
}) {
  const sortedRows = [...rows]
    .filter((row) => Number.isFinite(value(row)))
    .sort((a, b) => (ordered ? 0 : value(b) - value(a)))
    .slice(0, limit);

  const maxValue = Math.max(1, ...sortedRows.map(value));

  return (
    <div className="dp-bars">
      {sortedRows.map((row, index) => {
        const percentage = Math.max(0, (value(row) / maxValue) * 100);

        return (
          <div className="dp-bar" key={`${label(row)}-${index}`}>
            <span className="dp-bar-name" title={label(row)}>
              {label(row)}
            </span>

            <span className="dp-track">
              <i
                style={
                  {
                    width: `${percentage}%`,
                  } as CSSProperties
                }
              />
            </span>

            <span className="dp-bar-value">{format(value(row))}</span>
          </div>
        );
      })}
    </div>
  );
}

const METRICS = ["GDDP value", "Yearly growth", "2-year CAGR", "Share of Vidarbha"];

const pct = (v: number) => (Number.isFinite(v) ? `${formatNumber(v, 2)}%` : "—");

const change = (now: number, before: number) => (before > 0 ? (now / before - 1) * 100 : NaN);

const cagr = (row: GDDPRecord) =>
  (Math.sqrt(row.real_gddp_crore["2024-25"] / row.real_gddp_crore["2022-23"]) - 1) * 100;

type Cell = string | number;

function Table({ headers, rows }: { headers: string[]; rows: Cell[][] }) {
  const [sort, setSort] = useState({ col: 4, dir: -1 });
  const sorted = [...rows].sort((a, b) => {
    const x = a[sort.col], y = b[sort.col];
    return sort.dir * (typeof x === "number" && typeof y === "number" ? x - y : String(x).localeCompare(String(y)));
  });
  const show = (v: Cell, i: number) =>
    typeof v !== "number" ? v : i >= 5 && i <= 6 ? pct(v) : i === 7 ? (v > 0 ? `▲ ${v}` : v < 0 ? `▼ ${-v}` : "—") : formatNumber(v);

  return (
    <div className="dp-table-wrap">
      <table>
        <thead>
          <tr>
            {headers.map((header, i) => (
              <th key={header} aria-sort={sort.col === i ? (sort.dir > 0 ? "ascending" : "descending") : undefined}>
                <button className="dp-sort" onClick={() => setSort({ col: i, dir: sort.col === i ? -sort.dir : -1 })}>
                  {header} {sort.col === i ? (sort.dir > 0 ? "↑" : "↓") : ""}
                </button>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {sorted.map((row) => (
            <tr key={row[0]}>
              {row.map((v, i) => (
                <td key={i}>{show(v, i)}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Compare({ rows }: { rows: GDDPRecord[] }) {
  const [first, setFirst] = useState("Nagpur");
  const [second, setSecond] = useState("Amravati");
  const names = rows.map((row) => row.district_name);
  const picked = [first, second].map((name) => rows.find((row) => row.district_name === name));

  return (
    <section className="dp-card">
      <h2>Compare two districts</h2>
      <div className="dp-controls">
        <Select label="First district" value={first} onChange={setFirst} options={names} />
        <Select label="Second district" value={second} onChange={setSecond} options={names} />
      </div>
      <div className="dp-two">
        {picked.map(
          (row, i) =>
            row && (
              <div key={i}>
                <h3>{row.district_name}</h3>
                <p>2-year CAGR: {pct(cagr(row))}</p>
                <Bars
                  ordered
                  rows={YEARS.map((y) => ({ ...row, district_name: y, real_gddp_crore: { ...row.real_gddp_crore, "2024-25": row.real_gddp_crore[y] } }))}
                  value={(r) => r.real_gddp_crore["2024-25"]}
                  label={(r) => r.district_name}
                />
              </div>
            ),
        )}
      </div>
      <p className="dp-note">Each chart has its own scale; compare the printed values, not bar lengths.</p>
    </section>
  );
}

function Divisions({ rows, year }: { rows: GDDPRecord[]; year: FinancialYear }) {
  const all = sum(rows.map((row) => row.real_gddp_crore[year]));
  return (
    <section className="dp-card">
      <h2>Division breakdown · {year}</h2>
      <div className="dp-two">
        {Array.from(new Set(rows.map((row) => row.division))).map((name) => {
          const group = rows.filter((row) => row.division === name);
          const value = sum(group.map((row) => row.real_gddp_crore[year]));
          return (
            <Kpi
              key={name}
              label={name}
              value={`₹${formatNumber(value)} cr`}
              detail={`${pct((value / all) * 100)} of the 11-district sum · ${group.length} districts`}
            />
          );
        })}
      </div>
    </section>
  );
}

function Header({ title, description }: { title: string; description: string }) {
  return (
    <>
      <a className="dp-back" href="#/">
        ← Back to VIA home
      </a>

      <header className="dp-hero">
        <div>
          <div className="dp-kicker">VIDARBHA DISTRICT OUTPUT · CONSTANT PRICES</div>

          <h1>{title}</h1>
          <p>{description}</p>
        </div>

        <div className="dp-period">
          <b>2022–25</b>
          VIDARBHA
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
  onChange: (value: string) => void;
  options: string[];
}) {
  return (
    <label>
      {label}

      <select value={value} onChange={(event) => onChange(event.target.value)}>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </label>
  );
}

export default function RealGDDP() {
  const { data, error } = useJSON<GDDPDataset>(DATA_URL);

  const [year, setYear] = useState<FinancialYear>("2024-25");
  const [division, setDivision] = useState("All divisions");
  const [query, setQuery] = useState("");
  const [metric, setMetric] = useState(METRICS[0]);

  const rows = useMemo(
    () => (data?.districts ?? []).filter((row) => isVidarbhaDistrict(row.district_name)),
    [data],
  );

  const divisions = useMemo(
    () => [
      "All divisions",
      ...Array.from(new Set(rows.map((row) => row.division))).sort(),
    ],
    [rows],
  );

  const filteredRows = useMemo(
    () =>
      rows.filter((row) => {
        const matchesDivision = division === "All divisions" || row.division === division;

        const matchesDistrict = row.district_name
          .toLowerCase()
          .includes(query.toLowerCase());

        return matchesDivision && matchesDistrict;
      }),
    [rows, division, query],
  );

  const total = sum(filteredRows.map((row) => row.real_gddp_crore[year]));

  const previousYear: FinancialYear | null =
    year === "2024-25" ? "2023-24" : year === "2023-24" ? "2022-23" : null;

  const previousTotal = previousYear
    ? sum(filteredRows.map((row) => row.real_gddp_crore[previousYear]))
    : NaN;

  const growth = previousTotal > 0 ? (total / previousTotal - 1) * 100 : NaN;

  const leadingDistrict = [...filteredRows].sort(
    (a, b) => b.real_gddp_crore[year] - a.real_gddp_crore[year],
  )[0];

  const metricValue = (row: GDDPRecord) => {
    if (metric === "Yearly growth")
      return previousYear ? change(row.real_gddp_crore[year], row.real_gddp_crore[previousYear]) : NaN;
    if (metric === "2-year CAGR") return cagr(row);
    if (metric === "Share of Vidarbha")
      return (row.real_gddp_crore[year] / sum(rows.map((r) => r.real_gddp_crore[year]))) * 100;
    return row.real_gddp_crore[year];
  };

  const rank = (row: GDDPRecord, y: FinancialYear) =>
    1 + rows.filter((r) => r.real_gddp_crore[y] > row.real_gddp_crore[y]).length;

  const tableRows: Cell[][] = filteredRows.map((row) => [
    row.district_name,
    row.division,
    row.real_gddp_crore["2022-23"],
    row.real_gddp_crore["2023-24"],
    row.real_gddp_crore["2024-25"],
    change(row.real_gddp_crore["2024-25"], row.real_gddp_crore["2023-24"]),
    cagr(row),
    rank(row, "2022-23") - rank(row, "2024-25"),
  ]);

  const headers = ["District", "Division", "2022–23 · ₹ cr", "2023–24 · ₹ cr", "2024–25 · ₹ cr", "Growth 2024–25", "2-year CAGR", "Rank change"];

  const downloadCSV = () => {
    const lines = [headers, ...tableRows.map((r) => r.map((v, i) => (i === 5 || i === 6 ? Number(v).toFixed(2) : v)))];
    const csv = lines.map((r) => r.map((v) => `"${v}"`).join(",")).join("\n");
    const link = document.createElement("a");
    link.href = URL.createObjectURL(new Blob(["\ufeff" + csv], { type: "text/csv;charset=utf-8" }));
    link.download = "vidarbha-real-gddp.csv";
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 1000);
  };

  const resetFilters = () => {
    setYear("2024-25");
    setDivision("All divisions");
    setQuery("");
    setMetric(METRICS[0]);
  };

  return (
    <main className="dp">
      <style>{CSS}</style>

      <Header
        title="Real GDDP"
        description="Explore Real Gross District Domestic Product across Vidarbha's 11 districts. Compare 2022–23, 2023–24 and 2024–25 at constant 2011–12 prices. All values are in ₹ crore."
      />

      <div className="dp-controls">
        <Select
          label="Financial year"
          value={year}
          onChange={(value) => setYear(value as FinancialYear)}
          options={YEARS}
        />

        <Select
          label="Division"
          value={division}
          onChange={setDivision}
          options={divisions}
        />

        <Select label="Rank by" value={metric} onChange={setMetric} options={METRICS} />

        <label>
          Find district
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search district"
          />
        </label>

        <button className="dp-reset" onClick={resetFilters}>
          Reset filters
        </button>
      </div>

      {error && (
        <section className="dp-card">
          <p className="dp-empty">Unable to load Real GDDP data: {error}</p>
        </section>
      )}

      {!error && !data && (
        <section className="dp-card">
          <p className="dp-empty">Loading Vidarbha GDDP data…</p>
        </section>
      )}

      {data && (
        <>
          <div className="dp-kpis">
            <Kpi
              label="Districts shown"
              value={formatNumber(filteredRows.length)}
              detail="Vidarbha district records in current filter"
            />

            <Kpi
              label={`Combined listed GDDP · ${year}`}
              value={`₹${formatNumber(total)} cr`}
              detail="Sum of displayed district rows; not a separately reported regional total"
            />

            <Kpi
              label="Leading district"
              value={leadingDistrict?.district_name ?? "—"}
              detail={
                leadingDistrict
                  ? `₹${formatNumber(leadingDistrict.real_gddp_crore[year])} crore`
                  : "No matching record"
              }
            />

            <Kpi
              label="Change vs previous year"
              value={Number.isFinite(growth) ? `${formatNumber(growth, 2)}%` : "—"}
              detail={
                previousYear
                  ? `Calculated from displayed districts · ${previousYear}`
                  : "No earlier year in supplied series"
              }
            />
          </div>

          <div className="dp-grid">
            <section className="dp-card">
              <div className="dp-card-head">
                <div>
                  <span className="dp-eyebrow">DISTRICT RANKING</span>

                  <h2>{metric} by district</h2>

                  <p>
                    {metric === "2-year CAGR"
                      ? "Compound annual growth, 2022–23 to 2024–25."
                      : "Ranked for the selected financial year."}
                  </p>
                </div>

                <span className="dp-pill">{year}</span>
              </div>

              {filteredRows.length > 0 && !(metric === "Yearly growth" && !previousYear) ? (
                <Bars
                  rows={filteredRows}
                  value={metricValue}
                  format={metric === METRICS[0] ? undefined : pct}
                  label={(row) => row.district_name}
                />
              ) : (
                <p className="dp-empty">No values for these filters. Yearly growth needs 2023–24 or 2024–25.</p>
              )}
            </section>

            <aside className="dp-callout">
              <span className="dp-eyebrow">HOW TO READ THIS SERIES</span>

              <h2>Constant-price output</h2>

              <p>
                Real GDDP is measured at constant 2011–12 prices. This helps compare
                changes in output after removing the effect of price changes.
              </p>

              <p>
                The year-on-year change shown here is calculated from the district rows
                currently displayed. It is not a nominal growth rate.
              </p>

              {data.metadata.estimate_status?.[year] && (
                <p>
                  <strong>Estimate status:</strong> {data.metadata.estimate_status[year]}.
                </p>
              )}
            </aside>
          </div>

          <Compare rows={rows} />

          <Divisions rows={rows} year={year} />

          <section className="dp-card">
            <div className="dp-card-head">
              <div>
                <span className="dp-eyebrow">SOURCE DATA</span>

                <h2>Vidarbha district comparison</h2>

                <p>
                  All three source years remain visible. Click a column heading to sort.
                </p>
              </div>

              <button className="dp-reset" onClick={downloadCSV} disabled={!tableRows.length}>
                Download CSV ({filteredRows.length} of 11)
              </button>
            </div>

            {tableRows.length > 0 ? (
              <Table headers={headers} rows={tableRows} />
            ) : (
              <p className="dp-empty">No districts match the selected filters.</p>
            )}

            <p className="dp-note">
              Source: {data.metadata.source_document}, Annexure {data.metadata.annexure}, printed
              page {data.metadata.printed_page}. Unit: ₹ crore. Price basis: {data.metadata.price_basis}.
              Growth, CAGR, share and rank are calculated on this page. Rank change compares 2024–25
              with 2022–23 among the 11 districts.
            </p>
          </section>

          <div className="dp-foot">
            Dataset: Vidarbha Real Gross District Domestic Product · 11 districts ·
            2022–23 to 2024–25 · Economic Survey of Maharashtra 2025–26, Annexure 3.9.
          </div>
        </>
      )}
    </main>
  );
}