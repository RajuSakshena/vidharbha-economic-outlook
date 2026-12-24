import { USD_INR } from "../vidarbha";
// VIA District Intelligence — Home Dashboard
// Everything for the overview page (layout, map, animation, KPIs, stories and topic cards)
// is contained in this file. Original JSON and GeoJSON remain in public/data for easy updates.

import { useEffect, useMemo, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { geoArea, geoMercator, geoPath } from "d3-geo";
import { Bars, Columns, Donut, Gauge, type Row } from "../components/charts";
import { normalizeDistrict } from "../vidarbha";

const PAGE_CSS = String.raw`
:root {
  font-family: "IBM Plex Sans", Inter, system-ui, sans-serif;
  color: light-dark(#16181c,#eef2f8);
  background: light-dark(#e5eae2,#0e121a);
  font-synthesis: none;
  text-rendering: optimizeLegibility;
  --ink: light-dark(#16181c,#eef2f8);
  --muted: light-dark(#646d78,#b8c4d8);
  --line: light-dark(#dfe6e1,#2a3449);
  --paper: light-dark(#fff,#171d29);
  --canvas: light-dark(#e5eae2,#0e121a);
  --teal: light-dark(#2d4365,#6199ef);
  --teal-dark: light-dark(#16181c,#eef2f8);
  --amber: light-dark(#d9a21b,#efc661);
  --soft: light-dark(#e9f1ed,#202839);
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
  background: var(--canvas);
}
button {
  font: inherit;
  cursor: pointer;
}
a {
  color: inherit;
}
:focus-visible {
  outline: 3px solid #d9a21b;
  outline-offset: 3px;
}
.hm {
  max-width: 1380px;
  margin: auto;
  padding: 28px 26px 60px;
  color: var(--ink);
}
.hm-hero {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(420px, 0.98fr);
  gap: 32px;
  align-items: center;
  padding: 18px 0 28px;
}
.hm-kicker {
  display: flex;
  align-items: center;
  gap: 8px;
  color: light-dark(#67707c,#b8c4d8);
  font-size: 14px;
  font-weight: 800;
  letter-spacing: 0.14em;
  text-transform: uppercase;
}
.hm-kicker i {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: light-dark(#d59a4b,#f2c07d);
}
.hm h1 {
  font:
    800 clamp(54px, 7vw, 91px) / 0.89 "Bricolage Grotesque",
    sans-serif;
  letter-spacing: -0.02em;
  margin: 15px 0 14px;
  color: light-dark(#16181c,#eef2f8);
  max-width: 650px;
}
.hm-hero-copy > p {
  font-size: 18px;
  line-height: 1.65;
  color: light-dark(#606974,#b8c4d8);
  max-width: 610px;
  margin: 0;
}
.hm-selected {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
  margin-top: 19px;
  padding: 7px 11px;
  background: light-dark(#e8f0eb,#202839);
  border: 1px solid light-dark(#dce8e0,#2a3449);
  border-radius: 99px;
  font-size: 14px;
  color: light-dark(#4e555e,#b8c4d8);
}
.hm-selected b {
  color: light-dark(#16181c,#eef2f8);
}
.hm-district-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 17px;
}
.hm-district-chips button {
  background: light-dark(#f6f8f4,#171d29);
  border: 1px solid light-dark(#dce5df,#2a3449);
  border-radius: 99px;
  padding: 7px 11px;
  font-size: 14px;
  color: light-dark(#555c66,#b8c4d8);
  transition:
    background 0.18s,
    border-color 0.18s,
    transform 0.18s;
}
.hm-district-chips button:hover {
  transform: translateY(-1px);
  border-color: #a4aab3;
}
.hm-district-chips button[aria-pressed="true"] {
  background: light-dark(#16181c,#5b8def);
  color: light-dark(#fff,#08101f);
  border-color: light-dark(#16181c,#4a5874);
}
.hm-map-wrap {
  background: light-dark(#f6f8f4,#171d29);
  border: 1px solid var(--line);
  border-radius: 22px;
  padding: 15px 16px 10px;
  box-shadow: 0 15px 50px #1c42300c;
  min-width: 0;
  overflow: hidden;
}
.hm-map-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  margin-bottom: 10px;
}
.hm-map-head > div {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
}
.hm-map-head b {
  font-size: 16px;
  color: light-dark(#16181c,#eef2f8);
}
.hm-map-stage {
  font-size: 13px;
  font-weight: 800;
  letter-spacing: 0.09em;
  color: light-dark(#6a737e,#b8c4d8);
  background: light-dark(#edf4ef,#202839);
  padding: 6px 9px;
  border-radius: 99px;
}
.hm-map-stage.stage-zooming {
  background: light-dark(#fff2df,#202839);
  color: light-dark(#9a6827,#efb261);
}
.hm-map-stage.stage-vidarbha {
  background: light-dark(#e4f1eb,#202839);
  color: light-dark(#2d4365,#6199ef);
}
.hm-map-replay {
  border: 1px solid light-dark(#dfe8e2,#2a3449);
  background: light-dark(#f6f8f4,#171d29);
  border-radius: 99px;
  color: light-dark(#545b64,#b8c4d8);
  font-size: 14px;
  font-weight: 700;
  padding: 8px 12px;
  white-space: nowrap;
  transition:
    background 0.2s,
    transform 0.2s;
}
.hm-map-replay:hover {
  background: light-dark(#edf4ef,#202839);
  transform: translateY(-1px);
}
.hm-map-canvas {
  position: relative;
  background: radial-gradient(
    ellipse at center,
    light-dark(#f8faf7,#171d29) 0%,
    light-dark(#f1f5f1,#202839) 76%,
    light-dark(#edf2ee,#202839) 100%
  );
  border-radius: 14px;
  overflow: hidden;
  min-height: 330px;
}
.hm-map-wrap .map {
  display: block;
  width: 100%;
  height: auto;
  max-height: 430px;
  min-height: 330px;
  overflow: visible;
}
.hm-map-wrap .st {
  fill: light-dark(#e9eeea,#202839);
  stroke: light-dark(#fff,#2a3449);
  stroke-width: 1.25;
  vector-effect: non-scaling-stroke;
}
.hm-map-wrap .st.mh {
  fill: light-dark(#dce9df,#2b354a);
  stroke: #959da7;
  stroke-width: 1.8;
}
.hm-map-wrap .ds {
  stroke: light-dark(#fff,#2a3449);
  stroke-width: 1.6;
  vector-effect: non-scaling-stroke;
  cursor: pointer;
  transition:
    fill 0.25s,
    stroke 0.2s,
    opacity 0.2s;
}
.hm-map-wrap .ds:hover {
  stroke: light-dark(#16181c,#4a5874);
  stroke-width: 3;
}
.hm-map-wrap .hm-district-hit:focus-visible path {
  stroke: light-dark(#16181c,#4a5874);
  stroke-width: 3;
}
.hm-map-wrap .hm-district-hit,
.hm-map-wrap .hm-district-hit:focus,
.hm-map-wrap .hm-district-hit:focus-visible,
.hm-map-wrap .ds:focus {
  outline: none;
  -webkit-tap-highlight-color: transparent;
}
[data-theme="dark"] .hm-map-wrap .ds {
  stroke: #6f86b5;
  stroke-width: 1.2;
}
[data-theme="dark"] .hm-map-wrap .st {
  stroke: #2a3449;
}
.hm-map-wrap .ds-selected {
  fill: none;
  stroke: light-dark(#16181c,#eef2f8);
  stroke-width: 3;
  stroke-linejoin: round;
  vector-effect: non-scaling-stroke;
  pointer-events: none;
}
.hm-map-wrap .hm-district-hit.dim {
  opacity: 0.42;
}
.hm-map-wrap .india-state-labels {
  pointer-events: none;
  transition: opacity 700ms ease;
}
.hm-map-wrap .india-state-labels text {
  font:
    800 16px "IBM Plex Sans",
    Inter,
    sans-serif;
  letter-spacing: 0.025em;
  fill: light-dark(#626b76,#b8c4d8);
  text-anchor: middle;
  paint-order: stroke;
  stroke: light-dark(#f7faf6,#2a3449);
  stroke-width: 5px;
  stroke-linejoin: round;
}
.hm-map-wrap .vidarbha-focus-frame {
  pointer-events: none;
  transition: opacity 650ms ease;
}
.hm-map-wrap .vidarbha-focus-frame rect {
  fill: light-dark(#d9a21b,#efc661);
  fill-opacity: 0.05;
  stroke: #c68b3e;
  stroke-width: 2;
  stroke-dasharray: 8 7;
  vector-effect: non-scaling-stroke;
}
.hm-map-wrap .vidarbha-focus-frame text {
  font:
    800 16px "IBM Plex Sans",
    Inter,
    sans-serif;
  fill: light-dark(#98692e,#efb061);
  letter-spacing: 0.12em;
  paint-order: stroke;
  stroke: light-dark(#fff,#2a3449);
  stroke-width: 5px;
}
.hm-map-wrap .vidarbha-district-labels {
  pointer-events: none;
}
.hm-map-wrap .district-label-callout line {
  stroke: #5b626c;
  stroke-width: 2.2;
  stroke-linecap: round;
  opacity: 0.95;
}
.hm-map-wrap .district-label-callout rect {
  fill: light-dark(#fff,#171d29);
  fill-opacity: 0.99;
  stroke: #858e9a;
  stroke-width: 1.5;
  filter: drop-shadow(0 3px 6px rgba(22, 55, 44, 0.18));
}
.hm-map-wrap .district-label-callout text {
  font:
    800 19px "IBM Plex Sans",
    Inter,
    sans-serif;
  text-anchor: middle;
  dominant-baseline: central;
  fill: light-dark(#16181c,#eef2f8);
  letter-spacing: -0.025em;
}
.hm-map-foot {
  font-size: 13px;
  color: light-dark(#717b88,#b8c4d8);
  border-top: 1px solid light-dark(#edf1ee,#2a3449);
  padding-top: 10px;
  margin-top: 5px;
  display: flex;
  justify-content: space-between;
  gap: 10px;
}
.hm-section-head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 20px;
  margin: 25px 0 14px;
  padding-top: 22px;
  border-top: 1px solid var(--line);
}
.hm-section-head h2 {
  font:
    800 36px/1 "Bricolage Grotesque",
    sans-serif;
  margin: 5px 0 0;
  color: light-dark(#16181c,#eef2f8);
}
.hm-section-head p {
  font-size: 14px;
  color: light-dark(#79838f,#b8c4d8);
  max-width: 390px;
  margin: 0;
  line-height: 1.5;
}
.eyebrow {
  font-size: 14px;
  line-height: 1.35;
  letter-spacing: 0.14em;
  font-weight: 800;
  color: var(--teal);
  text-transform: uppercase;
  display: block;
}
.overview-kpis {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 10px;
  margin: 8px 0 22px;
}
.kpi {
  min-height: 100px;
  background: light-dark(#f6f8f4,#171d29);
  border: 1px solid var(--line);
  border-radius: 13px;
  padding: 14px 16px;
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
}
.kpi > span {
  font-size: 14px;
  color: light-dark(#6e7884,#b8c4d8);
  font-weight: 650;
}
.kpi > strong {
  font:
    800 27px/1.1 "Bricolage Grotesque",
    sans-serif;
  color: var(--teal-dark);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.kpi small {
  font-size: 14px;
  color: light-dark(#87909b,#b8c4d8);
}
.kpi-ink > strong {
  color: var(--ink);
}
.kpi-amber > strong {
  color: light-dark(#ad7735,#efaf61);
}
.story-teasers {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
}
.story-teaser {
  display: flex;
  flex-direction: column;
  min-height: 210px;
  text-decoration: none;
  background: light-dark(#16181c,#1b2a4d);
  color: #fff;
  border-radius: 17px;
  padding: 18px;
  position: relative;
  overflow: hidden;
  transition:
    transform 0.2s,
    box-shadow 0.2s;
}
.story-teaser:nth-child(2) {
  background: light-dark(#e9f1eb,#202839);
  color: light-dark(#16181c,#eef2f8);
}
.story-teaser:nth-child(3) {
  background: light-dark(#f1eadf,#202839);
  color: light-dark(#4c3b26,#efb061);
}
.story-teaser:hover {
  transform: translateY(-3px);
  box-shadow: 0 12px 26px #16382a12;
}
.story-teaser .eyebrow {
  color: #a4b8d7;
}
.story-teaser:nth-child(2) .eyebrow {
  color: light-dark(#37537c,#619bef);
}
.story-teaser:nth-child(3) .eyebrow {
  color: light-dark(#a97738,#efb061);
}
.story-teaser h3 {
  font:
    800 30px/1 "Bricolage Grotesque",
    sans-serif;
  margin: 9px 0 7px;
  max-width: 310px;
}
.story-teaser p {
  font-size: 14px;
  line-height: 1.5;
  opacity: 0.82;
  max-width: 310px;
  margin: 0;
}
.story-teaser span:last-child {
  margin-top: auto;
  padding-top: 20px;
  font-size: 14px;
  font-weight: 700;
}
.story-teaser .teaser-number {
  position: absolute;
  right: 13px;
  top: 10px;
  font:
    800 68px/1 "Bricolage Grotesque",
    sans-serif;
  opacity: 0.1;
}
.topic-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 10px;
}
.topic-card {
  display: flex;
  flex-direction: column;
  gap: 9px;
  min-height: 170px;
  background: light-dark(#f6f8f4,#171d29);
  border: 1px solid var(--line);
  border-radius: 14px;
  padding: 16px;
  text-decoration: none;
  transition:
    border 0.2s,
    transform 0.2s,
    box-shadow 0.2s;
}
.topic-card:hover {
  border-color: #a4aab3;
  transform: translateY(-2px);
  box-shadow: 0 10px 24px #173c3510;
}
.topic-card-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
}
.topic-tag {
  font-size: 13px;
  font-weight: 800;
  color: light-dark(#89919c,#b8c4d8);
  letter-spacing: 0.12em;
}
.topic-arrow {
  width: 25px;
  height: 25px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  background: light-dark(#edf3ef,#202839);
  color: light-dark(#2f476c,#6199ef);
  font-size: 16px;
}
.topic-card h3 {
  font:
    800 24px/1 "Bricolage Grotesque",
    sans-serif;
  margin: 2px 0;
  color: light-dark(#16181c,#eef2f8);
}
.topic-card p {
  font-size: 14px;
  line-height: 1.5;
  color: light-dark(#6f7884,#b8c4d8);
  margin: 0;
}
.topic-card-bottom {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
  margin-top: auto;
  padding-top: 9px;
  border-top: 1px solid light-dark(#edf1ee,#2a3449);
}
.topic-card-bottom b {
  font:
    700 14px "IBM Plex Sans",
    monospace;
  color: light-dark(#16181c,#eef2f8);
}
.topic-card-bottom small {
  font-size: 13px;
  color: light-dark(#858e9a,#b8c4d8);
  text-align: right;
  line-height: 1.4;
}
.home-source-note {
  font-size: 13px;
  line-height: 1.6;
  color: light-dark(#87909b,#b8c4d8);
  margin-top: 20px;
}
.home-coverage {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 8px;
  margin: -6px 0 24px;
}
.home-coverage > div {
  display: flex;
  align-items: center;
  gap: 10px;
  background: light-dark(#edf3ef,#202839);
  border: 1px solid light-dark(#e0e9e3,#2a3449);
  border-radius: 12px;
  padding: 11px 13px;
  min-width: 0;
}
.home-coverage b {
  font:
    800 22px/1 "Bricolage Grotesque",
    sans-serif;
  color: light-dark(#16181c,#eef2f8);
  white-space: nowrap;
}
.home-coverage span {
  font-size: 13px;
  line-height: 1.4;
  color: light-dark(#67707c,#b8c4d8);
}
.story-teaser .teaser-stat {
  display: block;
  font:
    800 clamp(25px, 3vw, 37px) / 1 "Bricolage Grotesque",
    sans-serif;
  letter-spacing: -0.01em;
  margin: 16px 0 4px;
  color: inherit;
}
.story-teaser h3 {
  margin-top: 5px;
}
.topic-card-bottom small {
  max-width: 56%;
}
.home-period-note {
  font-size: 13px;
  color: light-dark(#7f8894,#b8c4d8);
  line-height: 1.5;
  margin: 8px 0 0;
}
@media (max-width: 800px) {
  .home-coverage {
    grid-template-columns: 1fr 1fr;
  }
}
@media (max-width: 560px) {
  .home-coverage {
    grid-template-columns: 1fr 1fr;
    gap: 6px;
  }
  .home-coverage > div {
    padding: 9px;
  }
  .home-coverage b {
    font-size: 22px;
  }
  .story-teaser .teaser-stat {
    font-size: 34px;
  }
}

@media (max-width: 1050px) {
  .hm-hero {
    grid-template-columns: 1fr 1fr;
    gap: 20px;
  }
  .topic-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .story-teaser h3 {
    font-size: 29px;
  }
}
@media (max-width: 800px) {
  .hm {
    padding: 18px 16px 45px;
  }
  .hm-hero {
    grid-template-columns: 1fr;
    gap: 20px;
  }
  .hm-hero-copy {
    max-width: 730px;
  }
  .hm h1 {
    font-size: 70px;
  }
  .story-teasers {
    grid-template-columns: 1fr 1fr;
  }
  .hm-section-head {
    align-items: flex-start;
    flex-direction: column;
  }
}
@media (max-width: 560px) {
  .hm {
    padding: 16px 12px 38px;
  }
  .hm h1 {
    font-size: 58px;
  }
  .hm-hero {
    gap: 18px;
  }
  .hm-map-wrap {
    padding: 10px;
  }
  .hm-map-head {
    align-items: flex-start;
  }
  .hm-map-head > div {
    align-items: flex-start;
    flex-direction: column;
    gap: 5px;
  }
  .hm-map-replay {
    font-size: 13px;
    padding: 7px 9px;
  }
  .hm-map-canvas {
    min-height: 230px;
  }
  .hm-map-wrap .map {
    min-height: 230px;
    max-height: 320px;
  }
  .hm-map-foot {
    font-size: 13px;
    flex-direction: column;
    gap: 4px;
  }
  .hm-section-head h2 {
    font-size: 34px;
  }
  .story-teasers {
    grid-template-columns: 1fr;
  }
  .story-teaser:last-child {
    grid-column: auto;
  }
  .story-teaser {
    min-height: 175px;
  }
  .topic-grid {
    grid-template-columns: 1fr;
  }
  .topic-card {
    min-height: 145px;
  }
  .topic-card h3 {
    font-size: 25px;
  }
  .kpi {
    padding: 11px;
  }
  .kpi > strong {
    font-size: 26px;
  }
  .overview-kpis {
    gap: 7px;
  }
}
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    scroll-behavior: auto !important;
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
`;

type JsonRecord = Record<string, any>;
const DIVISION: Record<string, string> = {
  Akola: "Amravati",
  Amravati: "Amravati",
  Buldhana: "Amravati",
  Washim: "Amravati",
  Yavatmal: "Amravati",
  Bhandara: "Nagpur",
  Chandrapur: "Nagpur",
  Gadchiroli: "Nagpur",
  Gondia: "Nagpur",
  Nagpur: "Nagpur",
  Wardha: "Nagpur",
};
const DISTRICTS = Object.keys(DIVISION);

const STATE_LABELS = new Set([
  "Rajasthan",
  "Gujarat",
  "Madhya Pradesh",
  "Uttar Pradesh",
  "Maharashtra",
  "Chhattisgarh",
  "Telangana",
  "Karnataka",
  "Odisha",
  "West Bengal",
  "Tamil Nadu",
  "Assam",
]);
const STATE_LABEL_OFFSETS: Record<string, [number, number]> = {
  Rajasthan: [0, -2],
  Gujarat: [-8, 0],
  "Madhya Pradesh": [0, -8],
  "Uttar Pradesh": [-8, -7],
  Maharashtra: [0, 15],
  Chhattisgarh: [13, -4],
  Telangana: [14, 2],
  Karnataka: [-8, 7],
  Odisha: [11, 1],
  "West Bengal": [13, -2],
  "Tamil Nadu": [8, 6],
  Assam: [13, -1],
};
const DISTRICT_LABEL_OFFSETS: Record<string, [number, number]> = {
  Akola: [-48, -15],
  Amravati: [0, -39],
  Bhandara: [48, -25],
  Buldhana: [-42, 22],
  Chandrapur: [47, -9],
  Gadchiroli: [47, 29],
  Gondia: [48, 34],
  Nagpur: [-37, -36],
  Wardha: [22, -35],
  Washim: [33, 29],
  Yavatmal: [-7, 39],
};
const INDIA_VIEWBOX = [0, 0, 1000, 680] as const;

function numberFormat(value: number, decimals = 0) {
  return Number.isFinite(value)
    ? value.toLocaleString("en-IN", {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
      })
    : "—";
}
function compact(value: number, decimals = 1) {
  if (!Number.isFinite(value)) return "—";
  if (Math.abs(value) >= 10_000_000)
    return `${numberFormat(value / 10_000_000, decimals)} cr`;
  if (Math.abs(value) >= 100_000)
    return `${numberFormat(value / 100_000, decimals)} lakh`;
  if (Math.abs(value) >= 1_000) return `${numberFormat(value / 1_000, decimals)}k`;
  return numberFormat(value, decimals);
}
function toNumber(value: unknown): number {
  if (value == null || value === "") return NaN;
  const parsed = Number(String(value).replace(/,/g, "").trim());
  return Number.isFinite(parsed) ? parsed : NaN;
}

function readMetric(
  row: JsonRecord | null | undefined,
  key: string,
  extra?: string,
): number {
  if (!row) return NaN;
  const primary = toNumber(row[key]);
  if (!Number.isFinite(primary)) return NaN;
  if (!extra) return primary;
  const secondary = toNumber(row[extra]);
  return Number.isFinite(secondary) ? primary + secondary : NaN;
}

function normalize(value: unknown) {
  return String(value ?? "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]/g, "");
}
const DISTRICT_ALIASES: Record<string, string> = {
  ahmednagar: "ahilyanagar",
  ahilyanagar: "ahilyanagar",
  aurangabad: "chhatrapatisambhajinagar",
  chhatrapatisambhajinagar: "chhatrapatisambhajinagar",
  osmanabad: "dharashiv",
  dharashiv: "dharashiv",
  nandedwaghala: "nanded",
};
function canonicalDistrict(value: unknown) {
  const key = normalize(value);
  return DISTRICT_ALIASES[key] ?? key;
}
function recordsFrom(json: any): JsonRecord[] {
  return json?.important_indicators ?? json?.data ?? [];
}
function findDistrictRecord(records: JsonRecord[], district: string) {
  const target = canonicalDistrict(district);
  return records.find((record) => {
    if (record.StateName && normalize(record.StateName) !== "maharashtra") return false;
    return canonicalDistrict(record.district ?? record.DistrictName) === target;
  });
}

function useJSON(url: string) {
  const [data, setData] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => {
    const controller = new AbortController();
    setData(null);
    setError(null);
    fetch(url, { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error(`Could not load ${url} (${response.status})`);
        return response.json();
      })
      .then(setData)
      .catch((reason: unknown) => {
        if (!controller.signal.aborted)
          setError(reason instanceof Error ? reason.message : "Unable to load data");
      });
    return () => controller.abort();
  }, [url]);
  return data ? { ...data, __loadError: error } : error ? { __loadError: error } : null;
}

function fixGeoFeature(feature: any): any {
  if (geoArea(feature) < 2 * Math.PI) return feature;
  const geometry = feature.geometry;
  const reverseRings = (rings: any[]) => rings.map((ring) => [...ring].reverse());
  return {
    ...feature,
    geometry: {
      ...geometry,
      coordinates:
        geometry.type === "Polygon"
          ? reverseRings(geometry.coordinates)
          : geometry.coordinates.map(reverseRings),
    },
  };
}

function IndiaMap({
  selected,
  onSelect,
}: {
  selected: string;
  onSelect: (name: string) => void;
}) {
  const india = useJSON("/data/india-states.geojson");
  const vidarbha = useJSON("/data/districts.geojson");
  const svgRef = useRef<SVGSVGElement>(null);
  const [stage, setStage] = useState<"india" | "zooming" | "vidarbha">("india");
  const [replayKey, setReplayKey] = useState(0);
  const [hovered, setHovered] = useState("");

  const mapModel = useMemo(() => {
    if (!india?.features || !vidarbha?.features) return null;
    const states = india.features.map(fixGeoFeature);
    const districts = vidarbha.features.map(fixGeoFeature);
    const projection = geoMercator().fitExtent(
      [
        [24, 22],
        [976, 658],
      ],
      { type: "FeatureCollection", features: states } as any,
    );
    const path = geoPath(projection);
    const [[minX, minY], [maxX, maxY]] = path.bounds({
      type: "FeatureCollection",
      features: districts,
    } as any);

    const centerX = (minX + maxX) / 2;
    const centerY = (minY + maxY) / 2;
    let targetWidth = (maxX - minX) * 1.34;
    let targetHeight = (maxY - minY) * 1.42;
    const aspect = INDIA_VIEWBOX[2] / INDIA_VIEWBOX[3];
    if (targetWidth / targetHeight < aspect) targetWidth = targetHeight * aspect;
    else targetHeight = targetWidth / aspect;

    const targetViewBox = [
      centerX - targetWidth / 2,
      centerY - targetHeight / 2,
      targetWidth,
      targetHeight,
    ];
    const zoomFactor = INDIA_VIEWBOX[2] / targetWidth;

    const stateLabels = states
      .filter((feature: any) => STATE_LABELS.has(feature.properties?.name))
      .map((feature: any) => {
        const [x, y] = path.centroid(feature);
        const [dx, dy] = STATE_LABEL_OFFSETS[feature.properties.name] ?? [0, 0];
        return { name: String(feature.properties.name), x: x + dx, y: y + dy };
      });

    const districtLabels = districts.map((feature: any) => {
      const name = String(feature.properties?.name ?? "");
      const [x, y] = path.centroid(feature);
      const [dx, dy] = DISTRICT_LABEL_OFFSETS[name] ?? [0, 0];
      const width = Math.max(76, Math.min(142, name.length * 10 + 22));
      return { name, x, y, dx, dy, width };
    });

    return {
      states,
      districts,
      path,
      targetViewBox,
      zoomFactor,
      stateLabels,
      districtLabels,
      focusRect: {
        x: minX - (maxX - minX) * 0.08,
        y: minY - (maxY - minY) * 0.08,
        width: (maxX - minX) * 1.16,
        height: (maxY - minY) * 1.16,
      },
    };
  }, [india?.features, vidarbha?.features]);

  // Start with all of India, pause briefly, then smoothly zoom to Vidarbha over 3 seconds.
  useEffect(() => {
    if (!mapModel || !svgRef.current) return;
    const svg = svgRef.current;
    const fullView = [...INDIA_VIEWBOX];
    const targetView = mapModel.targetViewBox;
    const viewBoxText = (values: number[]) =>
      values.map((value) => value.toFixed(2)).join(" ");

    svg.setAttribute("viewBox", viewBoxText(fullView));
    setStage("india");

    const reducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) {
      svg.setAttribute("viewBox", viewBoxText(targetView));
      setStage("vidarbha");
      return;
    }

    let frame = 0;
    const startTimer = window.setTimeout(() => {
      setStage("zooming");
      const startedAt = performance.now();
      const duration = 3000;
      const animate = (now: number) => {
        const progress = Math.min(1, (now - startedAt) / duration);
        const eased = 1 - Math.pow(1 - progress, 3);
        const currentView = fullView.map(
          (value, index) => value + (targetView[index] - value) * eased,
        );
        svg.setAttribute("viewBox", viewBoxText(currentView));

        if (progress < 1) {
          frame = window.requestAnimationFrame(animate);
        } else {
          svg.setAttribute("viewBox", viewBoxText(targetView));
          setStage("vidarbha");
        }
      };
      frame = window.requestAnimationFrame(animate);
    }, 850);

    return () => {
      window.clearTimeout(startTimer);
      window.cancelAnimationFrame(frame);
    };
  }, [mapModel, replayKey]);

  if (!india?.features || !vidarbha?.features || !mapModel) {
    const error = india?.__loadError || vidarbha?.__loadError;
    return (
      <div className="hm-map-canvas">
        <p style={{ padding: 24, color: "light-dark(#6e7884,#b8c4d8)", fontSize: 12, textAlign: "center" }}>
          {error || "Loading India map…"}
        </p>
      </div>
    );
  }

  return (
    <div className="hm-map-inner">
      <div className="hm-map-head">
        <div>
          <b>Explore the geography</b>
          <span className={`hm-map-stage stage-${stage}`}>
            {stage === "india"
              ? "INDIA · NATIONAL VIEW"
              : stage === "zooming"
                ? "MOVING INTO VIDARBHA"
                : "VIDARBHA · 11 DISTRICTS"}
          </span>
        </div>
        <button
          type="button"
          className="hm-map-replay"
          onClick={() => setReplayKey((value) => value + 1)}
          title="Replay the India to Vidarbha map journey"
         aria-label="Replay journey">
          ↻
        </button>
      </div>

      <div className={`hm-map-canvas map-stage-${stage}`}>
        <svg
          ref={svgRef}
          viewBox="0 0 1000 680"
          className="map"
          role="group"
          aria-label="Map of India zooming into the eleven districts of Vidarbha"
          preserveAspectRatio="xMidYMid meet"
        >
          <g className="india-states-layer">
            {mapModel.states.map((feature: any) => {
              const name = String(feature.properties?.name ?? "");
              return (
                <path
                  key={name}
                  d={mapModel.path(feature) ?? ""}
                  className={`st ${name === "Maharashtra" ? "mh" : ""}`}
                >
                  <title>{name}</title>
                </path>
              );
            })}
          </g>

          <g className="vidarbha-district-layer">
            {mapModel.districts.map((feature: any) => {
              const name = String(feature.properties?.name ?? "");
              const isSelected = selected === name;
              return (
                <g
                  key={name}
                  className={`hm-district-hit ${selected && !isSelected ? "dim" : ""}`}
                  role="button"
                  tabIndex={0}
                  aria-label={`Select ${name} district`}
                  aria-pressed={isSelected}
                  onClick={() => onSelect(name)}
                  onMouseEnter={() => setHovered(name)}
                  onMouseLeave={() => setHovered("")}
                  onFocus={() => setHovered(name)}
                  onBlur={() => setHovered("")}
                  onKeyDown={(event: KeyboardEvent<SVGGElement>) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      onSelect(name);
                    }
                  }}
                >
                  <path
                    d={mapModel.path(feature) ?? ""}
                    className="ds"
                    style={{ fill: isSelected ? "#d9a21b" : "light-dark(#9098a3,#2c3b5e)" }}
                  >
                    <title>{`${name} · Vidarbha district · Select to explore indicators`}</title>
                  </path>
                </g>
              );
            })}
          </g>

          {mapModel.districts


            .filter((feature: any) => [selected, hovered].includes(feature.properties?.name))


            .map((feature: any) => (


              <path key={feature.properties.name} className="ds-selected" d={mapModel.path(feature) ?? ""} />


            ))}


          <g className="vidarbha-focus-frame" opacity={stage === "india" ? 1 : 0}>
            <rect
              x={mapModel.focusRect.x}
              y={mapModel.focusRect.y}
              width={mapModel.focusRect.width}
              height={mapModel.focusRect.height}
              rx="9"
            />
            <text x={mapModel.focusRect.x + 5} y={mapModel.focusRect.y - 12}>
              VIDARBHA REGION
            </text>
          </g>

          <g className="india-state-labels" opacity={stage === "india" ? 1 : 0}>
            {mapModel.stateLabels.map((label: any) => (
              <text key={label.name} x={label.x} y={label.y}>
                {label.name}
              </text>
            ))}
          </g>

          <g
            className="vidarbha-district-labels"
            opacity={stage === "india" ? 0 : 1}
            style={{
              transition: "opacity 900ms ease",
              transitionDelay: stage === "zooming" ? "1500ms" : "0ms",
            }}
          >
            {mapModel.districtLabels.map((label: any) => (
              <g
                key={label.name}
                transform={`translate(${label.x} ${label.y}) scale(${1 / mapModel.zoomFactor})`}
                className="district-label-callout"
              >
                <line x1="0" y1="0" x2={label.dx} y2={label.dy} />
                <g transform={`translate(${label.dx} ${label.dy})`}>
                  <rect
                    x={-label.width / 2}
                    y="-17"
                    width={label.width}
                    height="34"
                    rx="9"
                  />
                  <text x="0" y="1">
                    {label.name}
                  </text>
                </g>
              </g>
            ))}
          </g>
        </svg>
      </div>

      <div className="hm-map-foot">
        <span>
          {stage === "india"
            ? "Starting with the full Indian geography"
            : stage === "zooming"
              ? "A 3-second journey from India to Vidarbha"
              : "All 11 district names are shown · Select any district"}
        </span>
        <span>India → Maharashtra → Vidarbha</span>
      </div>
    </div>
  );
}


