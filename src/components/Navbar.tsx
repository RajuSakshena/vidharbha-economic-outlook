import { useEffect, useRef, useState } from "react";

// [slug, label, description, icon path]
const GROUPS = [
  {
    label: "Economy",
    blurb: "Output, money and trade across the districts.",
    links: [
      ["real-gddp", "GDDP", "District output at constant prices", "M3 17l6-6 4 4 8-9M15 6h6v6"],
      ["establishment-indicators", "GVA", "Enterprise indicators, ASUSE 2025", "M12 3a9 9 0 1 0 9 9h-9zM16 3.5A9 9 0 0 1 20.5 8H16z"],
      ["upi-statistics", "UPI", "Digital payments by district", "M7 3h10v18H7zM11 18h2"],
      ["credit-plan", "Govt Credit Plan", "Annual credit by district and sector", "M3 9l9-5 9 5zM5 10v8M10 10v8M14 10v8M19 10v8M3 20h18"],
      ["district-exports", "Exports", "District export values", "M5 19L19 5M9 5h10v10"],
    ],
  },
  {
    label: "Enterprises",
    blurb: "Who makes, employs and registers in Vidarbha.",
    links: [
      ["manufacturing-employment", "Manufacturing", "Employment in manufacturing", "M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"],
      ["uam-msme", "MSME", "Udyog Aadhaar registrations", "M4 10v10h16V10M3 10l2-6h14l2 6zM10 20v-6h4v6"],
      ["factory-statistics", "Factories", "Working factories and workers", "M3 21V10l6 4v-4l6 4V4h5v17z"],
      ["mining-quarrying", "Mining", "Rural and urban employment", "M4 20L15 9M8 5c5-2 10 1 12 7-4-4-8-6-12-7z"],
    ],
  },
];

const CSS = `
.nb{position:sticky;top:0;z-index:50;min-height:62px;display:flex;align-items:center;gap:20px;padding:0 max(16px,calc((100vw - 1380px)/2));background:light-dark(#f4f5f8,#0e121a);color:light-dark(#16181c,#eef2f8);border-bottom:1px solid light-dark(#16181c,#4a5874)}
.nb a{color:inherit;text-decoration:none;white-space:nowrap}
.nb-brand{font-family:"Bricolage Grotesque",sans-serif;display:flex;align-items:center;gap:9px;font-weight:700;font-size:14px;line-height:1.25}
.nb-brand small{display:block;font-weight:500;font-size:11px;color:light-dark(#4c535c,#b8c4d8)}
.nb-brand img{width:34px;height:34px;flex:none}
.nb-links{display:flex;align-items:center;gap:6px;margin-left:auto;padding:4px}
.nb-group{position:relative}
.nb-item{font-family:"Bricolage Grotesque",sans-serif;font-size:14.5px;font-weight:400;line-height:1.4;padding:6px 9px;background:none;border:0;color:light-dark(#16181c,#eef2f8);cursor:pointer}
.nb-item:hover{color:light-dark(#2346c7,#6180ef)}
.nb a[aria-current].nb-item,.nb-item.active{font-weight:800}
.nb-item .nb-caret{display:inline-block;width:6px;height:6px;margin-left:7px;border-right:1.5px solid currentColor;border-bottom:1.5px solid currentColor;transform:translateY(-3px) rotate(45deg);transition:transform .2s}
.nb-item[aria-expanded="true"] .nb-caret{transform:translateY(0) rotate(225deg)}
.nb-menu{position:absolute;top:calc(100% + 14px);right:0;width:640px;display:grid;grid-template-columns:200px 1fr;gap:8px;padding:8px;background:light-dark(#fffffff5,#171d29f5);border:1px solid light-dark(#fff,#2a3449);border-radius:26px;box-shadow:0 30px 70px -18px #14233d59;animation:nb-in .18s ease-out}
.nb-menu[hidden]{display:none}
.nb-intro{display:flex;flex-direction:column;padding:20px;border-radius:20px;background:linear-gradient(155deg,#2346c7,light-dark(#14233d,#1b2a4d));color:#fff;font-family:"Bricolage Grotesque",sans-serif}
.nb-intro b{font-size:24px}.nb-intro p{margin:8px 0;font-size:13px;line-height:1.45;opacity:.85}.nb-intro span{margin-top:auto;font-size:12px}
.nb-list{display:grid;gap:2px}
.nb-menu a{display:flex;align-items:center;gap:12px;padding:9px 10px;border-radius:16px;font-family:"Bricolage Grotesque",sans-serif}
.nb-menu a:hover,.nb-menu a[aria-current]{background:light-dark(#e9eefc,#202839)}
.nb-icon{width:38px;height:38px;flex:none;padding:9px;border-radius:50%;background:light-dark(#eef1ec,#202839);fill:none;stroke:#2346c7;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}
.nb-menu a:hover .nb-icon,.nb-menu a[aria-current] .nb-icon{background:light-dark(#2346c7,#7d96f2);stroke:light-dark(#fff,#2a3449)}
.nb-text{display:block;font-size:14.5px;font-weight:700;line-height:1.3}
.nb-text small{display:block;white-space:normal;font-size:11.5px;font-weight:400;color:light-dark(#5b636c,#b8c4d8)}
.nb-menu.green .nb-intro{background:linear-gradient(155deg,#1f7a45,#0d3b22)}
.nb-menu.green a:hover,.nb-menu.green a[aria-current]{background:light-dark(#e3f4e8,#15301f)}
.nb-menu.green .nb-icon{stroke:light-dark(#1f7a45,#6fd695)}
.nb-menu.green a:hover .nb-icon,.nb-menu.green a[aria-current] .nb-icon{background:#1f7a45;stroke:#fff}
@keyframes nb-in{from{opacity:0;transform:translateY(-6px)}}
@media(prefers-reduced-motion:reduce){.nb-menu{animation:none}.nb-item .nb-caret{transition:none}}
.nb-toggle{display:none;margin-left:auto;background:none;border:1px solid light-dark(#16181c,#4a5874);color:light-dark(#16181c,#eef2f8);border-radius:8px;padding:6px 12px;cursor:pointer}
.nb-theme{display:grid;place-items:center;width:34px;height:34px;flex:none;padding:0;border-radius:50%;border:1px solid light-dark(#16181c,#98a6bf);background:none;color:inherit}
.nb-theme svg{width:17px;height:17px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
@media(max-width:900px){
.nb-theme{margin-left:auto}
.nb .nb-toggle{margin-left:0;order:1}
.nb{gap:10px}
.nb-toggle{display:block}
.nb-links{display:none;position:absolute;top:100%;left:0;right:0;flex-direction:column;align-items:stretch;max-height:calc(100vh - 62px);overflow-y:auto;background:light-dark(#f4f5f8,#0e121a);border-bottom:1px solid light-dark(#16181c,#4a5874);padding:10px 16px}
.nb-links.open{display:flex}
.nb-item{display:block;width:100%;text-align:left}
.nb-menu{position:static;width:auto;grid-template-columns:1fr;margin:2px 0 8px;box-shadow:none}
.nb-intro{display:none}
}
@media print{.nb{display:none}}
`;

