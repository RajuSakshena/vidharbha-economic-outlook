import { useEffect, useMemo, useState } from "react";
import { VIDARBHA_DISTRICTS } from "../vidarbha";

type BaseKey = "micro" | "small" | "medium" | "mfg" | "svc";
type MetricKey = "total" | BaseKey | "microShare" | "smallShare" | "mediumShare" | "mfgShare" | "svcShare" | "serviceRatio";
type Row = {
  id: string;
  name: string;
  micro: number;
  small: number;
  medium: number;
  total: number;
  mfg: number;
  svc: number;
};
type Aggregate = Omit<Row, "id" | "name">;

const DATA_FILES = {
  registration: "uam_msme",
  activity: "uam_msme_manufacturing_and_service_unit",
};

const COLORS = {
  ink: "light-dark(#17231f,#eef2f8)",
  muted: "light-dark(#68756e,#b8c4d8)",
  line: "light-dark(#dce5de,#2a3449)",
  paper: "light-dark(#ffffff,#171d29)",
  canvas: "light-dark(#f3f6f1,#202839)",
  green: "light-dark(#267663,#61efce)",
  blue: "light-dark(#4269b2,#6193ef)",
  amber: "light-dark(#c48a18,#efbf61)",
  red: "light-dark(#b75b4b,#ef7661)",
  paleGreen: "light-dark(#eaf3ee,#202839)",
  paleBlue: "light-dark(#edf1fa,#202839)",
};

const number = (value: number) => Math.round(value).toLocaleString("en-IN");
const percent = (value: number, digits = 1) => `${value.toFixed(digits)}%`;
const ratio = (value: number) => value.toFixed(2);
const divide = (a: number, b: number) => (b ? a / b : 0);
const cleanName = (value: string) =>
  value.trim().replace(/NAN DED/gi, "NANDED").replace(/\s+/g, " ");

const VIDARBHA = new Set(VIDARBHA_DISTRICTS.map((name) => name.toUpperCase()));

function aggregate(rows: Row[]): Aggregate {
  return rows.reduce<Aggregate>(
    (sum, row) => ({
      micro: sum.micro + row.micro,
      small: sum.small + row.small,
      medium: sum.medium + row.medium,
      total: sum.total + row.total,
      mfg: sum.mfg + row.mfg,
      svc: sum.svc + row.svc,
    }),
    { micro: 0, small: 0, medium: 0, total: 0, mfg: 0, svc: 0 },
  );
}

function valueOf(row: Aggregate | Row, key: MetricKey): number {
  switch (key) {
    case "total": return row.total;
    case "micro": return row.micro;
    case "small": return row.small;
    case "medium": return row.medium;
    case "mfg": return row.mfg;
    case "svc": return row.svc;
    case "microShare": return divide(row.micro, row.total) * 100;
    case "smallShare": return divide(row.small, row.total) * 100;
    case "mediumShare": return divide(row.medium, row.total) * 100;
    case "mfgShare": return divide(row.mfg, row.total) * 100;
    case "svcShare": return divide(row.svc, row.total) * 100;
    case "serviceRatio": return divide(row.svc, row.mfg);
  }
}

const METRICS: { key: MetricKey; label: string; group: string; format: "count" | "share" | "ratio"; help: string }[] = [
  { key: "total", label: "Total registrations", group: "Registrations", format: "count", help: "Micro + Small + Medium registrations" },
  { key: "micro", label: "Micro enterprises", group: "Registrations", format: "count", help: "Registered micro enterprises" },
  { key: "small", label: "Small enterprises", group: "Registrations", format: "count", help: "Registered small enterprises" },
  { key: "medium", label: "Medium enterprises", group: "Registrations", format: "count", help: "Registered medium enterprises" },
  { key: "mfg", label: "Manufacturing units", group: "Business activity", format: "count", help: "Units classified as manufacturing" },
  { key: "svc", label: "Service units", group: "Business activity", format: "count", help: "Units classified as services" },
  { key: "microShare", label: "Micro share", group: "Enterprise mix", format: "share", help: "Micro registrations as a share of total" },
  { key: "smallShare", label: "Small share", group: "Enterprise mix", format: "share", help: "Small registrations as a share of total" },
  { key: "mediumShare", label: "Medium share", group: "Enterprise mix", format: "share", help: "Medium registrations as a share of total" },
  { key: "mfgShare", label: "Manufacturing share", group: "Business activity", format: "share", help: "Manufacturing units as a share of manufacturing + service units" },
  { key: "svcShare", label: "Service share", group: "Business activity", format: "share", help: "Service units as a share of manufacturing + service units" },
  { key: "serviceRatio", label: "Service / manufacturing", group: "Business activity", format: "ratio", help: "Number of service units per manufacturing unit" },
];