function stateRows(json: any): JsonRecord[] {
  const seen = new Map<string, JsonRecord>();
  for (const r of recordsFrom(json)) {
    if (r.StateName && normalize(r.StateName) !== "maharashtra") continue;
    const key = canonicalDistrict(r.district ?? r.DistrictName);
    if (key && !/total|maharashtra/.test(key) && !seen.has(key)) seen.set(key, r);
  }
  return [...seen.values()];
}

function findKey(rows: JsonRecord[], tests: RegExp[]) {
  const keys = Object.keys(rows[0] ?? {});
  for (const test of tests) {
    const hit = keys.find((k) => test.test(k));
    if (hit) return hit;
  }
  return "";
}

function districtRows(json: any, key: string): Row[] {
  const rows = stateRows(json);
  return DISTRICTS.map((name) => ({
    name,
    value: readMetric(findDistrictRecord(rows, name), key),
  }))
    .filter((r) => Number.isFinite(r.value))
    .sort((a, b) => b.value - a.value);
}

const total = (values: number[]) =>
  values.filter(Number.isFinite).reduce((a, b) => a + b, 0);

type CardData = {
  href: string; title: string; tone: string; big: string; note: string;
  facts: [string, string][]; inside: string[]; children: ReactNode;
};

// Counts the first number inside a label such as "₹1.3 lakh cr" up to its value.
function CountUp({ text, run }: { text: string; run: boolean }) {
  const [t, setT] = useState(0);
  useEffect(() => {
    if (!run) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return setT(1);
    let frame = 0, start = 0;
    const tick = (now: number) => {
      start ||= now;
      const p = Math.min(1, (now - start) / 1400);
      setT(1 - (1 - p) ** 3);
      if (p < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [run]);
  return <>{t === 1 ? text : text.replace(/\d[\d,]*(\.\d+)?/, (m, d) => (Number(m.replace(/,/g, "")) * t).toLocaleString("en-IN", { minimumFractionDigits: d ? d.length - 1 : 0, maximumFractionDigits: d ? d.length - 1 : 0 }))}</>;
}

function InsightCard({ href, title, tone, big, note, facts, inside, children }: CardData) {
  const ref = useRef<HTMLElement>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const watch = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setSeen(true); watch.disconnect(); }
    }, { threshold: 0.3 });
    watch.observe(ref.current!);
    return () => watch.disconnect();
  }, []);

  return (
    <article ref={ref} className={`in-card ${tone}${seen ? " seen" : ""}`}>
      <header><h3>{title}</h3>
        <a className="in-go" href={`#/${href}`} aria-label={`Open ${title} dashboard`}>↗</a>
      </header>
      <div><strong className="in-big"><CountUp key={big} text={big} run={seen} /></strong><p>{note}</p></div>
      {children}
      <dl>{facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
      <footer><span>Inside: {inside.join(", ")}</span></footer>
    </article>
  );
}

