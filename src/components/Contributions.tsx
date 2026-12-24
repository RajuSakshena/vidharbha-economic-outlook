import { useEffect, useState } from "react";
import { normalizeDistrict } from "../vidarbha";

const DISTRICTS = "Akola Amravati Buldhana Washim Yavatmal Bhandara Chandrapur Gadchiroli Gondia Nagpur Wardha".split(" ");
const EST: Record<string, string> = { number_of_establishments: "Number of establishments", gva_per_establishment: "GVA per establishment (₹)" };
const num = (n: number) => n.toLocaleString("en-IN", { maximumFractionDigits: 0 });
const pct = (a: number, b: number) => `${((a / b) * 100).toFixed(1)}%`;

/** District contributions, shown when a home card opens its dashboard. */
export function Contributions({ route, metric }: { route: string; metric: string | null }) {
  const gddp = route === "real-gddp";
  const show = gddp || (route === "establishment-indicators" && !!metric && metric in EST);
  const [json, setJson] = useState<any>(null);
  useEffect(() => {
    if (!show) return;
    fetch(`/data/via/${gddp ? "maharashtra_real_gddp_2022_23_to_2024_25" : "1789033680295_maharashtra"}.json`)
      .then((r) => r.json()).then(setJson).catch(() => setJson(null));
  }, [show, gddp]);
  if (!show || !json) return null;

  const year = gddp ? Object.keys(json.state_total.real_gddp_crore).pop()! : "";
  const list: any[] = gddp ? json.districts : json.important_indicators;
  const read = (r: any) => Number(gddp ? r?.real_gddp_crore?.[year] : r?.[metric!]);
  const rows = DISTRICTS.map((name) => ({ name, value: read(list.find((r) => normalizeDistrict(r.district_name ?? r.district) === normalizeDistrict(name))) }))
    .filter((r) => Number.isFinite(r.value)).sort((a, b) => b.value - a.value);
  const average = metric === "gva_per_establishment" && !gddp; // a ratio: shares would be meaningless
  const vid = rows.reduce((a, r) => a + r.value, 0) / (average ? rows.length : 1);
  const all = list.map(read).filter(Number.isFinite);
  const mh = gddp ? Number(json.state_total.real_gddp_crore[year]) : all.reduce((a, b) => a + b, 0) / (average ? all.length : 1);
  const label = gddp ? `Real GDDP ${year} (₹ crore)` : EST[metric!];

  return (
    <section className="ctb">
      <style>{`.ctb{max-width:1328px;margin:12px auto;padding:18px;border-radius:18px;background:light-dark(#f6f8f4,#171d29);overflow-x:auto;font:13px "IBM Plex Sans",sans-serif;color:light-dark(#16181c,#eef2f8)}
main .ctb{max-width:none;margin:0 0 14px}
.ctb h2{margin:0 0 4px;font:800 20px "Bricolage Grotesque",sans-serif}.ctb p{margin:0 0 10px}.ctb table{width:100%;border-collapse:collapse}
.ctb th,.ctb td{padding:5px 8px;border-bottom:1px solid #8a949e33;text-align:right;white-space:nowrap}.ctb th:first-child,.ctb td:first-child{text-align:left}
.ctb i{display:block;height:8px;border-radius:9px;background:light-dark(#2346c7,#7d96f2)}`}</style>
      <h2>District contributions: {label}</h2>
      <p>{average
        ? `Vidarbha district average ${num(vid)}; Maharashtra district average ${num(mh)} (simple averages).`
        : `Vidarbha ${num(vid)} of Maharashtra ${num(mh)}: ${pct(vid, mh)}.`}</p>
      <table>
        <thead><tr><th>District</th><th>Value</th><th style={{ width: "35%" }} /><th>{average ? "Vs Vidarbha average" : "Share of Vidarbha"}</th><th>{average ? "Vs Maharashtra average" : "Share of Maharashtra"}</th></tr></thead>
        <tbody>{rows.map((r) => (
          <tr key={r.name}>
            <td>{r.name}</td><td>{num(r.value)}</td><td><i style={{ width: `${(r.value / rows[0].value) * 100}%` }} /></td>
            <td>{average ? `${(r.value / vid).toFixed(2)}×` : pct(r.value, vid)}</td>
            <td>{average ? `${(r.value / mh).toFixed(2)}×` : pct(r.value, mh)}</td>
          </tr>
        ))}</tbody>
      </table>
    </section>
  );
}
