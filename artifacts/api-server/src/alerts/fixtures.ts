import type { HazardType } from "../rules/hazardMap";
import type { SeverityLevel } from "../rules/severityMap";

export interface RawAlertData {
  id: string;
  source: string;
  source_url: string;
  issued_at: string;
  region: string;
  raw_title: string;
  raw_body: string;
  hazard_type: HazardType;
  severity: SeverityLevel;
  severity_label_ja: string;
  severity_label_en: string;
  processing_mode: "mock" | "live" | "fallback";
}

const now = new Date();
const hoursAgo = (h: number) => new Date(now.getTime() - h * 3600_000).toISOString();

export const MOCK_ALERTS: RawAlertData[] = [
  {
    id: "alert-001",
    source: "気象庁 (Japan Meteorological Agency)",
    source_url: "https://www.jma.go.jp",
    issued_at: hoursAgo(1),
    region: "tokyo",
    raw_title: "大雨特別警報",
    raw_body:
      "東京都に大雨特別警報を発表しました。記録的な降雨が続いており、土砂災害や洪水の危険性が非常に高い状態です。直ちに身の安全を確保してください。命を守る行動を取ってください。",
    hazard_type: "heavy_rain",
    severity: "emergency",
    severity_label_ja: "緊急 (レベル5)",
    severity_label_en: "Emergency",
    processing_mode: "mock",
  },
  {
    id: "alert-002",
    source: "気象庁 (Japan Meteorological Agency)",
    source_url: "https://www.jma.go.jp",
    issued_at: hoursAgo(3),
    region: "osaka",
    raw_title: "台風接近に伴う暴風警報",
    raw_body:
      "大阪府に台風第14号の接近に伴い暴風警報を発表しました。最大瞬間風速45m/sが予想されます。不要な外出を避け、窓や雨戸を閉めて頑丈な建物の中に待機してください。",
    hazard_type: "typhoon",
    severity: "warning",
    severity_label_ja: "警告 (レベル4)",
    severity_label_en: "Warning",
    processing_mode: "mock",
  },
  {
    id: "alert-003",
    source: "大阪府 (Osaka Prefecture)",
    source_url: "https://www.pref.osaka.lg.jp",
    issued_at: hoursAgo(2),
    region: "osaka",
    raw_title: "避難指示（緊急）",
    raw_body:
      "大阪市淀川区において避難指示を発令しました。河川の水位が危険水位を超え、洪水の危険があります。指定避難場所へ直ちに避難してください。高齢者・障害者の方は特に早めの避難をお願いします。",
    hazard_type: "evacuation",
    severity: "emergency",
    severity_label_ja: "緊急 (レベル5)",
    severity_label_en: "Emergency",
    processing_mode: "mock",
  },
  {
    id: "alert-004",
    source: "気象庁 (Japan Meteorological Agency)",
    source_url: "https://www.jma.go.jp",
    issued_at: hoursAgo(6),
    region: "fukuoka",
    raw_title: "洪水注意報",
    raw_body:
      "福岡県博多区に洪水注意報を発表しました。河川の増水が見込まれます。河川付近に近づかないよう注意してください。避難場所を確認しておいてください。",
    hazard_type: "flood",
    severity: "watch",
    severity_label_ja: "注意 (レベル3)",
    severity_label_en: "Watch",
    processing_mode: "mock",
  },
  {
    id: "alert-005",
    source: "気象庁 (Japan Meteorological Agency)",
    source_url: "https://www.jma.go.jp",
    issued_at: hoursAgo(12),
    region: "sapporo",
    raw_title: "地震情報（震度5弱）",
    raw_body:
      "北海道胆振地方で地震が発生しました。震度5弱を観測しました。津波の心配はありません。余震が続く可能性があります。家屋の安全を確認し、落下物に注意してください。",
    hazard_type: "earthquake",
    severity: "warning",
    severity_label_ja: "警告 (レベル4)",
    severity_label_en: "Warning",
    processing_mode: "mock",
  },
  {
    id: "alert-006",
    source: "厚生労働省 (Ministry of Health, Labour and Welfare)",
    source_url: "https://www.mhlw.go.jp",
    issued_at: hoursAgo(4),
    region: "nagoya",
    raw_title: "熱中症警戒アラート",
    raw_body:
      "名古屋市に熱中症警戒アラートを発表しました。最高気温が38°Cを超える見込みです。炎天下での外出を控え、こまめな水分補給を行ってください。特に高齢者・子ども・屋外作業者の方は注意が必要です。",
    hazard_type: "heat",
    severity: "warning",
    severity_label_ja: "警告 (レベル4)",
    severity_label_en: "Warning",
    processing_mode: "mock",
  },
  {
    id: "alert-007",
    source: "気象庁 (Japan Meteorological Agency)",
    source_url: "https://www.jma.go.jp",
    issued_at: hoursAgo(8),
    region: "kyoto",
    raw_title: "大雨注意報",
    raw_body:
      "京都府に大雨注意報を発表しました。局地的に強い雨が降る見込みです。土砂災害や低い土地の浸水に注意してください。",
    hazard_type: "heavy_rain",
    severity: "watch",
    severity_label_ja: "注意 (レベル3)",
    severity_label_en: "Watch",
    processing_mode: "mock",
  },
  {
    id: "alert-008",
    source: "気象庁 (Japan Meteorological Agency)",
    source_url: "https://www.jma.go.jp",
    issued_at: hoursAgo(24),
    region: "tokyo",
    raw_title: "台風情報（発生情報）",
    raw_body:
      "南太平洋上で台風第15号が発生しました。今後の台風の経路に注意してください。最新の気象情報を確認してください。",
    hazard_type: "typhoon",
    severity: "advisory",
    severity_label_ja: "情報 (レベル2)",
    severity_label_en: "Advisory",
    processing_mode: "mock",
  },
];

export const ALERT_BY_ID = new Map<string, RawAlertData>(
  MOCK_ALERTS.map((a) => [a.id, a]),
);
