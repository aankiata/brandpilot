"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { initialOutputs, modules, type ModuleId } from "@/lib/content";
import { defaultStrategyText, type StrategyKey } from "@/lib/workspace-model";

export type OutputStatus = "Draft" | "In review" | "Approved" | "Rejected";
export type Scores = { brand: number; audience: number; originality: number; accuracy: number; execution: number; measurement: number };
export type ReviewAnswer = "Yes" | "Review" | "No";
export type RiskStatus = "Open" | "Under review" | "Resolved";
export type ModuleStatus = "Not started" | "In progress" | "Needs review" | "Approved";
export type EvaluationDecision = "Draft" | "In review" | "Approved" | "Rejected" | "Return for revision";
export type ProductClaimStatus = "Unreviewed" | "Source supported" | "Unsupported";
export type DemoOutput = { id: string; title: string; category: string; body: string; status: OutputStatus; previous?: string; history: string[] };
export type Activity = { time: string; title: string; detail: string };
export type EvaluationReport = { id: string; conceptId: string; createdAt: string; total: number; scores: Scores; decision: EvaluationDecision; reportText: string };

type WorkspaceData = {
  outputs: DemoOutput[];
  scores: Scores;
  conceptScores: Record<string, Scores>;
  evaluationConcept: string;
  criterionStatus: Partial<Record<keyof Scores, ModuleStatus>>;
  evaluationAnswersByConcept: Record<string, Record<string, ReviewAnswer>>;
  evaluationDecision: EvaluationDecision;
  evaluationReportDraft: string;
  evaluationReports: EvaluationReport[];
  productClaimStatus: ProductClaimStatus;
  activities: Activity[];
  strategy: Record<StrategyKey, string>;
  strategyHistory: Record<StrategyKey, string[]>;
  checks: Record<string, boolean>;
  answers: Record<string, ReviewAnswer>;
  territory: string;
  scenes: Record<string, boolean>;
  risks: Record<string, RiskStatus>;
  moduleStatus: Partial<Record<ModuleId, ModuleStatus>>;
};

type WorkspaceValue = WorkspaceData & {
  updateOutput: (id: string, body: string) => void;
  regenerateOutput: (id: string) => void;
  setOutputStatus: (id: string, status: OutputStatus) => void;
  setScore: (key: keyof Scores, value: number) => void;
  setCriterionStatus: (key: keyof Scores, status: ModuleStatus) => void;
  setEvaluationConcept: (conceptId: string) => void;
  setEvaluationDecision: (decision: EvaluationDecision) => void;
  setEvaluationReportDraft: (draft: string) => void;
  saveEvaluationReport: (decision: EvaluationDecision, reportText: string) => void;
  setProductClaimStatus: (status: ProductClaimStatus) => void;
  setStrategyText: (key: StrategyKey, body: string) => void;
  setChecklistItem: (moduleId: ModuleId, item: string, checked: boolean) => void;
  setReviewAnswer: (key: string, answer: ReviewAnswer) => void;
  setTerritory: (id: string) => void;
  setScenePlanned: (id: string, planned: boolean) => void;
  setRiskStatus: (id: string, status: RiskStatus) => void;
  setModuleStatus: (id: ModuleId, status: ModuleStatus) => void;
  resetDemo: () => void;
};

