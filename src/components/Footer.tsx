const GROUPS = [
  ["Economy", [["maharashtra-economy", "Economy directory"], ["real-gddp", "Real GDDP"], ["district-exports", "District exports"], ["credit-plan", "Credit plan"], ["upi-statistics", "UPI statistics"]]],
  ["Industry", [["factory-statistics", "Factory statistics"], ["manufacturing-employment", "Manufacturing employment"], ["mining-quarrying", "Mining and quarrying"]]],
  ["Enterprises", [["establishment-indicators", "Establishment indicators"], ["uam-msme", "MSME registrations"], ["uam-msme-units", "Manufacturing and service units"]]],
] as const;

const CSS = `
.ft{background:#3f5f8f;color:#f2f3ef;padding:40px max(16px,calc((100vw - 1380px)/2)) 20px;font-size:15px;font-weight:600;line-height:1.7}
.ft-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:28px}
.ft h3{color:#fff;font-size:16px;margin:0 0 10px}
.ft p{margin:0;max-width:34ch}
.ft a{display:block;color:inherit;text-decoration:none;padding:2px 0}
.ft a:hover{color:#f8eed2;text-decoration:underline}
.ft-end{display:flex;justify-content:space-between;flex-wrap:wrap;gap:10px;border-top:1px solid #ffffff22;margin-top:28px;padding-top:16px}
.ft button{background:none;border:1px solid #ffffff44;color:#fff;border-radius:99px;padding:5px 14px;cursor:pointer}
@media print{.ft{display:none}}
`;

export default function Footer() {
  return (
    <footer className="ft">
      <style>{CSS}</style>
      <div className="ft-grid">
        <div>
          <h3>Bharatnomy for VIA</h3>
          <p>District intelligence for the 11 districts of Vidarbha. Reporting periods differ by source and are shown on each page.</p>
        </div>
        {GROUPS.map(([title, links]) => (
          <div key={title}>
            <h3>{title}</h3>
            {links.map(([slug, label]) => (
              <a key={slug} href={`#/${slug}`}>{label}</a>
            ))}
          </div>
        ))}
      </div>
      <div className="ft-end">
        <span>Vidarbha Region, Maharashtra</span>
        <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>Back to top</button>
      </div>
    </footer>
  );
}
