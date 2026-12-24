import { useEffect, type RefObject } from "react";
import { toCanvas } from "html-to-image";

const save = (href: string, name: string) => Object.assign(document.createElement("a"), { href, download: name }).click();
const LOGO = `${import.meta.env.BASE_URL}favicon.png`;
const PROPS = ["fill", "fill-opacity", "stroke", "stroke-width", "stroke-opacity", "stroke-dasharray", "stroke-linecap", "stroke-linejoin", "opacity", "font-family", "font-size", "font-weight", "letter-spacing", "text-anchor", "dominant-baseline", "paint-order", "visibility", "display"];
async function png(el: HTMLElement) {
  // SVG shapes styled by CSS classes turn black in the image unless the styles are written inline first.
  const nodes = [...el.querySelectorAll<SVGElement>("svg *")];
  const old = nodes.map((n) => n.getAttribute("style"));
  const styles = nodes.map((n) => { const c = getComputedStyle(n); return PROPS.map((p) => `${p}:${c.getPropertyValue(p)}`).join(";"); });
  nodes.forEach((n, i) => n.setAttribute("style", styles[i]));
  const dark = document.documentElement.dataset.theme === "dark";
  const ground = dark ? "#0e121a" : "#e5eae2";
  const ink = dark ? "#eef2f8" : "#16181c";
  try {
    const shot = await toCanvas(el, { pixelRatio: 1.25, backgroundColor: ground, filter: (n) => !(n as HTMLElement).classList?.contains("x-tools") });
    const logo = new Image();
    logo.src = LOGO;
    await logo.decode();
    const out = document.createElement("canvas");
    out.width = shot.width;
    out.height = shot.height + 45;
    const g = out.getContext("2d")!;
    g.fillStyle = ground;
    g.fillRect(0, 0, out.width, out.height);
    g.drawImage(shot, 0, 0);
    g.font = '600 15px "IBM Plex Sans", sans-serif';
    g.textBaseline = "middle";
    g.textAlign = "right";
    g.fillStyle = ink;
    const y = shot.height + 22;
    g.fillText("by Bharatnomy", out.width - 18, y);
    g.drawImage(logo, out.width - 18 - g.measureText("by Bharatnomy").width - 34, y - 14, 28, 28);
    return out.toDataURL("image/png");
  } finally {
    nodes.forEach((n, i) => (old[i] === null ? n.removeAttribute("style") : n.setAttribute("style", old[i]!)));
  }
}
const ICON = "M12 4v11M7 11l5 5 5-5M5 20h14";
const fail = () => alert("Export failed. Please try Print / PDF from the top bar.");
export const downloadPng = (el: HTMLElement, name: string) => png(el).then((u) => save(u, `${name}.png`)).catch(fail);
const CSS = `
.x-tools{display:flex;gap:5px;justify-content:flex-end;position:relative;z-index:2}
.x-tools button{font:600 10px/1 "IBM Plex Sans",sans-serif!important;display:grid;place-items:center;width:28px!important;min-height:0!important;height:28px!important;margin:0!important;padding:0!important;border-radius:99px;border:1px solid #8a949e66;background:light-dark(#ffffffd9,#171d29);color:light-dark(#16181c,#5b8def);cursor:pointer}
.x-tools button:hover{background:#2346c7;color:#fff}
[data-download]{padding-top:44px!important}
[data-download]>.x-tools{position:absolute;top:10px;right:10px;margin:0}
.x-tools svg{width:15px;height:15px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.x-page{max-width:1380px;margin:auto;padding:12px 26px 0}
.x-mark{display:none}
@media print{[data-download]{padding-top:16px!important}.x-mark{display:flex;position:fixed;right:8px;bottom:6px;align-items:center;gap:6px;font:600 11px "IBM Plex Sans",sans-serif}.x-mark img{width:20px;height:20px}.x-tools{display:none!important}*{-webkit-print-color-adjust:exact;print-color-adjust:exact}}
`;

export function DashboardExport({ target, page }: { target: RefObject<HTMLDivElement>; page: string }) {
  // Adds PNG / Print buttons to every chart panel on the inner dashboards.
  useEffect(() => {
    const root = target.current;
    if (!root) return;
    const selector = ".cp-card,.dp-card,.panel,.ms-panel,.dp-region-card,.story-card,.unit-division-card,.ctb";
    const add = () =>
      root.querySelectorAll<HTMLElement>(selector).forEach((el, i) => {
        if (el.tagName === "DETAILS" || el.querySelector(":scope > .x-tools") || el.parentElement?.closest(selector)) return;
        const bar = document.createElement("div");
        bar.className = "x-tools";
        for (const [label, run] of [["Download chart", () => downloadPng(el, `${page}-chart-${i + 1}`)]] as const) {
          const b = bar.appendChild(document.createElement("button"));
          b.type = "button";
          b.title = label;
          b.setAttribute("aria-label", label);
          b.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${ICON}"/></svg>`;
          b.onclick = (e) => { e.preventDefault(); e.stopPropagation(); run(); };
        }
        el.dataset.download = "";
        if (getComputedStyle(el).position === "static") el.style.position = "relative";
        el.appendChild(bar);
      });
    add();
    const watch = new MutationObserver(add);
    watch.observe(root, { childList: true, subtree: true });
    return () => watch.disconnect();
  }, [target, page]);
  return (
    <div className="x-page">
      <style>{CSS}</style>
      <div className="x-mark"><img src={LOGO} alt="" />by Bharatnomy</div>
      <div className="x-tools">
        <button type="button" onClick={() => downloadPng(target.current!, `vidarbha-${page}-dashboard`)} title="Download dashboard" aria-label="Download dashboard"><svg viewBox="0 0 24 24" aria-hidden="true"><path d={ICON} /></svg></button>
      </div>
    </div>
  );
}
