import fs from "node:fs";
import path from "node:path";
import process from "node:process";

const root = path.resolve("public/data/via");
const districtsPath = path.resolve("public/data/districts.geojson");
const districts = [
  "Akola",
  "Amravati",
  "Buldhana",
  "Washim",
  "Yavatmal",
  "Bhandara",
  "Chandrapur",
  "Gadchiroli",
  "Gondia",
  "Nagpur",
  "Wardha",
];
const files = {
  establishment: "1789033680295_maharashtra.json",
  credit: "district_wise_annual_credit_plan.json",
  uam: "uam_msme.json",
  uamUnits: "uam_msme_manufacturing_and_service_unit.json",
};

const normalize = (value) =>
  String(value ?? "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]/g, "");
const aliases = {
  buldana: "buldhana",
  gondiya: "gondia",
  ahmednagar: "ahilyanagar",
  ahilyanagar: "ahilyanagar",
  aurangabad: "chhatrapatisambhajinagar",
  chhatrapatisambhajinagar: "chhatrapatisambhajinagar",
  osmanabad: "dharashiv",
  dharashiv: "dharashiv",
  brihanmumbai: "mumbai",
  mumbaicity: "mumbai",
};
const canonical = (value) => aliases[normalize(value)] ?? normalize(value);
const read = (file) => JSON.parse(fs.readFileSync(path.join(root, file), "utf8"));
const records = (json) => json.important_indicators ?? json.data ?? [];
const number = (row, key) =>
  row?.[key] == null || row[key] === "" ? null : Number(row[key]);
const results = [];
let failed = false;

const map = JSON.parse(fs.readFileSync(districtsPath, "utf8"));
const mapNames = new Set(map.features.map((feature) => feature.properties?.name));
for (const name of districts) {
  const ok = mapNames.has(name);
  results.push({ check: `Map geometry: ${name}`, status: ok ? "PASS" : "FAIL" });
  if (!ok) failed = true;
}

const loaded = {};
for (const [key, filename] of Object.entries(files)) {
  const json = read(filename);
  loaded[key] = json;
  let rows = records(json);
  if (key === "uam" || key === "uamUnits")
    rows = rows.filter((row) => normalize(row.StateName) === "maharashtra");
  const districtRows = districts.map((district) =>
    rows.find(
      (row) => canonical(row.district ?? row.DistrictName) === canonical(district),
    ),
  );
  const missing = districts.filter((_, index) => !districtRows[index]);
  const duplicates = districts.filter(
    (district) =>
      rows.filter(
        (row) => canonical(row.district ?? row.DistrictName) === canonical(district),
      ).length > 1,
  );
  const ok = missing.length === 0 && duplicates.length === 0;
  results.push({
    check: `${key}: Vidarbha district match`,
    status: ok ? "PASS" : "FAIL",
    matched: districts.length - missing.length,
    missing,
    duplicates,
    sourceRows: records(json).length,
    validation: json.validation?.ready_for_dashboard ?? "not supplied",
  });
  if (!ok) failed = true;
}

const vidarbhaRows = (key) =>
  districts.map((district) => {
    let sourceRows = records(loaded[key]);
    if (key === "uam" || key === "uamUnits")
      sourceRows = sourceRows.filter((row) => normalize(row.StateName) === "maharashtra");
    return sourceRows.find(
      (row) => canonical(row.district ?? row.DistrictName) === canonical(district),
    );
  });

const checkSum = (label, rows, keys, totalKey) => {
  const differences = rows
    .map((row) => ({
      district: row?.district ?? row?.DistrictName,
      difference:
        keys.reduce((total, key) => total + (number(row, key) ?? 0), 0) -
        (number(row, totalKey) ?? 0),
    }))
    .filter((item) => Math.abs(item.difference) > 0.01);
  const ok = differences.length === 0;
  results.push({
    check: label,
    status: ok ? "PASS" : "REVIEW",
    mismatches: differences.slice(0, 6),
  });
  if (!ok) failed = true;
};

checkSum(
  "UAM size categories sum to applications",
  vidarbhaRows("uam"),
  ["TotalNoOf_Micro", "TotalNoOf_Small", "TotalNoOf_Medium"],
  "TotalNoOfApplication",
);
checkSum(
  "Credit components reconcile to total plan",
  vidarbhaRows("credit"),
  ["total", "nps"],
  "total_plan",
);

// Source workbooks retain Maharashtra-wide rows; dashboard views are validated as Vidarbha-only subsets.
const regional = [
  [
    "Real GDDP",
    "maharashtra_real_gddp_2022_23_to_2024_25.json",
    (json) =>
      districts.filter((name) =>
        json.districts?.some((row) => canonical(row.district_name) === canonical(name)),
      ).length === 11,
  ],
  [
    "District exports",
    "district_exports_2025_2026_ytd.json",
    (json) =>
      districts.filter((name) =>
        json.records?.some((row) => canonical(row.district_name) === canonical(name)),
      ).length === 11,
  ],
  [
    "Factory statistics",
    "factory_statistics_2012_maharashtra_district_factories_workers.json",
    (json) =>
      districts.filter((name) =>
        json.districts?.some((row) => canonical(row.district_name) === canonical(name)),
      ).length === 11,
  ],
  [
    "Mining & quarrying",
    "sixth_economic_census_2013_maharashtra_table_4_5_mining_quarrying_verified.json",
    (json) =>
      districts.filter((name) =>
        json.districts?.some((row) => canonical(row.district_name) === canonical(name)),
      ).length === 11,
  ],
  [
    "Manufacturing employment",
    "sixth_economic_census_2013_maharashtra_table_4_6.json",
    (json) =>
      districts.filter((name) =>
        json.districts?.some((row) => canonical(row.district_name) === canonical(name)),
      ).length === 11,
  ],
  [
    "UPI monthly coverage",
    "upi_2026_jan_oct_master.json",
    (json) =>
      Object.keys(json.monthly_data ?? {}).length === 10 &&
      json.monthly_data.January.geography_level === "state" &&
      json.monthly_data.February.geography_level === "state" &&
      Object.entries(json.monthly_data)
        .filter(([month]) => !["January", "February"].includes(month))
        .every(
          ([, block]) =>
            block.geography_level === "district" &&
            districts.filter((name) =>
              block.records?.some(
                (row) =>
                  canonical(row.district) === canonical(name) &&
                  normalize(row.state_or_union_territory) === "maharashtra",
              ),
            ).length === 11,
        ),
  ],
];
for (const [label, filename, validate] of regional) {
  const ok = validate(read(filename));
  results.push({
    check: `${label}: 11 Vidarbha districts present`,
    status: ok ? "PASS" : "FAIL",
  });
  if (!ok) failed = true;
}

for (const result of results)
  console.log(
    `${result.status.padEnd(6)} ${result.check}${result.missing?.length ? ` | missing: ${result.missing.join(", ")}` : ""}${result.mismatches?.length ? ` | ${result.mismatches.map((item) => `${item.district}: ${item.difference > 0 ? "+" : ""}${item.difference}`).join("; ")}` : ""}`,
  );
console.log(
  `\nChecks: ${results.length} · Failures: ${results.filter((item) => item.status === "FAIL").length} · Reviews: ${results.filter((item) => item.status === "REVIEW").length}`,
);
if (failed) process.exit(1);
