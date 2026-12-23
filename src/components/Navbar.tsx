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
.nb{position:sticky;top:0;z-index:50;min-height:62px;display:flex;align-items:center;gap:20px;padding:0 max(16px,calc((100vw - 1380px)/2));background:#e5eae2;color:#16181c;border-bottom:1px solid #16181c}
.nb a{color:inherit;text-decoration:none;white-space:nowrap}
.nb-brand{font-family:"Bricolage Grotesque",sans-serif;display:flex;align-items:center;gap:9px;font-weight:700;font-size:14px;line-height:1.25}
.nb-brand small{display:block;font-weight:500;font-size:11px;color:#4c535c}
.nb-brand img{width:34px;height:34px;flex:none}
.nb-links{display:flex;gap:2px;overflow-x:auto;margin-left:auto;padding:4px}
.nb-links a{font-family:"Bricolage Grotesque",sans-serif;font-size:14.5px;font-weight:400;padding:6px 9px;color:#16181c}
.nb-links a:hover{color:#2346c7}
.nb-links a[aria-current]{font-weight:800}
.nb button{display:none;margin-left:auto;background:none;border:1px solid #16181c;color:#16181c;border-radius:8px;padding:6px 12px}
@media(max-width:900px){.nb button{display:block}.nb-links{display:none;position:absolute;top:100%;left:0;right:0;background:#e5eae2;padding:10px 16px;grid-template-columns:1fr 1fr}.nb-links.open{display:grid}}
@media print{.nb{display:none}}
`;

export default function Navbar({ current }: { current: string }) {
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [current]);
  return (
    <nav className="nb" aria-label="Main navigation">
      <style>{CSS}</style>
      <a className="nb-brand" href="#/">
        <img src={`${import.meta.env.BASE_URL}favicon.png`} alt="" width={34} height={34} />
        <span>
          Vidarbha Economic Outlook
          <small>by Bharatnomy</small>
        </span>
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