const storageKey = "brandpilot-workspace-v2";
const legacyStorageKey = "brandpilot-demo-v1";
const defaultScores: Scores = { brand: 3, audience: 2, originality: 3, accuracy: 2, execution: 3, measurement: 1 };
const defaultActivity: Activity[] = [
  { time: "Just now", title: "The Quiet Arrival opened", detail: "Independent campaign concept · local workspace" },
  { time: "Earlier", title: "Evidence boundaries recorded", detail: "Preview photography, rights, and product source need review" },
  { time: "Earlier", title: "Measurement plan drafted", detail: "Metric definitions exist; no analytics are connected" },
];
const defaultOutputs: DemoOutput[] = initialOutputs.map((item) => ({ ...item, history: [item.body] }));
const defaultWorkspace: WorkspaceData = {
  outputs: defaultOutputs,
  scores: defaultScores,
  conceptScores: { "quiet-space": defaultScores },
  evaluationConcept: "quiet-space",
  criterionStatus: {},
  evaluationAnswersByConcept: { "quiet-space": {} },
  evaluationDecision: "Draft",
  evaluationReportDraft: "",
  evaluationReports: [],
  productClaimStatus: "Unreviewed",
  activities: defaultActivity,
  strategy: defaultStrategyText,
  strategyHistory: Object.fromEntries(Object.entries(defaultStrategyText).map(([key, value]) => [key, [value]])) as Record<StrategyKey, string[]>,
  checks: {},
  answers: {},
  territory: "quiet-space",
  scenes: {},
  risks: {},
  moduleStatus: { "brand-dna": "Not started", audience: "Not started", "creative-strategy": "Not started", "creative-direction": "Not started", "campaign-engine": "Not started", evaluation: "Not started", "experience-performance": "Not started" },
};

const alternatives: Record<string, string[]> = {
  "quiet-space": [
    "A quieter environment can make the moments between destinations feel like time that belongs to you.",
    "When the outside world softens, a journey can become a moment to gather yourself.",
    "The journey does not need to fill every silence. It can make room for what matters next.",
  ],
  arrival: [
    "True luxury isn't about making an entrance. It's about how you feel when you arrive.",
    "The destination matters. So does the calm you bring with you.",
    "Arrive with less noise around you, and more of yourself intact.",
  ],
};

const WorkspaceContext = createContext<WorkspaceValue | null>(null);

function migrateAndNormalize(raw: string | null): WorkspaceData {
  if (!raw) return defaultWorkspace;
  const parsed = JSON.parse(raw) as Partial<WorkspaceData> & { outputs?: Partial<DemoOutput>[] };
  return {
    ...defaultWorkspace,
    ...parsed,
    outputs: Array.isArray(parsed.outputs) ? defaultOutputs.map((seed) => {
      const found = parsed.outputs?.find((item) => item.id === seed.id);
      if (!found) return seed;
      const body = typeof found.body === "string" ? found.body : seed.body;
      return { ...seed, ...found, body, history: Array.isArray(found.history) ? found.history : [found.previous ?? body, body] } as DemoOutput;
    }) : defaultOutputs,
    scores: { ...defaultScores, ...(parsed.scores ?? {}) },
    conceptScores: parsed.conceptScores && typeof parsed.conceptScores === "object"
      ? parsed.conceptScores
      : { [typeof parsed.evaluationConcept === "string" ? parsed.evaluationConcept : typeof parsed.territory === "string" ? parsed.territory : "quiet-space"]: { ...defaultScores, ...(parsed.scores ?? {}) } },
    evaluationConcept: typeof parsed.evaluationConcept === "string" ? parsed.evaluationConcept : typeof parsed.territory === "string" ? parsed.territory : "quiet-space",
    criterionStatus: parsed.criterionStatus && typeof parsed.criterionStatus === "object" ? parsed.criterionStatus : {},
    evaluationAnswersByConcept: parsed.evaluationAnswersByConcept && typeof parsed.evaluationAnswersByConcept === "object"
      ? parsed.evaluationAnswersByConcept
      : { [typeof parsed.evaluationConcept === "string" ? parsed.evaluationConcept : "quiet-space"]: parsed.answers && typeof parsed.answers === "object" ? parsed.answers : {} },
    evaluationDecision: parsed.evaluationDecision ?? "Draft",
    evaluationReportDraft: typeof parsed.evaluationReportDraft === "string" ? parsed.evaluationReportDraft : "",
    evaluationReports: Array.isArray(parsed.evaluationReports) ? parsed.evaluationReports as EvaluationReport[] : [],
    productClaimStatus: parsed.productClaimStatus ?? "Unreviewed",
    activities: Array.isArray(parsed.activities) ? parsed.activities.slice(0, 12) as Activity[] : defaultActivity,
    strategy: { ...defaultStrategyText, ...(parsed.strategy ?? {}) },
    strategyHistory: parsed.strategyHistory && typeof parsed.strategyHistory === "object"
      ? { ...defaultWorkspace.strategyHistory, ...parsed.strategyHistory }
      : Object.fromEntries(Object.entries({ ...defaultStrategyText, ...(parsed.strategy ?? {}) }).map(([key, value]) => [key, [value]])) as Record<StrategyKey, string[]>,
    checks: parsed.checks && typeof parsed.checks === "object" ? parsed.checks : {},
    answers: parsed.answers && typeof parsed.answers === "object" ? parsed.answers : {},
    scenes: parsed.scenes && typeof parsed.scenes === "object" ? parsed.scenes : {},
    risks: parsed.risks && typeof parsed.risks === "object" ? parsed.risks : {},
    moduleStatus: parsed.moduleStatus && typeof parsed.moduleStatus === "object" ? parsed.moduleStatus : defaultWorkspace.moduleStatus,
  };
}