// Vidarbha (or the selected district) against the Maharashtra total.
function shareOf(json: any, key: string, selected: string) {
  const state = stateRows(json);
  const rows = districtRows(json, key);
  const all = total(state.map((r) => readMetric(r, key)));
  const part = selected
    ? (rows.find((r) => r.name === selected)?.value ?? NaN)
    : total(rows.map((r) => r.value));
  const who = selected || "Vidarbha";
  // A share of Maharashtra needs rows beyond the 11 Vidarbha districts.
  if (!rows.length || !Number.isFinite(part))
    return { rows, value: "—", note: "Data not available." };
  if (state.length <= DISTRICTS.length || !all)
    return { rows, value: compact(part), note: `${who} total. Maharashtra total is not in this file.` };
  return {
    rows,
    pct: (part / all) * 100,
    value: `${numberFormat((part / all) * 100, 1)}%`,
    note: `${who}'s share of Maharashtra: ${compact(part)} of ${compact(all)}.`,
  };
}

const pick = (list: any[], nameKey: string, value: (r: any) => unknown): Row[] =>
  DISTRICTS.map((name) => ({ name, value: Number(value(list.find((r) => normalizeDistrict(r[nameKey]) === normalizeDistrict(name)) ?? {})) }))
    .filter((r) => Number.isFinite(r.value)).sort((a, b) => b.value - a.value);