export default function Navbar({ current }: { current: string }) {
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState<string | null>(null);
  const navRef = useRef<HTMLElement>(null);
  const [dark, setDark] = useState(() => document.documentElement.dataset.theme === "dark");

  const toggleTheme = () => {
    const theme = dark ? "light" : "dark";
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem("theme", theme);
    } catch {
      // Storage can be blocked; the theme still applies for this visit.
    }
    setDark(!dark);
  };

  const closeAll = () => {
    setOpen(false);
    setMenu(null);
  };

  useEffect(() => {
    closeAll();
  }, [current]);

  useEffect(() => {
    const onPointerDown = (e: PointerEvent) => {
      if (!navRef.current?.contains(e.target as Node)) closeAll();
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeAll();
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  return (
    <nav ref={navRef} className="nb" aria-label="Main navigation">
      <style>{CSS}</style>
      <a className="nb-brand" href="#/" onClick={closeAll}>
        <img src={`${import.meta.env.BASE_URL}favicon.png`} alt="" width={34} height={34} />
        <span>
          Vidarbha Economic Outlook
          <small>by Bharatnomy</small>
        </span>
      </a>
      <button type="button" className="nb-toggle" aria-expanded={open} onClick={() => setOpen(!open)}>
        {open ? "Close" : "Menu"}
      </button>
      <div className={open ? "nb-links open" : "nb-links"}>
        <a className="nb-item" href="#/" aria-current={current === "" ? "page" : undefined} onClick={closeAll}>
          Home
        </a>
        {GROUPS.map((group) => {
          const expanded = menu === group.label;
          const active = group.links.some(([slug]) => slug === current);
          return (
            <div key={group.label} className="nb-group">
              <button
                type="button"
                className={active ? "nb-item active" : "nb-item"}
                aria-expanded={expanded}
                onClick={() => setMenu(expanded ? null : group.label)}
              >
                {group.label}
                <span className="nb-caret" aria-hidden="true" />
              </button>
              <div className={group.label === "Enterprises" ? "nb-menu green" : "nb-menu"} hidden={!expanded}>
                <div className="nb-intro"><b>{group.label}</b><p>{group.blurb}</p><span>{group.links.length} dashboards</span></div>
                <div className="nb-list">
                {group.links.map(([slug, label, description, icon]) => (
                  <a key={slug} href={`#/${slug}`} aria-current={current === slug ? "page" : undefined} onClick={closeAll}>
                    <svg className="nb-icon" viewBox="0 0 24 24" aria-hidden="true">
                      <path d={icon} />
                    </svg>
                    <span className="nb-text">
                      {label}
                      <small>{description}</small>
                    </span>
                  </a>
                ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>
      <button type="button" className="nb-theme" title={dark ? "Light mode" : "Dark mode"} aria-label={dark ? "Light mode" : "Dark mode"} onClick={toggleTheme}>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d={dark ? "M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2" : "M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z"} />
        </svg>
      </button>
    </nav>
  );
}
