import { Router, type IRouter } from "express";
import { randomUUID } from "crypto";
import { ALERT_BY_ID } from "../alerts/fixtures";
import { detectHazardType } from "../rules/hazardMap";
import { mapSeverity, getRecommendedActions, SEVERITY_LABELS } from "../rules/severityMap";
import { PREPAREDNESS_CHECKLISTS } from "../data/preparedness";
import { generateExplanation } from "../services/explanation";
import { buildOfficialStatements, normalizeAlertText } from "../services/normalization";

const router: IRouter = Router();

router.post("/interpret-alert", async (req, res) => {
  const { alert_id, raw_text, region } = req.body as {
    alert_id?: string;
    raw_text?: string;
    region?: string;
  };

  const requestId = randomUUID();

  let alertData = alert_id ? ALERT_BY_ID.get(alert_id) : undefined;

  const textToProcess =
    alertData
      ? `${alertData.raw_title}\n${alertData.raw_body}`
      : raw_text ?? "";

  if (!alertData && !textToProcess) {
    res.status(422).json({ error: "Provide alert_id or raw_text" });
    return;
  }

  const hazard_type = alertData
    ? alertData.hazard_type
    : detectHazardType(textToProcess);

  const severityResult = alertData
    ? {
        level: alertData.severity,
        label_ja: alertData.severity_label_ja,
        label_en: alertData.severity_label_en,
        color: SEVERITY_LABELS[alertData.severity]?.color ?? "#6B7280",
        recommended_actions: [],
      }
    : mapSeverity(textToProcess);

  const recommended_actions = getRecommendedActions(hazard_type, severityResult.level);

  if (!alertData && raw_text) {
    const normalized = normalizeAlertText(raw_text, region ?? "unknown", "User Input");
    alertData = {
      id: requestId,
      source: "User Input",
      source_url: "",
      issued_at: new Date().toISOString(),
      ...normalized,
    };
  }

  const officialStatements = alertData
    ? buildOfficialStatements(alertData)
    : [`User-submitted text: ${textToProcess.slice(0, 500)}`];

  const interpretedStatements = [
    `Hazard type determined by rule engine: ${hazard_type}`,
    `Risk level determined by rule engine: ${severityResult.level}`,
    ...recommended_actions,
  ];

  const checklist =
    PREPAREDNESS_CHECKLISTS.find((c) => c.hazard_type === hazard_type)?.items ??
    PREPAREDNESS_CHECKLISTS.find((c) => c.hazard_type === "evacuation")?.items ??
    [];

  const explanation = await generateExplanation({
    raw_text: textToProcess,
    hazard_type,
    severity: severityResult.level,
    region: region ?? alertData?.region,
  });

  res.json({
    request_id: requestId,
    region: region ?? alertData?.region ?? null,
    official_alerts: alertData ? [alertData] : [],
    hazard_type,
    interpreted_risk_level: severityResult.level,
    risk_color: severityResult.color,
    recommended_actions,
    preparedness_checklist: checklist.slice(0, 10),
    official_vs_interpreted: {
      official: officialStatements,
      interpreted: interpretedStatements,
    },
    summary_ja: explanation.summary_ja,
    summary_en: explanation.summary_en,
    warnings: explanation.warnings,
    processing_mode: alertData?.processing_mode ?? "fallback",
    rule_version: "1.0.0",
  });
});

export default router;