const sumOf = (rows: Row[]) => total(rows.map((r) => r.value));
const pctOf = (a: number, b: number) => (b ? `${numberFormat((a / b) * 100, 1)}%` : "—");

// A chart with a heading that says what it shows and one line with the main finding.
function Block({ title, point, children }: { title: string; point: string; children: ReactNode }) {
  return (
    <div className="in-block">
      <h4>{title}</h4>
      {point && <p className="in-point">{point}</p>}
      {children}
    </div>
  );
}

function leader(rows: Row[], format: (n: number) => string, selected: string) {
  if (selected) {
    const i = rows.findIndex((r) => r.name === selected);
    return i < 0 ? "" : `${selected} ranks #${i + 1} of ${rows.length} with ${format(rows[i].value)}.`;
  }
  const [a, b] = rows;
  return a && b && b.value > 0 ? `${a.name} leads with ${format(a.value)}, ${(a.value / b.value).toFixed(1)}× of ${b.name} in second place.` : "";
}

const oneIn = (pct: number | undefined, thing: string) => (pct ? `About 1 in every ${Math.round(100 / pct)} ${thing} in Maharashtra.` : "");


function Insights({ selected }: { selected: string }) {
  const est = useJSON("/data/via/1789033680295_maharashtra.json");
  const credit: any = useJSON("/data/via/district_wise_annual_credit_plan.json");
  const manu: any = useJSON("/data/via/sixth_economic_census_2013_maharashtra_table_4_6.json");
  const msme: any = useJSON("/data/via/uam_msme.json");
  const factory: any = useJSON("/data/via/factory_statistics_2012_maharashtra_district_factories_workers.json");
  const gddp: any = useJSON("/data/via/maharashtra_real_gddp_2022_23_to_2024_25.json");
  const exp: any = useJSON("/data/via/district_exports_2025_2026_ytd.json");
  const upi: any = useJSON("/data/via/upi_2026_jan_oct_master.json");
  const estRows = stateRows(est);

  const fList = factory?.districts ?? [];
  const fWorkers = pick(fList, "district_name", (r) => r.no_of_workers);
  const fUnits = pick(fList, "district_name", (r) => r.no_of_factories);
  const perFactory = pick(fList, "district_name", (r) => r.no_of_workers / r.no_of_factories);

  const gList: any[] = gddp?.districts ?? [];
  const years = Object.keys(gList[0]?.real_gddp_crore ?? {});
  const gRows = pick(gList, "district_name", (r) => r.real_gddp_crore?.[years[years.length - 1]]);
  const trend = years.map((y) => {
    const rows = pick(gList, "district_name", (r) => r.real_gddp_crore?.[y]);
    return { name: y, value: selected ? (rows.find((r) => r.name === selected)?.value ?? 0) : sumOf(rows) };
  });
  const gState = Number(gddp?.state_total?.real_gddp_crore?.[years[years.length - 1]]);
  const mhOf = (key: string) => total(stateRows(est).map((r) => readMetric(r, key)).filter(Number.isFinite));
  const gvaKey = findKey(estRows, [/gva.*per.*estab/i, /gva.*estab/i]);
  const gva = districtRows(est, gvaKey);
  const mhGva = mhOf(gvaKey) / (stateRows(est).map((r) => readMetric(r, gvaKey)).filter(Number.isFinite).length || 1);

  const eList: any[] = exp?.records ?? [];
  const e26 = pick(eList, "district_name", (r) => r.export_2026_ytd_usd_million);
  const e25 = pick(eList, "district_name", (r) => r.export_2025_usd_million);

  const months = Object.entries<any>(upi?.monthly_data ?? {});
  const isMh = (r: any) => normalize(r.state_or_union_territory) === "maharashtra";
  const upiLatest: Row[] = [];
  let mhValue = 0, indiaValue = 0, upiMonth = "";
  for (const [month, data] of months) {
    const mh = (data.records as any[]).filter((r) => isMh(r) && r.district);
    if (!mh.length) continue;
    const rows = DISTRICTS.map((name) => ({ name, value: total(mh.filter((r) => normalizeDistrict(r.district) === normalizeDistrict(name)).map((r) => Number(r.value_inr_crore))) })).sort((a, b) => b.value - a.value);
    upiLatest.splice(0, upiLatest.length, ...rows);
    upiMonth = month;
    mhValue = total(mh.map((r) => Number(r.value_inr_crore)));
    indiaValue = total((data.records as any[]).map((r) => Number(r.value_inr_crore)));
  }

  const who = selected || "Vidarbha";
  const val = (rows: Row[]) => (selected ? (rows.find((r) => r.name === selected)?.value ?? 0) : sumOf(rows));
  const rank = (rows: Row[]) => (selected ? `#${rows.findIndex((r) => r.name === selected) + 1} of ${rows.length}` : (rows[0]?.name ?? "—"));
  const lead = selected ? "Rank in Vidarbha" : "Top district";
  const cr = (n: number) => `₹${compact(n)} cr`;
  // Source values are USD million. One rate for both years: 92.85 rupees per dollar (close of 23 December 2026).
  const inr = (n: number) => cr((n * USD_INR) / 10);
  const fullCr = (n: number) => `₹${numberFormat(Math.round((n * USD_INR) / 10))} crore`;
  const mhExports = Number(exp?.summary?.export_2026_ytd_total_usd_million);
  const exportShare = mhExports ? (val(e26) / mhExports) * 100 : 0;
  const short = (n: number) => compact(n);
  const plan = districtRows(credit, "total_plan");
  const planShare = shareOf(credit, "total_plan", selected);
  const manuRows = pick(manu?.districts ?? [], "district_name", (r) => r.combined?.total);
  const manuHired = pick(manu?.districts ?? [], "district_name", (r) => r.combined?.with_at_least_one_hired_worker);
  const manuMh = Number(manu?.state_total?.combined?.total);
  const msmeList: any[] = (msme?.data ?? []).filter((r: any) => normalize(r.StateName) === "maharashtra");
  const msmeRows = pick(msmeList, "DistrictName", (r) => r.TotalNoOfApplication);
  const msmeMh = total(msmeList.map((r) => Number(r.TotalNoOfApplication)));
  const sizes = ["Micro", "Small", "Medium"].map((name) => ({ name, value: val(pick(msmeList, "DistrictName", (r) => r[`TotalNoOf_${name}`])) }));

  return (
    <section>
      <div className="hm-section-head">
        <h2>{who} in Maharashtra</h2>
        <p>Tap the arrow on a card to open its dashboard.</p>
      </div>
      <div className="in-grid">
        <InsightCard href="real-gddp" title="Real GDDP" tone="s7" big={cr(val(gRows))} note={`${who}, ${years[years.length - 1] ?? ""}, constant prices`}
          facts={[[lead, rank(gRows)], ["Growth over period", trend[0]?.value ? pctOf(trend[trend.length - 1].value - trend[0].value, trend[0].value) : "—"], ["Of Maharashtra", pctOf(val(gRows), gState)]]} inside={["divisions", "Vidarbha vs rest", "yearly trend"]}>
          <Block title="Vidarbha vs Maharashtra" point={`${who} produces ${pctOf(val(gRows), gState)} of Maharashtra's real GDDP.`}>
            <Bars rows={[{ name: "Maharashtra", value: gState }, { name: who, value: val(gRows) }]} format={cr} />
          </Block>
          <Block title="District share of Vidarbha's GDDP" point={leader(gRows, cr, selected)}>
            <Donut rows={gRows} format={cr} />
          </Block>
        </InsightCard>
        <InsightCard href="upi-statistics" title="UPI payments" tone="s5 tint gold" big={cr(val(upiLatest))} note={upiMonth ? `${who}, value in ${upiMonth} 2026` : "Loading UPI data…"}
          facts={[[lead, rank(upiLatest)], ["Vidarbha in Maharashtra", pctOf(sumOf(upiLatest), mhValue)], ["Maharashtra in India", pctOf(mhValue, indiaValue)]]} inside={["India to district drill-down", "monthly trend"]}>
          <Block title="Maharashtra in India, Vidarbha in Maharashtra" point={upiLatest[0] ? `Highest contributor in Vidarbha: ${upiLatest[0].name}, ${cr(upiLatest[0].value)} (${pctOf(upiLatest[0].value, sumOf(upiLatest))}).` : ""}>
            <div className="in-two">
              <div>{indiaValue > 0 && <Gauge pct={(mhValue / indiaValue) * 100} />}<small>Maharashtra share of India</small></div>
              <div>{mhValue > 0 && <Gauge pct={(sumOf(upiLatest) / mhValue) * 100} />}<small>Vidarbha share of Maharashtra</small></div>
            </div>
            <Bars rows={upiLatest} format={cr} selected={selected} />
          </Block>
        </InsightCard>
        <InsightCard href="district-exports" title="Exports" tone="s5 amber" big={inr(val(e26))} note={`${who}, 2026 year to date`}
         
          facts={[[lead, rank(e26)], ["Full year 2025", inr(val(e25))], ["Of Maharashtra, 2026", pctOf(val(e26), Number(exp?.summary?.export_2026_ytd_total_usd_million))]]} inside={["district export values", "2025 vs 2026 YTD"]}>
          {exportShare > 0 && (
            <div className="in-story">
              <div>
                <h4>About ₹{numberFormat(exportShare, exportShare < 0.1 ? 2 : 1)} of every ₹100</h4>
                <p>{selected ? `${selected} district` : "Vidarbha’s 11 districts"} exported goods worth {fullCr(val(e26))} in 2026 so far, out of the state’s {fullCr(mhExports)}.</p>
                <small>Converted from USD at ₹{USD_INR} per dollar (23 Dec 2026).</small>
              </div>
              <div className="in-dots" role="img" aria-label={`${numberFormat(exportShare, exportShare < 0.1 ? 2 : 1)}% of state exports`}>
                {Array.from({ length: 100 }, (_, i) => (
                  <i key={i} style={{ background: `linear-gradient(90deg,#e5c18a ${Math.max(0, Math.min(1, exportShare - i)) * 100}%,light-dark(#3b3d42,#98a6bf) 0)` }} />
                ))}
              </div>
            </div>
          )}
          <Block title={"Top 5 exporting districts, 2026 year to date"} point={leader(e26, inr, selected)}>
            <Bars rows={e26} format={inr} selected={selected} />
          </Block>
        </InsightCard>
        <InsightCard href="establishment-indicators?m=gva_per_establishment" title="GVA per establishment" tone="s7 tint violet" big={selected ? short(val(gva)) : `${gva[0]?.name ?? "—"} leads`} note={selected || `${short(gva[0]?.value ?? 0)} per establishment, the highest in Vidarbha`}
          facts={[[lead, rank(gva)], ["Highest", short(gva[0]?.value ?? 0)], ["Lowest", gva[gva.length - 1]?.name ?? "—"]]} inside={["district contributions", "GVA indicators"]}>
          <Block title="GVA per establishment (₹), all 11 districts" point={`${leader(gva, short, selected)} Maharashtra district average: ${short(mhGva)}.`}>
            <Columns rows={gva} format={short} selected={selected} lollipop />
          </Block>
        </InsightCard>
        <InsightCard href="factory-statistics" title="Factories" tone="s12 tint rose" big={numberFormat(val(fUnits))} note={`Working factories in ${who}, 2012`}
         
          facts={[["Factory workers", compact(val(fWorkers))], ["Most workers", fWorkers[0]?.name ?? "—"], ["Most workers per factory", perFactory[0]?.name ?? "—"]]} inside={["factories by district", "workers by district"]}>
          <div className="in-two">
            <Block title="Workers per factory" point={perFactory[1] ? `${perFactory[0].name} leads with ${numberFormat(perFactory[0].value, 1)}; ${perFactory[1].name} is next at ${numberFormat(perFactory[1].value, 1)}.` : ""}>
              <Columns rows={perFactory} format={(n) => numberFormat(n)} selected={selected} />
            </Block>
            <Block title="Total factory workers" point={fWorkers[0] ? `${fWorkers[0].name} employs the most: ${short(fWorkers[0].value)}.` : ""}>
              <Columns rows={fWorkers} format={short} selected={selected} />
            </Block>
          </div>
        </InsightCard>
        <InsightCard href="credit-plan" title="Govt Credit Plan" tone="s7 tint maroon" big={cr(val(plan))} note={`${planShare.note} Plan year 2025–26.`}
          facts={[[lead, rank(plan)], ["Share of Maharashtra", planShare.value]]} inside={["sector mix", "crop lending", "priority vs NPS"]}>
          <Block title="Where the credit plan goes, by district" point={leader(plan, cr, selected)}>
            <Donut rows={plan} format={cr} pie />
          </Block>
        </InsightCard>
        <InsightCard href="manufacturing-employment" title="Manufacturing employment" tone="s5" big={compact(val(manuRows))} note={`${who} manufacturing workers, Economic Census 2013`}
          facts={[[lead, rank(manuRows)], ["With hired workers", pctOf(val(manuHired), val(manuRows))]]} inside={["rural and urban split", "hired workers"]}>
          <Block title="Top 5 districts by manufacturing workers" point={`${who} has ${pctOf(val(manuRows), manuMh)} of Maharashtra's manufacturing workers.`}>
            <Bars rows={manuRows} format={short} selected={selected} />
          </Block>
        </InsightCard>
        <InsightCard href="uam-msme" title="MSME registrations" tone="s12" big={compact(val(msmeRows))} note={`${who}: ${pctOf(val(msmeRows), msmeMh)} of Maharashtra's Udyog Aadhaar applications`}
          facts={[[lead, rank(msmeRows)], ["Micro share", pctOf(sizes[0].value, val(msmeRows))]]} inside={["enterprise size", "district comparison"]}>
          <div className="in-two">
            <Block title="Registrations by district" point={leader(msmeRows, short, selected)}>
              <Columns rows={msmeRows} format={short} selected={selected} />
            </Block>
            <Block title="Registrations by enterprise size" point={`Micro units are ${pctOf(sizes[0].value, val(msmeRows))} of the total.`}>
              <Donut rows={sizes} format={short} />
            </Block>
          </div>
        </InsightCard>
      </div>
    </section>
  );
}