function formatMetric(key: MetricKey, value: number) {
  const metric = METRICS.find((item) => item.key === key)!;
  if (metric.format === "count") return number(value);
  if (metric.format === "share") return percent(value, 1);
  return ratio(value);
}

const CSS = String.raw`
.ms-page{max-width:1280px;margin:0 auto;padding:34px 24px 72px;color:${COLORS.ink};font-family:"IBM Plex Sans",Inter,system-ui,sans-serif}
.ms-page *{box-sizing:border-box}
.ms-page h1,.ms-page h2,.ms-page h3,.ms-page p{margin-top:0}
.ms-page h1{font:800 clamp(34px,5vw,58px)/1.02 "Bricolage Grotesque",Inter,sans-serif;letter-spacing:-.035em;margin:8px 0 12px}
.ms-page h2{font:750 23px/1.2 "Bricolage Grotesque",Inter,sans-serif;letter-spacing:-.02em;margin:0 0 7px}
.ms-page h3{font-size:16px;margin:0 0 5px}
.ms-kicker{font-size:11px;letter-spacing:.14em;text-transform:uppercase;font-weight:800;color:${COLORS.green}}
.ms-intro{max-width:760px;color:${COLORS.muted};font-size:15px;line-height:1.65;margin-bottom:0}
.ms-meta{display:flex;gap:8px;flex-wrap:wrap;margin-top:18px}
.ms-chip{border:1px solid ${COLORS.line};background:light-dark(#fff,#171d29);border-radius:999px;padding:6px 11px;font-size:11px;color:${COLORS.muted};font-weight:650}
.ms-section{margin-top:34px}
.ms-section-head{display:flex;align-items:end;justify-content:space-between;gap:16px;margin-bottom:13px}
.ms-section-note{font-size:12px;color:${COLORS.muted};line-height:1.5;max-width:560px;margin:0}
.ms-panel{background:${COLORS.paper};border:1px solid ${COLORS.line};border-radius:16px;padding:18px;min-width:0}
.ms-story{display:grid;grid-template-columns:minmax(0,1.45fr) minmax(220px,.8fr);gap:14px;margin-top:25px}
.ms-story-main{background:transparent;border:1px solid light-dark(#d7e5db,#2a3449);border-radius:16px;padding:20px}
.ms-story-main strong{display:block;font:800 clamp(25px,3vw,36px)/1.12 "Bricolage Grotesque",Inter,sans-serif;letter-spacing:-.03em;margin:8px 0}
.ms-story-main p,.ms-story-side p{font-size:13px;line-height:1.6;color:${COLORS.muted};margin:0}
.ms-story-side{border:1px solid ${COLORS.line};border-radius:16px;background:light-dark(#fff,#171d29);padding:18px}
.ms-story-side b{display:block;font-size:27px;letter-spacing:-.03em;margin:7px 0}
.ms-comparison{display:grid;grid-template-columns:1fr 1fr;gap:14px}
.ms-region{border:1px solid ${COLORS.line};border-radius:14px;padding:16px;background:light-dark(#fff,#171d29);min-width:0}
.ms-region-head{display:flex;justify-content:space-between;gap:10px;align-items:center;margin-bottom:14px}
.ms-region-head span{font-size:11px;color:${COLORS.muted}}
.ms-region-head strong{font-size:18px}
.ms-measure{padding:11px 0;border-top:1px solid light-dark(#edf1ed,#2a3449)}
.ms-measure-top{display:flex;justify-content:space-between;align-items:baseline;gap:12px;font-size:12px}
.ms-measure-top b{font-size:15px;font-weight:800;font-variant-numeric:tabular-nums}
.ms-track{height:7px;border-radius:99px;background:light-dark(#edf1ed,#202839);overflow:hidden;margin-top:7px}
.ms-track i{display:block;height:100%;border-radius:99px}
.ms-compare-foot{font-size:11px;color:${COLORS.muted};margin-top:10px;line-height:1.5}
.ms-control{display:flex;gap:10px;align-items:center;flex-wrap:wrap}
.ms-select{border:1px solid light-dark(#cbd8ce,#2a3449);background:light-dark(#fff,#171d29);color:${COLORS.ink};border-radius:9px;padding:9px 12px;font-size:13px;font-weight:650;min-width:180px}
.ms-tabs{display:flex;flex-wrap:wrap;gap:6px}
.ms-tabs button{border:1px solid ${COLORS.line};background:light-dark(#fff,#171d29);color:${COLORS.muted};border-radius:8px;padding:8px 11px;font-size:12px;font-weight:700}
.ms-tabs button[aria-pressed=true]{background:${COLORS.ink};border-color:${COLORS.ink};color:#fff}
.ms-district-layout{display:grid;grid-template-columns:minmax(0,1.2fr) minmax(280px,.8fr);gap:14px}
.ms-rank-list{display:grid;gap:3px}
.ms-rank-row{display:grid;grid-template-columns:26px minmax(90px,130px) minmax(70px,1fr) 90px;align-items:center;gap:10px;padding:9px 7px;border-radius:9px;border:0;background:transparent;text-align:left;color:inherit;width:100%}
.ms-rank-row:hover,.ms-rank-row[aria-pressed=true]{background:light-dark(#f0f5f0,#202839)}
.ms-rank-num{font-size:11px;color:${COLORS.muted};font-variant-numeric:tabular-nums}
.ms-rank-name{font-size:12px;font-weight:700}
.ms-rank-value{text-align:right;font-size:12px;font-weight:800;font-variant-numeric:tabular-nums}
.ms-rank-track{height:7px;background:light-dark(#edf1ed,#202839);border-radius:99px;overflow:hidden}
.ms-rank-track i{display:block;height:100%;background:${COLORS.green};border-radius:99px}
.ms-reference{font-size:11px;color:${COLORS.muted};margin-top:12px;line-height:1.5}
.ms-profile{background:light-dark(#f8faf7,#171d29);border:1px solid ${COLORS.line};border-radius:14px;padding:17px}
.ms-profile-top{display:flex;justify-content:space-between;align-items:start;gap:10px}
.ms-profile-top strong{font:800 24px "Bricolage Grotesque",Inter,sans-serif}
.ms-rank-pill{font-size:10px;font-weight:800;background:${COLORS.paleGreen};color:${COLORS.green};padding:6px 9px;border-radius:99px;white-space:nowrap}
.ms-profile-value{font:800 38px/1 "Bricolage Grotesque",Inter,sans-serif;letter-spacing:-.04em;margin:18px 0 6px}
.ms-profile-sub{font-size:11px;color:${COLORS.muted};line-height:1.5}
.ms-delta{font-size:12px;font-weight:800;margin-top:12px}
.ms-up{color:${COLORS.green}}.ms-down{color:${COLORS.red}}
.ms-profile-line{display:flex;justify-content:space-between;gap:8px;padding:9px 0;border-top:1px solid ${COLORS.line};font-size:12px}
.ms-profile-line span{color:${COLORS.muted}}
.ms-table-wrap{overflow:auto;border:1px solid ${COLORS.line};border-radius:14px;background:light-dark(#fff,#171d29)}
.ms-table{width:100%;border-collapse:collapse;min-width:650px;font-size:12px}
.ms-table th,.ms-table td{padding:11px 13px;border-bottom:1px solid light-dark(#edf1ed,#2a3449);text-align:right;white-space:nowrap}
.ms-table th:first-child,.ms-table td:first-child{text-align:left}
.ms-table th{background:light-dark(#f7f9f6,#171d29);color:${COLORS.muted};font-size:10px;text-transform:uppercase;letter-spacing:.06em}
.ms-table tr:last-child td{border-bottom:0}
.ms-table tr.is-selected td{background:light-dark(#f0f5f0,#202839);font-weight:750}
.ms-sort{border:0;background:none;color:inherit;font:inherit;padding:0;cursor:pointer}
.ms-insights{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}
.ms-insight{border:1px solid ${COLORS.line};border-radius:13px;padding:15px;background:light-dark(#fff,#171d29)}
.ms-insight small{display:block;text-transform:uppercase;letter-spacing:.08em;font-size:9px;color:${COLORS.green};font-weight:800}
.ms-insight strong{display:block;font-size:17px;line-height:1.3;margin:8px 0}
.ms-insight p{font-size:11px;line-height:1.55;color:${COLORS.muted};margin:0}
.ms-note{font-size:11px;color:${COLORS.muted};line-height:1.6;margin-top:12px}
.ms-empty{padding:24px;color:${COLORS.muted};font-size:13px}
@media(max-width:800px){.ms-page{padding:25px 15px 55px}.ms-story,.ms-district-layout{grid-template-columns:1fr}.ms-comparison{grid-template-columns:1fr}.ms-insights{grid-template-columns:1fr}.ms-section-head{align-items:start;flex-direction:column}}
@media(max-width:520px){.ms-page h1{font-size:36px}.ms-panel{padding:13px}.ms-rank-row{grid-template-columns:22px 92px minmax(35px,1fr) 75px;gap:7px}.ms-rank-name,.ms-rank-value{font-size:11px}}
`;

