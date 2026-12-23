import { useEffect, useState } from "react";

const LINKS = [
  ["", "Home"],
  ["maharashtra-economy", "Economy"],
  ["real-gddp", "Real GDDP"],
  ["district-exports", "Exports"],
  ["credit-plan", "Credit plan"],
  ["establishment-indicators", "Enterprises"],
  ["factory-statistics", "Factories"],
  ["manufacturing-employment", "Manufacturing"],
  ["mining-quarrying", "Mining"],
  ["uam-msme", "MSME"],
  ["uam-msme-units", "MSME units"],
  ["upi-statistics", "UPI"],
] as const;

const CSS = `
.nb{position:sticky;top:0;z-index:50;min-height:62px;display:flex;align-items:center;gap:20px;padding:0 max(16px,calc((100vw - 1380px)/2));background:#0f2b27;color:#fff}
.nb a{color:inherit;text-decoration:none;white-space:nowrap}
.nb-brand{display:flex;align-items:center;gap:9px;font-weight:700;font-size:14px}
.nb-brand b{width:30px;height:30px;display:grid;place-items:center;border-radius:9px;background:#f0a33c;color:#0f2b27}
.nb-links{display:flex;gap:2px;overflow-x:auto;margin-left:auto;padding:4px}
.nb-links a{font-size:13px;font-weight:600;padding:6px 9px;border-radius:99px;color:#c4d8d2}
.nb-links a:hover{background:#ffffff1a;color:#fff}
.nb-links a[aria-current]{background:#f0a33c;color:#0f2b27;font-weight:700}
.nb button{display:none;margin-left:auto;background:none;border:1px solid #ffffff55;color:#fff;border-radius:8px;padding:6px 12px}
@media(max-width:900px){.nb button{display:block}.nb-links{display:none;position:absolute;top:100%;left:0;right:0;background:#0f2b27;padding:10px 16px;grid-template-columns:1fr 1fr}.nb-links.open{display:grid}}
@media print{.nb{display:none}}
`;

export default function Navbar({ current }: { current: string }) {
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [current]);
  return (
    <nav className="nb" aria-label="Main navigation">
      <style>{CSS}</style>
      <a className="nb-brand" href="#/">
        <b>V</b> BHARATNOMY for VIA
      </a>
      <button aria-expanded={open} onClick={() => setOpen(!open)}>
        {open ? "Close" : "Menu"}
      </button>
      <div className={open ? "nb-links open" : "nb-links"}>
        {LINKS.map(([slug, label]) => (
          <a key={slug} href={`#/${slug}`} aria-current={current === slug ? "page" : undefined} onClick={() => setOpen(false)}>
            {label}
          </a>
        ))}
      </div>
    </nav>
  );
}
