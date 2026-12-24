// Source export values are USD million. One rate for both years: close of 23 December 2026.
export const USD_INR = 92.85;

export const VIDARBHA_DISTRICTS = [
  "Akola",
  "Amravati",
  "Bhandara",
  "Buldhana",
  "Chandrapur",
  "Gadchiroli",
  "Gondia",
  "Nagpur",
  "Wardha",
  "Washim",
  "Yavatmal",
] as const;

const aliases: Record<string, string> = {
  buldana: "buldhana",
  gondiya: "gondia",
  gondia: "gondia",
  yavatmal: "yavatmal",
  amravati: "amravati",
  akola: "akola",
  bhandara: "bhandara",
  chandrapur: "chandrapur",
  gadchiroli: "gadchiroli",
  nagpur: "nagpur",
  wardha: "wardha",
  washim: "washim",
};

export function normalizeDistrict(value: unknown): string {
  const key = String(value ?? "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]/g, "");
  return aliases[key] ?? key;
}

const VIDARBHA_KEYS = new Set(VIDARBHA_DISTRICTS.map(normalizeDistrict));

export function isVidarbhaDistrict(value: unknown): boolean {
  return VIDARBHA_KEYS.has(normalizeDistrict(value));
}
