import { Router, type IRouter } from "express";
import { MOCK_ALERTS } from "../alerts/fixtures";
import type { HazardType } from "../rules/hazardMap";
import type { SeverityLevel } from "../rules/severityMap";

const router: IRouter = Router();

router.get("/alerts", (req, res) => {
  const region = (req.query["region"] as string | undefined) ?? "";
  const hazardType = (req.query["hazard_type"] as string | undefined) ?? "";

  let alerts = [...MOCK_ALERTS];

  if (region) {
    alerts = alerts.filter((a) => a.region === region);
  }

  if (hazardType) {
    alerts = alerts.filter((a) => a.hazard_type === (hazardType as HazardType));
  }

  alerts.sort(
    (a, b) => new Date(b.issued_at).getTime() - new Date(a.issued_at).getTime(),
  );

  res.json({
    region: region || null,
    alerts,
    total: alerts.length,
    processing_mode: "mock",
  });
});

router.get("/demo-alerts", (_req, res) => {
  const alerts = [...MOCK_ALERTS].sort(
    (a, b) => new Date(b.issued_at).getTime() - new Date(a.issued_at).getTime(),
  );

  res.json({
    region: null,
    alerts,
    total: alerts.length,
    processing_mode: "mock",
  });
});

router.get("/hazard-summary", (req, res) => {
  const region = (req.query["region"] as string | undefined) ?? "";

  let alerts = [...MOCK_ALERTS];
  if (region) {
    alerts = alerts.filter((a) => a.region === region);
  }

  const byHazard = new Map<
    HazardType,
    { count: number; max_severity: SeverityLevel }
  >();

  const SEVERITY_ORDER: SeverityLevel[] = [
    "unknown",
    "advisory",
    "watch",
    "warning",
    "emergency",
  ];

  for (const alert of alerts) {
    const existing = byHazard.get(alert.hazard_type);
    if (!existing) {
      byHazard.set(alert.hazard_type, {
        count: 1,
        max_severity: alert.severity,
      });
    } else {
      const existingOrder = SEVERITY_ORDER.indexOf(existing.max_severity);
      const newOrder = SEVERITY_ORDER.indexOf(alert.severity);
      byHazard.set(alert.hazard_type, {
        count: existing.count + 1,
        max_severity: newOrder > existingOrder ? alert.severity : existing.max_severity,
      });
    }
  }

  const byHazardList = Array.from(byHazard.entries()).map(([hazard_type, v]) => ({
    hazard_type,
    count: v.count,
    max_severity: v.max_severity,
  }));

  let highestSeverity: SeverityLevel = "unknown";
  for (const item of byHazardList) {
    if (
      SEVERITY_ORDER.indexOf(item.max_severity) >
      SEVERITY_ORDER.indexOf(highestSeverity)
    ) {
      highestSeverity = item.max_severity;
    }
  }

  res.json({
    region: region || null,
    total_alerts: alerts.length,
    by_hazard: byHazardList,
    highest_severity: highestSeverity,
    processing_mode: "mock",
  });
});

export default router;