const HERO_CSS = `
.in-grid{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:16px}
.in-card{--a:light-dark(#2346c7,#6180ef);grid-column:span 6;display:flex;flex-direction:column;gap:14px;padding:22px;min-width:0;border-radius:24px;border:1px solid light-dark(#fff,#2a3449);background:linear-gradient(160deg,light-dark(#fff,#171d29),light-dark(#f3f6f1,#202839));color:light-dark(#16181c,#eef2f8)}
.in-card.s7{grid-column:span 7}.in-card.s5{grid-column:span 5}.in-card.s12{grid-column:1/-1}
.in-card.teal{--a:light-dark(#0f8b7c,#61efde)}.in-card.amber{--a:light-dark(#b7791f,#efb561)}.in-card.dark{--a:#8db3ff;background:light-dark(#14233d,#1b2a4d);border-color:light-dark(#14233d,#4a5874);color:#f4f7fb}
.in-card.gold{--a:light-dark(#a87b00,#f5c542)}
.in-card.violet{--a:light-dark(#8b2fc9,#cf8bff)}
.in-card.rose{--a:light-dark(#c92a5e,#ff7ba3)}
.in-card.maroon{--a:light-dark(#8b0f14,#e5565b)}
.in-card.sage{--a:light-dark(#5f7f56,#a9c99a)}
.in-card.tint{background:linear-gradient(160deg,color-mix(in srgb,var(--a) 7%,light-dark(#fff,#171d29)),color-mix(in srgb,var(--a) 17%,light-dark(#fff,#171d29)));border-color:color-mix(in srgb,var(--a) 45%,transparent)}
.in-card.tint .in-go{color:light-dark(#fff,#0b1020)}
.in-card.rose .ch-cols .on i{background:currentColor}
.in-card .ch-area.ch-line{flex:1;max-height:none;min-height:240px}
.ch-line text{fill:currentColor;font-size:11px}.ch-line .on text{font-weight:800}
.in-card header{display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap}
.in-card h3{margin:0;font-size:17px}
.in-big{display:block;font:800 38px/1.05 "Bricolage Grotesque",sans-serif;color:var(--a)}
.in-card p{margin:4px 0 0;font-size:13px;opacity:.75}
.in-card dl{display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:8px;margin:auto 0 0}
.in-card dl div{padding:9px 12px;border-radius:14px;background:#8a949e1f}
.in-card dt{font-size:11px;opacity:.7}.in-card dd{margin:0;font-weight:700;font-size:15px}
.in-card footer{display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;font-size:12px}
.in-go{margin-left:auto;width:38px;height:38px;display:grid;place-items:center;border-radius:50%;background:var(--a);color:#fff;text-decoration:none;font-size:20px;transition:transform .2s}
.in-go:hover{transform:rotate(45deg)}.dark .in-go{color:light-dark(#14233d,#6195ef)}
.sweep{stroke-dasharray:100 100;animation:sweep 1.6s ease-in-out both paused}
.ch-gauge .fill,.ch-area polyline{animation:draw 1.6s ease-in-out both paused}
.ch-bars b{transform-origin:left;animation:growx 1.1s ease-out both paused}
.ch-cols i{transform-origin:bottom;animation:growy 1.1s ease-out both paused}
.ch-area polygon,.ch-area circle{animation:fade .8s 1s both paused}
.seen .sweep,.seen .fill,.seen polyline,.seen polygon,.seen circle,.seen .ch-bars b,.seen .ch-cols i{animation-play-state:running}
@keyframes sweep{from{stroke-dashoffset:100}to{stroke-dashoffset:0}}
@keyframes draw{from{stroke-dasharray:0 100}}
@keyframes growx{from{transform:scaleX(0)}}@keyframes growy{from{transform:scaleY(0)}}@keyframes fade{from{opacity:0}}
@media(prefers-reduced-motion:reduce){.in-card *{animation:none!important}}
.ch-donut{display:flex;align-items:center;gap:18px;flex-wrap:wrap}.ch-donut svg{width:150px;height:150px}
.ch-donut ul{list-style:none;margin:0;padding:0;flex:1;min-width:150px;font-size:12px}.ch-donut li{display:flex;align-items:center;gap:7px}.ch-donut li b{margin-left:auto}
.ch-donut i{width:9px;height:9px;border-radius:3px}
.ch-gauge{width:100%;max-width:230px;align-self:center}
.ch-area{width:100%;max-height:220px}
.ch-cols{display:flex;gap:5px;height:170px}.ch-cols>div{flex:1;display:flex;flex-direction:column;align-items:center;min-width:0;gap:3px;font-size:10px}
.ch-cols em{font-style:normal;white-space:nowrap;font-size:9px}.ch-cols span{flex:1;width:100%;display:flex;align-items:flex-end;justify-content:center}
.ch-cols i{width:70%;background:var(--a);border-radius:6px 6px 0 0}.ch-cols.lolly i{width:3px;position:relative}
.ch-cols.lolly i::after{content:"";position:absolute;top:-4px;left:-4px;width:11px;height:11px;border-radius:50%;background:var(--a)}
.ch-cols .on{font-weight:800}.ch-cols .on i{background:#e5484d}
.ch-bars{display:grid;gap:7px;font-size:12px}.ch-bars>div{display:grid;grid-template-columns:80px 1fr auto;align-items:center;gap:8px}
.ch-bars i{height:8px;border-radius:9px;background:#8a949e26}.ch-bars b{display:block;height:100%;border-radius:9px;background:var(--a)}.ch-bars .on{font-weight:800}
/* charts grow to fill the card, so cards of unequal content leave no empty band */
.in-card .ch-donut{flex:1;align-content:center;gap:28px}
.in-card .ch-donut svg{width:clamp(170px,38%,240px);height:auto;aspect-ratio:1}
.in-card .ch-donut ul{font-size:14px;line-height:2.3}
.in-card .ch-cols{flex:1;height:auto;min-height:190px}
.in-card .ch-bars{flex:1;align-content:space-evenly}
.in-card .ch-area{flex:1;min-height:180px}
.in-block{flex:1;display:flex;flex-direction:column;gap:8px;padding-top:12px;border-top:1px solid #8a949e33}
.in-block h4{margin:0;font-size:14px;font-weight:700}
.in-card p.in-point{margin:0;padding:8px 12px;border-left:3px solid var(--a);border-radius:0 10px 10px 0;background:#8a949e17;font-size:13px;font-weight:600;opacity:1}
/* compact cards */
.in-grid{gap:12px}
.in-card{gap:8px;padding:16px;border-radius:18px}
.in-card h3{font-size:15px}.in-big{font-size:28px}
.in-card p{font-size:12px;margin-top:2px}
.in-go{width:30px;height:30px;font-size:16px}
.in-block{gap:6px;padding-top:8px}.in-block h4{font-size:12.5px}
.in-card p.in-point{font-size:12px;padding:5px 10px}
.in-card dl{gap:6px}.in-card dl div{padding:5px 10px;border-radius:10px}.in-card dd{font-size:13px}
.in-card footer{font-size:11px}
.in-card .ch-donut{gap:18px}.in-card .ch-donut svg{width:130px}
.in-card .ch-donut ul{font-size:12px;line-height:1.7}
.ch-gauge{max-width:150px}
.in-card .ch-bars{gap:3px;font-size:11px}
.in-card .ch-cols{min-height:110px}
.in-card .ch-area{min-height:0;max-height:140px}
.in-two{display:flex;flex-wrap:wrap;gap:16px;text-align:center}.in-two>div{flex:1;min-width:240px;text-align:left}
.in-two small{display:block;text-align:center}
.in-story{display:flex;flex-wrap:wrap;align-items:center;gap:14px;padding:16px;border-radius:14px;background:light-dark(#17181b,#1b2a4d);color:#fff}
.in-story>div:first-child{flex:1;min-width:180px}.in-story h4{margin:0 0 6px;font:800 19px/1.2 "Bricolage Grotesque",sans-serif}
.in-story small{display:block;margin-top:6px;font-size:10px;opacity:.65}
.in-dots{display:grid;grid-template-columns:repeat(10,9px);gap:4px}.in-dots i{width:9px;height:9px;border-radius:50%}
@media(max-width:900px){.in-card,.in-card.s7,.in-card.s5{grid-column:1/-1}.ch-cols em{display:none}}
#root .hm h1 { font:800 clamp(39px,min(6.6vw,12.5vh),109.5px)/.92 "Bricolage Grotesque",Arial,sans-serif; letter-spacing:-.02em; margin:0; color:light-dark(#16181c,#eef2f8); }
.hm h1 .ln { display:block; white-space:nowrap; }
.hm-by { font-size:18px; font-weight:500; color:light-dark(#4c535c,#b8c4d8); margin:12px 0 18px; }
.flip { position:relative; display:inline-block; isolation:isolate; }
.flip::before { content:""; position:absolute; left:-.07em; right:-.07em; top:.2em; height:.62em; background:rgba(35,70,199,.14); z-index:-1; }
.flip > span { display:inline-block; clip-path:inset(-.04em -.1em -.05em); }
.flip > span > span { display:inline-block; }
.flip-out { position:absolute; left:0; top:0; }
.flip-in > span,.flip-out > span { animation:flip-in 640ms cubic-bezier(.65,0,.15,1) both; }
.flip-out > span { animation-name:flip-out; }
@keyframes flip-in { from { transform:translateY(1.2em); } }
@keyframes flip-out { to { transform:translateY(-1.2em); } }
@media (max-width:899px) { #root .hm h1 { font-size:clamp(33px,11.6vw,75px); line-height:.9; } }
/* premium cards, one typeface */
:root{--canvas:light-dark(#f4f5f8,#0e121a);--soft:light-dark(#eef1f8,#202839);background:var(--canvas)}
.hm,.hm *,.hm svg text{font-family:"Bricolage Grotesque",sans-serif!important}
.in-grid{gap:20px}
.in-grid .in-card{--a:light-dark(#2b4593,#8ea6f0);position:relative;overflow:hidden;gap:12px;padding:24px;border-radius:22px;background:light-dark(#fff,#171d29);border:1px solid light-dark(#14213d12,#ffffff14);box-shadow:0 1px 2px #14213d0a,0 18px 40px -26px #14213d66;transition:transform .25s,box-shadow .25s}
.in-grid .in-card::before{content:"";position:absolute;inset:0 0 auto;height:4px;background:linear-gradient(90deg,#14213d,#2b4593 55%,#e8710a)}
.in-grid .in-card:hover{transform:translateY(-4px);box-shadow:0 2px 6px #14213d12,0 30px 50px -26px #14213d80}
.in-grid .in-card h3{font-size:17px}
.in-grid .in-big{font-size:36px;letter-spacing:-.02em;color:light-dark(#14213d,#eef2f8)}
.in-grid .in-go{background:light-dark(#14213d,#eef2f8);color:light-dark(#fff,#14213d)}
.in-grid .in-card p{font-size:13px}
.in-grid .in-card p.in-point{border:0;border-radius:12px;padding:9px 13px;background:light-dark(#f3f5fb,#202839);font-weight:500}
.in-grid .in-card dl div{background:none;border-radius:0;border-left:2px solid light-dark(#e3e7f2,#2a3449)}
.in-grid .ch-bars:not(:has(.on))>div:first-child b,.in-grid .ch-bars .on b,.in-grid .ch-cols .on i{background:light-dark(#e8710a,#ff9a3d)}
/* same look as the hero heading */
.hm .in-card, .hm .in-card * { font-family: "Bricolage Grotesque", sans-serif !important; }
.hm .in-card h3, .hm .in-card h4, .hm .in-card .in-big, .hm .in-card dd { font-weight: 800; letter-spacing: -0.02em; }
.hm .in-card h3 { font-size: 20px; }
`;

