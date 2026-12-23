import { lazy, Suspense, useEffect, useState, type ComponentType } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource/bricolage-grotesque/400.css";
import "@fontsource/bricolage-grotesque/500.css";
import "@fontsource/bricolage-grotesque/800.css";
import "@fontsource/ibm-plex-sans/400.css";
import "@fontsource/ibm-plex-sans/500.css";
import "@fontsource/ibm-plex-sans/600.css";
import "@fontsource/ibm-plex-sans/700.css";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

const APP_CSS = `
:root {
  font-family: "IBM Plex Sans", Inter, system-ui, sans-serif;
  color: #16181c;
  background: #e5eae2;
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
  background: #e5eae2;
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
  background: rgba(255, 255, 255, 0.92);
  border-bottom: 1px solid #dfe6e1;
  position: sticky;
  top: 0;
  z-index: 50;
  backdrop-filter: blur(14px);
}
.top a {
  text-decoration: none;
  color: #16181c;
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
  background: #16181c;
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
  color: #646d78;
  font-weight: 600;
  letter-spacing: 0.1em;
  text-transform: uppercase;
}
.top .top-right {
  font-size: 11px;
  color: #646d78;
  font-weight: 500;
  letter-spacing: 0;
}
.loading-shell {
  max-width: 760px;
  margin: 80px auto;
  text-align: center;
  color: #646d78;
  padding: 24px;
}
.loading-mark {
  margin: auto auto 12px;
  width: 45px;
  height: 45px;
  border-radius: 13px;
  background: #16181c;
  color: #fff;
  display: grid;
  place-items: center;
  font:
    800 23px "Bricolage Grotesque",
    sans-serif;
}
.loading-track {
  height: 4px;
  background: #e4ebe6;
  max-width: 280px;
  border-radius: 99px;
  margin: 18px auto;
  overflow: hidden;
}
.loading-track i {
  display: block;
  width: 38%;
  height: 100%;
  background: #2d4365;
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
#root h1, #root h2 { font-family: "Bricolage Grotesque", Arial, sans-serif; font-weight: 800; letter-spacing: -0.02em; }
#root h3, #root h4 { font-family: "Bricolage Grotesque", Arial, sans-serif; }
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
  const Page = pages[hash.slice(2)] ?? pages.home;
  return (
    <>
      <style>{APP_CSS}</style>
      <Navbar current={hash.slice(2)} />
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
        <Page key={hash} />
        <Footer />
      </Suspense>
    </>
  );
}

createRoot(document.getElementById("root")!).render(<App />);
