import type { HazardType } from "./hazardMap";

export type SeverityLevel = "advisory" | "watch" | "warning" | "emergency" | "unknown";

export interface SeverityResult {
  level: SeverityLevel;
  label_ja: string;
  label_en: string;
  color: string;
  recommended_actions: string[];
}

interface SeverityRule {
  level: SeverityLevel;
  keywords_ja: string[];
  keywords_en: string[];
}

const SEVERITY_RULES: SeverityRule[] = [
  {
    level: "emergency",
    keywords_ja: [
      "緊急安全確保",
      "特別警報",
      "大津波警報",
      "震度7",
      "震度6",
      "即座",
      "直ちに",
      "命を守る",
    ],
    keywords_en: [
      "emergency",
      "life-threatening",
      "immediately",
      "imminent",
      "special warning",
      "level 5",
      "level5",
    ],
  },
  {
    level: "warning",
    keywords_ja: [
      "警報",
      "避難指示",
      "高齢者等避難",
      "震度5",
      "重大",
      "危険",
      "記録的短時間大雨",
    ],
    keywords_en: [
      "warning",
      "evacuation order",
      "danger",
      "severe",
      "significant",
      "level 4",
      "level4",
    ],
  },
  {
    level: "watch",
    keywords_ja: [
      "注意報",
      "避難準備",
      "高齢者避難",
      "要注意",
      "震度4",
    ],
    keywords_en: [
      "watch",
      "advisory",
      "caution",
      "prepare",
      "level 3",
      "level3",
    ],
  },
  {
    level: "advisory",
    keywords_ja: [
      "情報",
      "留意",
      "注意",
      "見込み",
    ],
    keywords_en: [
      "information",
      "notice",
      "monitor",
      "potential",
      "outlook",
    ],
  },
];

const SEVERITY_LABELS: Record<SeverityLevel, { ja: string; en: string; color: string }> = {
  emergency: { ja: "緊急 (レベル5)", en: "Emergency", color: "#DC2626" },
  warning: { ja: "警告 (レベル4)", en: "Warning", color: "#EA580C" },
  watch: { ja: "注意 (レベル3)", en: "Watch", color: "#F59E0B" },
  advisory: { ja: "情報 (レベル2)", en: "Advisory", color: "#3B82F6" },
  unknown: { ja: "不明", en: "Unknown", color: "#6B7280" },
};