export default function Home() {
  const [selected, setSelected] = useState("");
  const chooseDistrict = (name: string) =>
    setSelected((current) => (current === name ? "" : name));

  return (
    <main className="hm">
      <style>{PAGE_CSS + HERO_CSS}</style>

      <section className="hm-hero">
        <div className="hm-hero-copy">
          <h1 aria-label="Vidarbha Economic Outlook, by Bharatnomy">
            <span className="ln" aria-hidden="true"><span className="flip">Vidarbha's </span></span>
            <span className="ln" aria-hidden="true"> Economy </span>
            <span className="ln" aria-hidden="true">Unpacked.</span>
            
          </h1>
          <div className="hm-by"></div>
          <p>
            A map-first view of Vidarbha, connected to independent Vidarbha district
            dashboards. Explore enterprises, credit, real district output, exports,
            industrial capacity, census employment and digital payments — each dataset on
            its own page with its own measures, filters and source period.
          </p>

          <div className="hm-selected">
            <b>{selected || "All 11 districts"}</b>
            <span>·</span>
            <span>
              {selected
                ? `${DIVISION[selected]} division`
                : "Amravati and Nagpur divisions"}
            </span>
            <span>·</span>
            <span>District-level view</span>
          </div>

          <div className="hm-district-chips">
            <button
              type="button"
              aria-pressed={!selected}
              onClick={() => setSelected("")}
            >
              All Vidarbha
            </button>
            {DISTRICTS.map((name) => (
              <button
                key={name}
                type="button"
                aria-pressed={selected === name}
                onClick={() => setSelected(name)}
              >
                {name}
              </button>
            ))}
          </div>
        </div>

        <div className="hm-map-wrap">
          <IndiaMap selected={selected} onSelect={chooseDistrict} />
        </div>
      </section>

      <Insights selected={selected} />

      <p className="home-source-note">
        Scope: the 11 Vidarbha districts. Source periods differ by dataset, so figures
        are not one time series. See each dashboard for sources and definitions.
      </p>
    </main>
  );
}
