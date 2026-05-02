import { detectHazardType } from "../rules/hazardMap";
import { mapSeverity, getRecommendedActions } from "../rules/severityMap";
import type { RawAlertData } from "../alerts/fixtures";

export interface NormalizedAlert extends RawAlertData {
  normalized_at: string;
}

export function normalizeAlertText(
  text: string,
  region: string,
  source: string,
): Omit<RawAlertData, "id" | "source_url" | "issued_at"> {
  const combined = text;
  const hazard_type = detectHazardType(combined);
  const severityResult = mapSeverity(combined);

  return {
    source,
    region,
    raw_title: text.split("\n")[0]?.slice(0, 100) ?? text.slice(0, 100),
    raw_body: text,
    hazard_type,
    severity: severityResult.level,
    severity_label_ja: severityResult.label_ja,
    severity_label_en: severityResult.label_en,
    processing_mode: "fallback",
  };
}

export function normalizeExistingAlert(alert: RawAlertData): NormalizedAlert {
  return {
    ...alert,
    normalized_at: new Date().toISOString(),
  };
}

export function buildOfficialStatements(alert: RawAlertData): string[] {
  const statements: string[] = [];
  statements.push(`【出典】${alert.source}`);
  statements.push(`【発表時刻】${new Date(alert.issued_at).toLocaleString("ja-JP", { timeZone: "Asia/Tokyo" })}`);
  if (alert.raw_title) statements.push(`【タイトル】${alert.raw_title}`);
  statements.push(alert.raw_body);
  return statements;
}
