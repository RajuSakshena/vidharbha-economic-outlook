const GROUPS = [
  ["Economy", [["maharashtra-economy", "Economy directory"], ["real-gddp", "Real GDDP"], ["district-exports", "District exports"], ["credit-plan", "Credit plan"], ["upi-statistics", "UPI statistics"]]],
  ["Industry", [["factory-statistics", "Factory statistics"], ["manufacturing-employment", "Manufacturing employment"], ["mining-quarrying", "Mining and quarrying"]]],
  ["Enterprises", [["establishment-indicators", "Establishment indicators"], ["uam-msme", "MSME registrations"]]],
] as const;

const CSS = `
.ft{background:light-dark(#3f5f8f,#619aef);color:#f2f3ef;padding:44px max(16px,calc((100vw - 1380px)/2)) 20px;font:400 15px/1.8 "IBM Plex Sans",Arial,sans-serif}
.ft-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:28px}
.ft h3{color:#fff;font:800 19px/1.3 "Bricolage Grotesque",Arial,sans-serif;margin:0 0 10px}
.ft a{display:block;color:inherit;text-decoration:none;padding:2px 0}
.ft a:hover{color:#f8eed2;text-decoration:underline}
.ft-end{display:flex;justify-content:space-between;flex-wrap:wrap;gap:10px;border-top:1px solid light-dark(#ffffff22,#2a344922);margin-top:28px;padding-top:16px}
[data-theme="dark"] .ft{background:#0a0d14;color:#b8c4d8;border-top:1px solid #2a3449}
@media print{.ft{display:none}}
`;

export default function Footer() {
  return (
    <footer className="ft">
      <style>{CSS}</style>
      <div className="ft-grid">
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
      </div>
    </footer>
  );
}