export default function Page() {
  const [rows, setRows] = useState<Row[]>([]);
  const [error, setError] = useState("");
  const [selectedDistrict, setSelectedDistrict] = useState("NAGPUR");
  const [metricKey, setMetricKey] = useState<MetricKey>("total");
  const [sortKey, setSortKey] = useState<MetricKey>("total");
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("desc");

  useEffect(() => {
    const load = async (file: string) => {
      const response = await fetch(`${import.meta.env.BASE_URL}data/via/${file}.json`);
      if (!response.ok) throw new Error(`${file}: HTTP ${response.status}`);
      return response.json();
    };

    const isMaharashtra = (row: any) =>
      String(row.StateName ?? "").trim().toUpperCase() === "MAHARASHTRA";

    Promise.all([load(DATA_FILES.registration), load(DATA_FILES.activity)])
      .then(([registration, activity]) => {
        const activityById = new Map(
          activity.data.filter(isMaharashtra).map((row: any) => [
            String(row.DISTRICT_ID),
            row,
          ]),
        );

        const nextRows: Row[] = registration.data
          .filter(isMaharashtra)
          .map((row: any) => {
            const activityRow = activityById.get(String(row.DISTRICT_ID)) as any;
            const micro = Number(row.TotalNoOf_Micro) || 0;
            const small = Number(row.TotalNoOf_Small) || 0;
            const medium = Number(row.TotalNoOf_Medium) || 0;

            return {
              id: String(row.DISTRICT_ID),
              name: cleanName(String(row.DistrictName ?? "")).toUpperCase(),
              micro,
              small,
              medium,
              total: micro + small + medium,
              mfg: Number(activityRow?.TotalManufacturingUnit) || 0,
              svc: Number(activityRow?.TotalServiceUnit) || 0,
            };
          });

        setRows(nextRows);
      })
      .catch((reason) => setError(reason instanceof Error ? reason.message : String(reason)));
  }, []);

  const { vidarbhaRows, restRows, vidarbha, rest, state, selected } = useMemo(() => {
    const vid = rows.filter((row) => VIDARBHA.has(row.name));
    const restOfState = rows.filter((row) => !VIDARBHA.has(row.name));
    const picked = vid.find((row) => row.name === selectedDistrict) ?? vid[0];

    return {
      vidarbhaRows: vid,
      restRows: restOfState,
      vidarbha: aggregate(vid),
      rest: aggregate(restOfState),
      state: aggregate(rows),
      selected: picked,
    };
  }, [rows, selectedDistrict]);

  if (error) {
    return <main className="ms-page"><style>{CSS}</style><p>Unable to load the MSME datasets: {error}</p></main>;
  }
  if (!rows.length || !selected) {
    return <main className="ms-page"><style>{CSS}</style><p>Loading MSME data…</p></main>;
  }

  const activeMetric = METRICS.find((metric) => metric.key === metricKey)!;
  const countMetric = activeMetric.format === "count";
  const vidValue = valueOf(vidarbha, metricKey);
  const restValue = valueOf(rest, metricKey);
  const stateValue = valueOf(state, metricKey);
  const vidComparable = countMetric ? vidValue / vidarbhaRows.length : vidValue;
  const restComparable = countMetric ? restValue / restRows.length : restValue;
  const stateComparable = countMetric ? stateValue / rows.length : stateValue;
  const difference = vidComparable - restComparable;
  const differencePct = restComparable ? (difference / restComparable) * 100 : 0;

  const sortedDistricts = [...vidarbhaRows].sort(
    (a, b) => valueOf(b, metricKey) - valueOf(a, metricKey),
  );
  const selectedValue = valueOf(selected, metricKey);
  const selectedRank =
    1 + rows.filter((row) => valueOf(row, metricKey) > selectedValue).length;
  const stateAverage = countMetric ? stateComparable : stateComparable;
  const maxDistrictValue = Math.max(1, ...vidarbhaRows.map((row) => valueOf(row, metricKey)));
  const selectedGap = selectedValue - stateAverage;

  const tableRows = [...vidarbhaRows].sort((a, b) => {
    const diff = valueOf(a, sortKey) - valueOf(b, sortKey);
    return sortDirection === "asc" ? diff : -diff;
  });

  const toggleSort = (key: MetricKey) => {
    if (sortKey === key) setSortDirection((direction) => direction === "desc" ? "asc" : "desc");
    else {
      setSortKey(key);
      setSortDirection("desc");
    }
  };

  const shareMicro = valueOf(vidarbha, "microShare");
  const shareServices = valueOf(vidarbha, "svcShare");
  const mfgShare = valueOf(vidarbha, "mfgShare");
  const topDistrict = [...vidarbhaRows].sort((a, b) => b.total - a.total)[0];
  const smallestDistrict = [...vidarbhaRows].sort((a, b) => a.total - b.total)[0];
  const storyDirection = difference >= 0 ? "above" : "below";
  const storyGap = Math.abs(differencePct).toFixed(1);

  const exportCsv = () => {
    const headers = ["District", "Total registrations", "Micro", "Small", "Medium", "Manufacturing units", "Service units", "Micro share (%)", "Manufacturing share (%)", "Service share (%)"];
    const body = vidarbhaRows.map((row) => [
      row.name, row.total, row.micro, row.small, row.medium, row.mfg, row.svc,
      valueOf(row, "microShare").toFixed(2),
      valueOf(row, "mfgShare").toFixed(2),
      valueOf(row, "svcShare").toFixed(2),
    ]);
    const csv = [headers, ...body].map((line) => line.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(",")).join("\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = "vidarbha-msme-districts.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <main className="ms-page">
      <style>{CSS}</style>

      <header>
        <div className="ms-kicker">Enterprise profile · Vidarbha</div>
        <h1>MSME landscape of Vidarbha</h1>
        <p className="ms-intro">
          A district-level view of registered micro, small and medium enterprises,
          alongside the manufacturing and service mix. Compare Vidarbha with the
          rest of Maharashtra, then explore how the pattern changes district by district.
        </p>
        <div className="ms-meta">
          <span className="ms-chip">UAM registration extract · February 2022</span>
          <span className="ms-chip">11 Vidarbha districts</span>
          <span className="ms-chip">{rows.length} Maharashtra districts in source</span>
          <span className="ms-chip">Counts unless stated otherwise</span>
        </div>
      </header>

      <section className="ms-story" aria-label="What the data says">
        <div className="ms-story-main">
          <div className="ms-kicker">The regional picture</div>
          <strong>
            Vidarbha’s average district has {storyGap}% {storyDirection} the rest of Maharashtra
            in {activeMetric.label.toLowerCase()}.
          </strong>
          <p>
            This comparison uses per-district averages for counts, so the 11 Vidarbha
            districts are compared fairly with the remaining Maharashtra districts.
            Shares and ratios are compared directly.
          </p>
        </div>
        <div className="ms-story-side">
          <div className="ms-kicker">Vidarbha’s share of the state</div>
          <b>{percent(divide(vidarbha.total, state.total) * 100, 1)}</b>
          <p>
            of Maharashtra’s UAM registrations in this extract are located in
            Vidarbha. This is a share of recorded registrations, not a measure of
            all operating businesses.
          </p>
        </div>
      </section>

      <section className="ms-section">
        <div className="ms-section-head">
          <div>
            <h2>Vidarbha and the rest of Maharashtra</h2>
            <p className="ms-section-note">
              A side-by-side comparison. Counts are shown as average per district;
              percentage shares and ratios use their own denominators.
            </p>
          </div>
          <label className="ms-control">
            <span className="ms-section-note">Compare</span>
            <select className="ms-select" value={metricKey} onChange={(event) => setMetricKey(event.target.value as MetricKey)}>
              {METRICS.map((metric) => <option key={metric.key} value={metric.key}>{metric.label}</option>)}
            </select>
          </label>
        </div>

        <div className="ms-comparison">
          {[
            { name: "Vidarbha", value: vidComparable, total: vidValue, districts: vidarbhaRows.length, color: COLORS.green },
            { name: "Rest of Maharashtra", value: restComparable, total: restValue, districts: restRows.length, color: COLORS.blue },
          ].map((region) => {
            const scale = Math.max(vidComparable, restComparable, 1);
            return (
              <div className="ms-region" key={region.name}>
                <div className="ms-region-head">
                  <strong>{region.name}</strong>
                  <span>{region.districts} districts</span>
                </div>
                <div className="ms-measure">
                  <div className="ms-measure-top">
                    <span>{activeMetric.label}{countMetric ? " · avg / district" : ""}</span>
                    <b>{formatMetric(metricKey, region.value)}</b>
                  </div>
                  <div className="ms-track"><i style={{ width: `${(region.value / scale) * 100}%`, background: region.color }} /></div>
                </div>
                <div className="ms-compare-foot">
                  Regional aggregate: {formatMetric(metricKey, region.total)} · {region.districts} districts
                </div>
              </div>
            );
          })}
        </div>
        <p className="ms-note">
          Maharashtra benchmark: {formatMetric(metricKey, stateComparable)}{countMetric ? " per district" : ""}.
          {" "}Vidarbha is {difference >= 0 ? "higher" : "lower"} by {formatMetric(metricKey, Math.abs(difference))}
          {countMetric ? " per district" : ""} ({Math.abs(differencePct).toFixed(1)}% relative to the rest of Maharashtra).
        </p>
      </section>

      <section className="ms-section">
        <div className="ms-section-head">
          <div>
            <h2>Explore the 11 districts</h2>
            <p className="ms-section-note">
              Choose a measure to reorder the ranking. Select a district to open its profile.
            </p>
          </div>
          <div className="ms-control">
            <select className="ms-select" aria-label="Metric for district ranking" value={metricKey} onChange={(event) => setMetricKey(event.target.value as MetricKey)}>
              {METRICS.map((metric) => <option key={metric.key} value={metric.key}>{metric.label}</option>)}
            </select>
          </div>
        </div>

        <div className="ms-district-layout">
          <div className="ms-panel">
            <div className="ms-rank-list">
              {sortedDistricts.map((row, index) => {
                const value = valueOf(row, metricKey);
                return (
                  <button className="ms-rank-row" key={row.id} aria-pressed={row.name === selected.name} onClick={() => setSelectedDistrict(row.name)}>
                    <span className="ms-rank-num">{String(index + 1).padStart(2, "0")}</span>
                    <span className="ms-rank-name">{row.name}</span>
                    <span className="ms-rank-track"><i style={{ width: `${(value / maxDistrictValue) * 100}%`, background: row.name === selected.name ? COLORS.amber : COLORS.green }} /></span>
                    <span className="ms-rank-value">{formatMetric(metricKey, value)}</span>
                  </button>
                );
              })}
            </div>
            <p className="ms-reference">
              Ranking is within Vidarbha and uses the selected measure. The profile on the right
              shows the selected district’s rank across all Maharashtra districts.
            </p>
          </div>

          <aside className="ms-profile">
            <div className="ms-profile-top">
              <div>
                <div className="ms-kicker">District profile</div>
                <strong>{selected.name}</strong>
              </div>
              <span className="ms-rank-pill">State rank #{selectedRank} / {rows.length}</span>
            </div>
            <div className="ms-profile-value">{formatMetric(metricKey, selectedValue)}</div>
            <div className="ms-profile-sub">{activeMetric.label}</div>
            <div className={`ms-delta ${selectedGap >= 0 ? "ms-up" : "ms-down"}`}>
              {selectedGap >= 0 ? "+" : "−"}{formatMetric(metricKey, Math.abs(selectedGap))}
              {countMetric ? " vs state district average" : " vs Maharashtra"}
            </div>
            <div style={{ marginTop: 17 }}>
              <div className="ms-profile-line"><span>Total registrations</span><b>{number(selected.total)}</b></div>
              <div className="ms-profile-line"><span>Micro enterprises</span><b>{number(selected.micro)}</b></div>
              <div className="ms-profile-line"><span>Small enterprises</span><b>{number(selected.small)}</b></div>
              <div className="ms-profile-line"><span>Medium enterprises</span><b>{number(selected.medium)}</b></div>
              <div className="ms-profile-line"><span>Manufacturing units</span><b>{number(selected.mfg)}</b></div>
              <div className="ms-profile-line"><span>Service units</span><b>{number(selected.svc)}</b></div>
            </div>
            <label className="ms-control" style={{ marginTop: 16 }}>
              <span className="ms-section-note">Select district</span>
              <select className="ms-select" value={selected.name} onChange={(event) => setSelectedDistrict(event.target.value)}>
                {vidarbhaRows.slice().sort((a, b) => a.name.localeCompare(b.name)).map((row) => <option key={row.id} value={row.name}>{row.name}</option>)}
              </select>
            </label>
          </aside>
        </div>
      </section>

      <section className="ms-section">
        <div className="ms-section-head">
          <div>
            <h2>What stands out</h2>
            <p className="ms-section-note">Three quick observations from the district-level data.</p>
          </div>
        </div>
        <div className="ms-insights">
          <article className="ms-insight">
            <small>Enterprise structure</small>
            <strong>{percent(shareMicro, 1)} of Vidarbha registrations are micro enterprises.</strong>
            <p>Micro units account for the large majority of registrations in the region. Small and medium enterprises make up the remainder.</p>
          </article>
          <article className="ms-insight">
            <small>Business activity</small>
            <strong>{percent(shareServices, 1)} service units vs {percent(mfgShare, 1)} manufacturing units.</strong>
            <p>This describes the recorded split between service and manufacturing units in the linked activity dataset.</p>
          </article>
          <article className="ms-insight">
            <small>District spread</small>
            <strong>{topDistrict.name} leads; {smallestDistrict.name} has the fewest registrations.</strong>
            <p>{number(topDistrict.total)} registrations are recorded in {topDistrict.name}, compared with {number(smallestDistrict.total)} in {smallestDistrict.name}.</p>
          </article>
        </div>
      </section>

      <section className="ms-section">
        <div className="ms-section-head">
          <div>
            <h2>District data table</h2>
            <p className="ms-section-note">Sort any column to inspect the underlying values. Select a row to update the district profile above.</p>
          </div>
          <button className="ms-tabs" onClick={exportCsv} style={{ border: "1px solid light-dark(#dce5de,#2a3449)", background: "light-dark(#fff,#171d29)", borderRadius: 8, padding: "9px 12px", color: COLORS.ink, fontSize: 12, fontWeight: 750 }}>
            Download CSV
          </button>
        </div>
        <div className="ms-table-wrap">
          <table className="ms-table">
            <thead>
              <tr>
                <th>District</th>
                {([
                  ["total", "Total"],
                  ["micro", "Micro"],
                  ["small", "Small"],
                  ["medium", "Medium"],
                  ["mfg", "Manufacturing"],
                  ["svc", "Service"],
                ] as [MetricKey, string][]).map(([key, label]) => (
                  <th key={key}>
                    <button className="ms-sort" onClick={() => toggleSort(key)}>
                      {label}{sortKey === key ? (sortDirection === "desc" ? " ↓" : " ↑") : ""}
                    </button>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {tableRows.map((row) => (
                <tr key={row.id} className={row.name === selected.name ? "is-selected" : ""} onClick={() => setSelectedDistrict(row.name)} style={{ cursor: "pointer" }}>
                  <td>{row.name}</td><td>{number(row.total)}</td><td>{number(row.micro)}</td><td>{number(row.small)}</td><td>{number(row.medium)}</td><td>{number(row.mfg)}</td><td>{number(row.svc)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="ms-note">
          Source: UAM registration extract and UAM manufacturing/service unit extract. Both source files contain district-level records with a February 2022 creation date. Total registrations are calculated as Micro + Small + Medium; manufacturing and service counts are taken from the companion activity file. This is an administrative registration extract, not a current live count of active MSMEs.
        </p>
      </section>
    </main>
  );
}