const HAZARD_ACTION_TEMPLATES: Record<HazardType, Record<SeverityLevel, string[]>> = {
  heavy_rain: {
    emergency: [
      "直ちに安全な場所に移動してください。",
      "Move to a safe location immediately.",
      "崖・川の近くから離れてください。",
      "Stay away from cliffs and rivers.",
    ],
    warning: [
      "浸水の危険がある低地は避けてください。",
      "Avoid low-lying areas at risk of flooding.",
      "外出を控え、情報収集を続けてください。",
      "Stay indoors and monitor updates.",
    ],
    watch: [
      "気象情報に注意し、避難経路を確認してください。",
      "Monitor weather information and check evacuation routes.",
      "非常持ち出し袋を準備してください。",
      "Prepare your emergency bag.",
    ],
    advisory: [
      "天気予報に注意してください。",
      "Monitor weather forecasts.",
    ],
    unknown: ["公式情報を確認してください。", "Check official sources."],
  },
  typhoon: {
    emergency: [
      "外出を絶対に避けてください。",
      "Do not go outside under any circumstances.",
      "窓や雨戸を閉め、頑丈な建物の内側で待機してください。",
      "Close windows and shutters. Stay inside a sturdy building.",
    ],
    warning: [
      "不要な外出を避けてください。",
      "Avoid unnecessary outings.",
      "飛来物に注意してください。",
      "Be aware of flying debris.",
    ],
    watch: [
      "台風の最新情報を確認してください。",
      "Check the latest typhoon updates.",
      "食料・水・電池を備蓄してください。",
      "Stock up on food, water, and batteries.",
    ],
    advisory: [
      "台風の進路を引き続き監視してください。",
      "Continue monitoring the typhoon's path.",
    ],
    unknown: ["公式情報を確認してください。", "Check official sources."],
  },
  flood: {
    emergency: [
      "上の階または高台に直ちに移動してください。",
      "Move to upper floors or higher ground immediately.",
      "水が侵入してきた場合は、2階以上に垂直避難してください。",
      "If water enters, conduct vertical evacuation to the 2nd floor or above.",
    ],
    warning: [
      "浸水リスクのある地域からの避難を検討してください。",
      "Consider evacuating from flood-prone areas.",
      "川の近くに近づかないでください。",
      "Do not approach rivers.",
    ],
    watch: [
      "排水溝やマンホールに注意してください。",
      "Watch out for drains and manholes.",
      "避難場所を確認してください。",
      "Confirm your evacuation center location.",
    ],
    advisory: [
      "河川水位情報を確認してください。",
      "Check river water level information.",
    ],
    unknown: ["公式情報を確認してください。", "Check official sources."],
  },
  earthquake: {
    emergency: [
      "頭を守り、丈夫な机の下に隠れてください。",
      "Protect your head and hide under a sturdy desk.",
      "揺れが収まったら火の元を確認し、出口を確保してください。",
      "After shaking stops, check fire sources and secure exits.",
    ],
    warning: [
      "余震に備えてください。",
      "Prepare for aftershocks.",
      "家具の転倒・落下物に注意してください。",
      "Watch for toppling furniture and falling objects.",
    ],
    watch: [
      "家屋の安全を確認してください。",
      "Check the safety of your home.",
      "非常用持ち出し袋の準備を確認してください。",
      "Confirm your emergency bag is ready.",
    ],
    advisory: [
      "地震の情報を引き続き確認してください。",
      "Continue monitoring earthquake information.",
    ],
    unknown: ["公式情報を確認してください。", "Check official sources."],
  },
  heat: {
    emergency: [
      "直ちに涼しい場所に移動してください。",
      "Move to a cool location immediately.",
      "体の冷却と水分補給を行い、必要なら救急車を呼んでください。",
      "Cool the body and hydrate; call emergency services if needed.",
    ],
    warning: [
      "炎天下での外出を極力避けてください。",
      "Avoid going out in direct sunlight as much as possible.",
      "こまめに水分を補給してください。",
      "Stay hydrated regularly.",
    ],
    watch: [
      "屋外での作業・運動は涼しい時間帯に行ってください。",
      "Do outdoor work or exercise during cooler hours.",
      "エアコンなどの冷房設備を活用してください。",
      "Use air conditioning.",
    ],
    advisory: [
      "熱中症に注意してください。",
      "Take precautions against heatstroke.",
    ],
    unknown: ["公式情報を確認してください。", "Check official sources."],
  },
  evacuation: {
    emergency: [
      "直ちに避難してください。",
      "Evacuate immediately.",
      "指定された避難場所へ速やかに移動してください。",
      "Move to the designated evacuation center promptly.",
    ],
    warning: [
      "避難の準備を整え、指示があれば直ちに避難してください。",
      "Prepare to evacuate; leave immediately if instructed.",
      "非常持ち出し袋と貴重品を準備してください。",
      "Prepare your emergency bag and valuables.",
    ],
    watch: [
      "避難場所と避難経路を確認してください。",
      "Confirm your evacuation center and routes.",
      "高齢者・要支援者の安全確保を優先してください。",
      "Prioritize safety of elderly and those needing assistance.",
    ],
    advisory: [
      "避難情報に注意してください。",
      "Monitor evacuation advisories.",
    ],
    unknown: ["公式情報を確認してください。", "Check official sources."],
  },
  unknown: {
    emergency: ["公式の緊急情報に従ってください。", "Follow official emergency instructions."],
    warning: ["公式情報を確認してください。", "Check official sources."],
    watch: ["公式情報を確認してください。", "Check official sources."],
    advisory: ["公式情報を確認してください。", "Check official sources."],
    unknown: ["公式情報を確認してください。", "Check official sources."],
  },
};

export function mapSeverity(text: string): SeverityResult {
  const lower = text.toLowerCase();

  for (const rule of SEVERITY_RULES) {
    const matchedJa = rule.keywords_ja.some((kw) => text.includes(kw));
    const matchedEn = rule.keywords_en.some((kw) => lower.includes(kw));
    if (matchedJa || matchedEn) {
      const { ja, en, color } = SEVERITY_LABELS[rule.level];
      return {
        level: rule.level,
        label_ja: ja,
        label_en: en,
        color,
        recommended_actions: [],
      };
    }
  }

  const fallback = SEVERITY_LABELS["unknown"];
  return {
    level: "unknown",
    label_ja: fallback.ja,
    label_en: fallback.en,
    color: fallback.color,
    recommended_actions: [],
  };
}

export function getRecommendedActions(
  hazard: HazardType,
  severity: SeverityLevel,
): string[] {
  return HAZARD_ACTION_TEMPLATES[hazard]?.[severity] ?? HAZARD_ACTION_TEMPLATES.unknown.unknown;
}

export { SEVERITY_LABELS };
