export type HazardType =
  | "heavy_rain"
  | "typhoon"
  | "flood"
  | "earthquake"
  | "heat"
  | "evacuation"
  | "unknown";

interface HazardRule {
  hazard: HazardType;
  keywords_ja: string[];
  keywords_en: string[];
}

const HAZARD_RULES: HazardRule[] = [
  {
    hazard: "typhoon",
    keywords_ja: ["台風", "暴風", "暴風雨"],
    keywords_en: ["typhoon", "tropical storm", "cyclone"],
  },
  {
    hazard: "evacuation",
    keywords_ja: ["避難", "立退き", "緊急安全確保", "避難指示", "避難勧告"],
    keywords_en: ["evacuation", "evacuate", "shelter", "flee", "emergency shelter"],
  },
  {
    hazard: "earthquake",
    keywords_ja: ["地震", "震度", "津波", "余震"],
    keywords_en: ["earthquake", "seismic", "tremor", "tsunami", "aftershock", "magnitude"],
  },
  {
    hazard: "flood",
    keywords_ja: ["洪水", "浸水", "氾濫", "河川", "堤防", "土砂"],
    keywords_en: ["flood", "flooding", "inundation", "overflow", "landslide", "mudslide", "levee"],
  },
  {
    hazard: "heavy_rain",
    keywords_ja: ["大雨", "豪雨", "記録的", "警報", "注意報", "雨"],
    keywords_en: ["heavy rain", "heavy rainfall", "torrential", "downpour", "rain warning"],
  },
  {
    hazard: "heat",
    keywords_ja: ["熱中症", "高温", "猛暑", "熱波"],
    keywords_en: ["heat", "heatstroke", "heat wave", "extreme heat", "high temperature"],
  },
];

export function detectHazardType(text: string): HazardType {
  const lower = text.toLowerCase();

  for (const rule of HAZARD_RULES) {
    const matchedJa = rule.keywords_ja.some((kw) => text.includes(kw));
    const matchedEn = rule.keywords_en.some((kw) => lower.includes(kw));
    if (matchedJa || matchedEn) {
      return rule.hazard;
    }
  }

  return "unknown";
}

export const HAZARD_NAMES: Record<HazardType, { ja: string; en: string }> = {
  heavy_rain: { ja: "大雨・豪雨", en: "Heavy Rain" },
  typhoon: { ja: "台風", en: "Typhoon" },
  flood: { ja: "洪水・浸水", en: "Flood" },
  earthquake: { ja: "地震", en: "Earthquake" },
  heat: { ja: "熱中症・高温", en: "Heat Emergency" },
  evacuation: { ja: "避難", en: "Evacuation" },
  unknown: { ja: "不明", en: "Unknown" },
};