export function WorkspaceProvider({ children }: { children: React.ReactNode }) {
  const [data, setData] = useState<WorkspaceData>(defaultWorkspace);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(storageKey) ?? localStorage.getItem(legacyStorageKey);
      setData(migrateAndNormalize(saved));
    } catch {
      localStorage.removeItem(storageKey);
      setData(defaultWorkspace);
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    localStorage.setItem(storageKey, JSON.stringify(data));
  }, [data, ready]);

  const log = useCallback((title: string, detail: string) => {
    setData((current) => ({ ...current, activities: [{ time: "Just now", title, detail }, ...current.activities].slice(0, 12) }));
  }, []);

  const markDownstream = useCallback((moduleIds: ModuleId[], detail: string) => {
    setData((current) => ({
      ...current,
      moduleStatus: { ...current.moduleStatus, ...Object.fromEntries(moduleIds.filter((id) => current.moduleStatus[id] !== "Approved").map((id) => [id, "Needs review"])) },
      activities: [{ time: "Just now", title: "Downstream review flagged", detail }, ...current.activities].slice(0, 12),
    }));
  }, []);

  const updateOutput = useCallback((id: string, body: string) => {
    setData((current) => ({ ...current, outputs: current.outputs.map((item) => item.id === id ? { ...item, previous: item.body, body, history: [...item.history, body].slice(-10), status: "Draft" } : item) }));
    markDownstream(["creative-strategy", "creative-direction", "campaign-engine", "evaluation"], "Campaign copy changed; connected creative and review work needs a fresh look");
  }, [markDownstream]);

  const regenerateOutput = useCallback((id: string) => {
    setData((current) => ({ ...current, outputs: current.outputs.map((item) => {
      if (item.id !== id) return item;
      const options = alternatives[id] ?? [item.body, `${item.body} This is a local demonstration variation.`];
      const body = options[(options.indexOf(item.body) + 1) % options.length];
      return { ...item, previous: item.body, body, history: [...item.history, body].slice(-10), status: "Draft" };
    }) }));
    markDownstream(["creative-strategy", "creative-direction", "campaign-engine", "evaluation"], "A local copy variation was generated; connected work needs review");
  }, [markDownstream]);

  const setOutputStatus = useCallback((id: string, status: OutputStatus) => {
    setData((current) => ({ ...current, outputs: current.outputs.map((item) => item.id === id ? { ...item, status } : item) }));
    log(status === "Approved" ? "Human approval recorded" : status === "Rejected" ? "Output rejected" : "Output returned to draft", "Decision saved in this browser only");
  }, [log]);

  const setScore = useCallback((key: keyof Scores, value: number) => {
    const score = Math.round(Math.max(0, Math.min(5, value)) * 2) / 2;
    setData((current) => {
      const scores = { ...current.scores, [key]: score };
      return { ...current, scores, conceptScores: { ...current.conceptScores, [current.evaluationConcept]: scores }, evaluationDecision: current.evaluationDecision === "Approved" ? "In review" : current.evaluationDecision };
    });
  }, []);

  const setCriterionStatus = useCallback((key: keyof Scores, status: ModuleStatus) => {
    setData((current) => ({ ...current, criterionStatus: { ...current.criterionStatus, [key]: status } }));
    log("Criterion review status updated", `${key} · ${status} · local human decision`);
  }, [log]);

  const setEvaluationConcept = useCallback((conceptId: string) => {
    setData((current) => ({
      ...current,
      evaluationConcept: conceptId,
      scores: current.conceptScores[conceptId] ?? { brand: 0, audience: 0, originality: 0, accuracy: 0, execution: 0, measurement: 0 },
      answers: current.evaluationAnswersByConcept[conceptId] ?? {},
      evaluationDecision: "Draft",
      evaluationReportDraft: "",
    }));
    log("Evaluation concept selected", `${conceptId} · concept-specific scoring`);
  }, [log]);

  const setEvaluationDecision = useCallback((decision: EvaluationDecision) => {
    setData((current) => ({ ...current, evaluationDecision: decision, conceptScores: { ...current.conceptScores, [current.evaluationConcept]: { ...current.scores } } }));
    log("Evaluation decision changed", `${decision} · current concept review`);
  }, [log]);

  const setEvaluationReportDraft = useCallback((draft: string) => {
    setData((current) => ({ ...current, evaluationReportDraft: draft }));
  }, []);

  const saveEvaluationReport = useCallback((decision: EvaluationDecision, reportText: string) => {
    setData((current) => {
      const report: EvaluationReport = {
        id: `evaluation-${Date.now()}`,
        conceptId: current.evaluationConcept,
        createdAt: new Date().toISOString(),
        total: Object.values(current.scores).reduce((sum, score) => sum + score, 0),
        scores: { ...current.scores },
        decision,
        reportText,
      };
      return {
        ...current,
        evaluationDecision: decision,
        conceptScores: { ...current.conceptScores, [current.evaluationConcept]: { ...current.scores } },
        evaluationReportDraft: reportText,
        evaluationReports: [report, ...current.evaluationReports].slice(0, 20),
        moduleStatus: { ...current.moduleStatus, evaluation: decision === "Approved" ? "Approved" : decision === "Return for revision" || decision === "Rejected" ? "Needs review" : "In progress" },
        activities: [{ time: "Just now", title: "Evaluation report saved", detail: `${current.evaluationConcept} · ${decision} · ${report.total}/30 · local review` }, ...current.activities].slice(0, 12),
      };
    });
    if (decision === "Return for revision" || decision === "Rejected") {
      markDownstream(["creative-strategy", "creative-direction", "campaign-engine", "experience-performance"], `Evaluation feedback: ${decision.toLowerCase()} · downstream work flagged for review`);
    }
  }, [markDownstream]);

  const setProductClaimStatus = useCallback((status: ProductClaimStatus) => {
    setData((current) => ({ ...current, productClaimStatus: status, evaluationDecision: current.evaluationDecision === "Approved" ? "In review" : current.evaluationDecision }));
    log("Product claim review updated", `${status} · source review remains human-controlled`);
    if (status === "Unsupported") markDownstream(["brand-dna", "creative-strategy", "creative-direction", "campaign-engine", "evaluation"], "Unsupported product claim flagged; connected work needs review");
  }, [log, markDownstream]);

  const setStrategyText = useCallback((key: StrategyKey, body: string) => {
    setData((current) => ({ ...current, strategy: { ...current.strategy, [key]: body }, strategyHistory: { ...current.strategyHistory, [key]: [...(current.strategyHistory[key] ?? [current.strategy[key]]), body].slice(-12) } }));
    const impact = key === "brandTruth" ? ["brand-dna", "creative-strategy", "creative-direction", "evaluation"] : key === "audienceTension" || key === "culturalOpportunity" || key === "humanTruth" ? ["audience", "creative-strategy", "creative-direction", "evaluation"] : ["creative-strategy", "creative-direction", "campaign-engine", "evaluation"];
    markDownstream(impact as ModuleId[], `${key} changed; connected strategy and creative stages need review`);
  }, [markDownstream]);

  const setChecklistItem = useCallback((moduleId: ModuleId, item: string, checked: boolean) => {
    const key = `${moduleId}::${item}`;
    setData((current) => ({ ...current, checks: { ...current.checks, [key]: checked }, moduleStatus: { ...current.moduleStatus, [moduleId]: "In progress" } }));
    log(checked ? "Checkpoint marked" : "Checkpoint reopened", `${modules.find((module) => module.id === moduleId)?.name} · ${item}`);
  }, [log]);

  const setReviewAnswer = useCallback((key: string, answer: ReviewAnswer) => {
    setData((current) => {
      const conceptAnswers = { ...(current.evaluationAnswersByConcept[current.evaluationConcept] ?? {}), [key]: answer };
      return { ...current, answers: conceptAnswers, evaluationAnswersByConcept: { ...current.evaluationAnswersByConcept, [current.evaluationConcept]: conceptAnswers }, moduleStatus: { ...current.moduleStatus, evaluation: "Needs review" } };
    });
    log("Evaluation discussion updated", `Question ${key} · ${answer} · reviewer decision still required`);
    markDownstream(["creative-strategy", "creative-direction", "campaign-engine"], `Evaluation feedback changed · ${key} · connected creative work needs review`);
  }, [log, markDownstream]);

  const setTerritory = useCallback((id: string) => {
    setData((current) => ({ ...current, territory: id, evaluationConcept: id, scores: current.conceptScores[id] ?? { brand: 0, audience: 0, originality: 0, accuracy: 0, execution: 0, measurement: 0 }, evaluationDecision: "Draft", evaluationReportDraft: "", moduleStatus: { ...current.moduleStatus, "creative-direction": current.moduleStatus["creative-direction"] === "Approved" ? "Approved" : "Needs review", "campaign-engine": current.moduleStatus["campaign-engine"] === "Approved" ? "Approved" : "Needs review", evaluation: current.moduleStatus.evaluation === "Approved" ? "Approved" : "Needs review" } }));
    log("Creative route selected", `${id} · production and evaluation work flagged for review`);
  }, [log]);

  const setScenePlanned = useCallback((id: string, planned: boolean) => {
    setData((current) => ({ ...current, scenes: { ...current.scenes, [id]: planned }, moduleStatus: { ...current.moduleStatus, "campaign-engine": "In progress" } }));
    log(planned ? "Scene planning checkpoint recorded" : "Scene planning checkpoint reopened", id);
  }, [log]);

  const setRiskStatus = useCallback((id: string, status: RiskStatus) => {
    setData((current) => ({ ...current, risks: { ...current.risks, [id]: status } }));
    log("Risk status updated", `${id} · ${status} · local human action`);
  }, [log]);

  const setModuleStatus = useCallback((id: ModuleId, status: ModuleStatus) => {
    setData((current) => ({ ...current, moduleStatus: { ...current.moduleStatus, [id]: status } }));
    log("Stage status changed", `${modules.find((module) => module.id === id)?.name} · ${status}`);
  }, [log]);

  const resetDemo = useCallback(() => {
    setData(defaultWorkspace);
    localStorage.removeItem(storageKey);
    localStorage.removeItem(legacyStorageKey);
  }, []);

  const value = useMemo(() => ({ ...data, updateOutput, regenerateOutput, setOutputStatus, setScore, setCriterionStatus, setEvaluationConcept, setEvaluationDecision, setEvaluationReportDraft, saveEvaluationReport, setProductClaimStatus, setStrategyText, setChecklistItem, setReviewAnswer, setTerritory, setScenePlanned, setRiskStatus, setModuleStatus, resetDemo }), [data, updateOutput, regenerateOutput, setOutputStatus, setScore, setCriterionStatus, setEvaluationConcept, setEvaluationDecision, setEvaluationReportDraft, saveEvaluationReport, setProductClaimStatus, setStrategyText, setChecklistItem, setReviewAnswer, setTerritory, setScenePlanned, setRiskStatus, setModuleStatus, resetDemo]);
  return <WorkspaceContext.Provider value={value}>{children}</WorkspaceContext.Provider>;
}

export function useWorkspace() {
  const value = useContext(WorkspaceContext);
  if (!value) throw new Error("useWorkspace must be used inside WorkspaceProvider");
  return value;
}
