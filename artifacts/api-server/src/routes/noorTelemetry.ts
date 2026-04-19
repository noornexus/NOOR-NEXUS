import { Router, type IRouter } from "express";
import {
  GetNoorDomainKpisResponse,
  GetNoorLatencyTrendResponse,
  GetNoorMilestonesResponse,
  GetNoorTelemetrySummaryResponse,
  GetNoorTrlRoadmapResponse,
} from "@workspace/api-zod";

const router: IRouter = Router();

const summary = {
  programStatus: "TRL-4+ VALIDATED",
  currentTrl: "TRL-4+",
  targetTrl: "TRL-6 by 2027",
  latencyNs: 98.7,
  powerW: 0.31,
  efficiencyUwMhz: 16.8,
  protectedDomains: 8,
  autonomyCoveragePct: 87,
  readinessScore: 78,
  sovereignStackPct: 64,
};

const latencyTrend = [
  { month: "2025-10", latencyNs: 146.2, powerW: 0.46, efficiencyUwMhz: 24.8, readinessScore: 54 },
  { month: "2025-11", latencyNs: 137.4, powerW: 0.43, efficiencyUwMhz: 23.2, readinessScore: 58 },
  { month: "2025-12", latencyNs: 128.9, powerW: 0.4, efficiencyUwMhz: 21.4, readinessScore: 62 },
  { month: "2026-01", latencyNs: 119.8, powerW: 0.37, efficiencyUwMhz: 19.8, readinessScore: 67 },
  { month: "2026-02", latencyNs: 111.5, powerW: 0.34, efficiencyUwMhz: 18.5, readinessScore: 72 },
  { month: "2026-03", latencyNs: 104.1, powerW: 0.32, efficiencyUwMhz: 17.4, readinessScore: 75 },
  { month: "2026-04", latencyNs: 98.7, powerW: 0.31, efficiencyUwMhz: 16.8, readinessScore: 78 },
];

const domainKpis = [
  { domain: "NOOR AXION", readinessPct: 82, autonomyPct: 91, latencyBudgetMs: 50, strategicWeight: 98, signal: "Robotaxi edge stack" },
  { domain: "NOORLINER", readinessPct: 74, autonomyPct: 84, latencyBudgetMs: 10, strategicWeight: 95, signal: "Hyperloop control loop" },
  { domain: "NOOR-SAT", readinessPct: 69, autonomyPct: 78, latencyBudgetMs: 35, strategicWeight: 88, signal: "Orbital edge relay" },
  { domain: "EBABIL-AI", readinessPct: 79, autonomyPct: 89, latencyBudgetMs: 18, strategicWeight: 92, signal: "Autonomous air mission" },
  { domain: "KAYI-SU V3", readinessPct: 71, autonomyPct: 81, latencyBudgetMs: 28, strategicWeight: 86, signal: "Maritime autonomy" },
  { domain: "SECRAD SHIELD", readinessPct: 84, autonomyPct: 76, latencyBudgetMs: 12, strategicWeight: 94, signal: "Radiation-secure defense" },
  { domain: "NOOR-LEDGER", readinessPct: 68, autonomyPct: 72, latencyBudgetMs: 45, strategicWeight: 80, signal: "Sovereign audit layer" },
  { domain: "NOOR-HEAL", readinessPct: 63, autonomyPct: 69, latencyBudgetMs: 60, strategicWeight: 78, signal: "Clinical edge inference" },
];

const trlRoadmap = [
  { year: "2026", trl: 4.3, target: "TEKNOFEST Acceleration + ITU Trisonic validation", capitalNeedMtl: 1, validationAssets: 2 },
  { year: "2027", trl: 6, target: "Field demonstrator and sovereign inference module", capitalNeedMtl: 12, validationAssets: 5 },
  { year: "2028", trl: 7, target: "Pilot deployments across mobility and defense domains", capitalNeedMtl: 38, validationAssets: 9 },
  { year: "2029", trl: 8, target: "CPO path, domestic Germanium supply, NOORLINER sub-scale demo", capitalNeedMtl: 74, validationAssets: 14 },
  { year: "2030+", trl: 9, target: "Sovereign edge AI production ecosystem", capitalNeedMtl: 120, validationAssets: 21 },
];

const milestones = [
  { quarter: "2026 Q2", objective: "TEKNOFEST Acceleration 1M TL package readiness", owner: "Program", status: "On Track", confidencePct: 82 },
  { quarter: "2026 Q3", objective: "NOOR-1 bench validation below 100ns target", owner: "Silicon", status: "Validated", confidencePct: 91 },
  { quarter: "2026 Q4", objective: "ITU Trisonic airflow and enclosure validation", owner: "Aerospace", status: "Planned", confidencePct: 73 },
  { quarter: "2027 Q2", objective: "TRL-6 field demonstrator with sovereign edge loop", owner: "Systems", status: "Critical Path", confidencePct: 68 },
  { quarter: "2028 Q1", objective: "NOOR AXION pilot autonomy stack integration", owner: "Mobility", status: "Planned", confidencePct: 76 },
  { quarter: "2029 Q2", objective: "NOORLINER sub-scale demo and CPO supply chain gate", owner: "Infrastructure", status: "Strategic", confidencePct: 61 },
];

router.get("/noor/telemetry/summary", (_req, res): void => {
  res.json(GetNoorTelemetrySummaryResponse.parse(summary));
});

router.get("/noor/telemetry/latency-trend", (_req, res): void => {
  res.json(GetNoorLatencyTrendResponse.parse(latencyTrend));
});

router.get("/noor/telemetry/domain-kpis", (_req, res): void => {
  res.json(GetNoorDomainKpisResponse.parse(domainKpis));
});

router.get("/noor/telemetry/trl-roadmap", (_req, res): void => {
  res.json(GetNoorTrlRoadmapResponse.parse(trlRoadmap));
});

router.get("/noor/telemetry/milestones", (_req, res): void => {
  res.json(GetNoorMilestonesResponse.parse(milestones));
});

export default router;
