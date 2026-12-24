import { lazy, Suspense, useEffect, useRef, useState, type ComponentType } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource/bricolage-grotesque/400.css";
import "@fontsource/bricolage-grotesque/500.css";
import "@fontsource/bricolage-grotesque/800.css";
import "@fontsource/ibm-plex-sans/400.css";
import "@fontsource/ibm-plex-sans/500.css";
import "@fontsource/ibm-plex-sans/600.css";
import "@fontsource/ibm-plex-sans/700.css";

import Navbar from "./components/Navbar";
import { DashboardExport } from "./components/Export";
import Footer from "./components/Footer";

const APP_CSS = `
:root {
  color-scheme: light;
  font-family: "IBM Plex Sans", Inter, system-ui, sans-serif;
  color: light-dark(#16181c,#eef2f8);
  background: light-dark(#e5eae2,#0e121a);
  font-synthesis: none;
  text-rendering: optimizeLegibility;
  font-weight: 400;
}
* {
  box-sizing: border-box;
}
html {
  scroll-behavior: smooth;
}
body {
  margin: 0;
  min-width: 320px;
  background: light-dark(#e5eae2,#0e121a);
}
button,
select {
  font: inherit;
}
button {
  cursor: pointer;
}
a {
  color: inherit;
}
:focus-visible {
  outline: 3px solid #d9a21b;
  outline-offset: 3px;
}
.top {
  height: 62px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 max(24px, calc((100vw - 1380px) / 2));
  background: light-dark(rgba(255, 255, 255, 0.92),#2d313aeb);
  border-bottom: 1px solid light-dark(#dfe6e1,#2a3449);
  position: sticky;
  top: 0;
  z-index: 50;
  backdrop-filter: blur(14px);
}
.top a {
  text-decoration: none;
  color: light-dark(#16181c,#eef2f8);
  font-weight: 800;
  letter-spacing: 0.045em;
  font-size: 13px;
  display: flex;
  align-items: center;
  gap: 10px;
}
.brand-mark {
  width: 28px;
  height: 28px;
  background: light-dark(#16181c,#1b2a4d);
  color: #fff;
  border-radius: 8px;
  display: grid;
  place-items: center;
  font:
    800 16px "Bricolage Grotesque",
    sans-serif;
  letter-spacing: 0;
}
.top span {
  font-size: 10px;
  color: light-dark(#646d78,#b8c4d8);
  font-weight: 600;
  letter-spacing: 0.1em;
  text-transform: uppercase;
}
.top .top-right {
  font-size: 11px;
  color: light-dark(#646d78,#b8c4d8);
  font-weight: 500;
  letter-spacing: 0;
}
.loading-shell {
  max-width: 760px;
  margin: 80px auto;
  text-align: center;
  color: light-dark(#646d78,#b8c4d8);
  padding: 24px;
}
.loading-mark {
  margin: auto auto 12px;
  width: 45px;
  height: 45px;
  border-radius: 13px;
  background: light-dark(#16181c,#1b2a4d);
  color: #fff;
  display: grid;
  place-items: center;
  font:
    800 23px "Bricolage Grotesque",
    sans-serif;
}
.loading-track {
  height: 4px;
  background: light-dark(#e4ebe6,#202839);
  max-width: 280px;
  border-radius: 99px;
  margin: 18px auto;
  overflow: hidden;
}
.loading-track i {
  display: block;
  width: 38%;
  height: 100%;
  background: light-dark(#2d4365,#6199ef);
  animation: load 1.25s ease-in-out infinite;
}
@media (max-width: 650px) {
  .tip-trigger:not(:hover):not(:focus-visible)::after {
    display: none;
  }
}
@keyframes load {
  0% {
    transform: translateX(-110%);
  }
  100% {
    transform: translateX(300%);
  }
}
html { font-size: 93.75%; }
body { font-size: 1.0625rem; line-height: 1.6; background-image: radial-gradient(circle, rgba(22,24,28,.2) 1px, transparent 1.5px); background-size: 20px 20px; background-position: -1px -1px; }
/* Page ground copied from the Bharatnomy website: sage with a 20px dot grid, on every page. */
html body { background-color: light-dark(#e5eae2,#0e121a) !important; background-image: radial-gradient(circle, rgba(22,24,28,.2) 1px, transparent 1.5px) !important; background-size: 20px 20px !important; background-position: -1px -1px !important; font-family: "IBM Plex Sans", Arial, "Helvetica Neue", sans-serif; }
#root main { background: transparent; }
#root h1, #root h2 { font-family: "Bricolage Grotesque", Arial, sans-serif; font-weight: 800; letter-spacing: -0.02em; }
#root h3, #root h4 { font-family: "Bricolage Grotesque", Arial, sans-serif; }
:root[data-theme="dark"] { color-scheme: dark; }
:root[data-theme="dark"] body { background-image: radial-gradient(circle, rgba(148,170,215,.10) 1px, transparent 1.5px) !important; }
@media print { :root[data-theme="dark"] { color-scheme: light; } }
`;

const files = import.meta.glob<{ default: ComponentType }>("./pages/*.tsx");
const pages = Object.fromEntries(
  Object.entries(files).map(([path, loader]) => [path.slice(8, -4), lazy(loader)]),
);

function App() {
  const [hash, setHash] = useState(location.hash);
  useEffect(() => {
    const onHashChange = () => {
      setHash(location.hash);
      window.scrollTo({ top: 0, behavior: "auto" });
    };
    addEventListener("hashchange", onHashChange);
    return () => removeEventListener("hashchange", onHashChange);
  }, []);
  const content = useRef<HTMLDivElement>(null);
  const route = hash.slice(2).split("?")[0];
  const Page = pages[route] ?? pages.home;
  return (
    <>
      <style>{APP_CSS}</style>
      <Navbar current={route} />
      <Suspense
        fallback={
          <div className="loading-shell">
            <div className="loading-mark">VIA</div>
            <p>Opening the district story…</p>
            <div className="loading-track">
              <i />
            </div>
          </div>
        }
      >
        {Page !== pages.home && <DashboardExport key={`x${hash}`} target={content} page={route} />}
        <div ref={content}><Page key={hash} /></div>
        <Footer />
      </Suspense>
    </>
  );
}

createRoot(document.getElementById("root")!).render(<App />);
