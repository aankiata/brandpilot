"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { modules, type ModuleId } from "@/lib/content";
import { audienceHypotheses, businessOutcomes, campaignScenePlan, creativeTerritories, defaultStrategyText, evaluationDimensions, evidenceLibrary, kpiDefinitions, moduleChecklists, riskItems, strategyNodes, type StrategyKey } from "@/lib/workspace-model";
import { useWorkspace, type DemoOutput, type EvaluationDecision, type ModuleStatus, type OutputStatus, type ProductClaimStatus, type RiskStatus, type Scores } from "@/components/WorkspaceState";

const dimensionMeta: { key: keyof Scores; criterion: string; prompt: string }[] = [
  { key: "brand", criterion: "Brand alignment", prompt: "Does the idea reflect approved positioning, voice, pillars and guardrails?" },
  { key: "audience", criterion: "Audience relevance", prompt: "Is it grounded in motivations and context supported by audience evidence?" },
  { key: "originality", criterion: "Creative originality", prompt: "Is it distinctive in strategy and memory, not only in visual style?" },
  { key: "accuracy", criterion: "Product accuracy", prompt: "Are visible details and product claims checked against current sources?" },
  { key: "execution", criterion: "Execution quality", prompt: "Can it be produced at the intended creative and technical standard?" },
  { key: "measurement", criterion: "Measurement readiness", prompt: "Are objectives, KPIs, tracking, consent and ownership defined?" },
];

const statusOptions: ModuleStatus[] = ["Not started", "In progress", "Needs review", "Approved"];
const riskOptions: RiskStatus[] = ["Open", "Under review", "Resolved"];

function PageHeader({ eyebrow, title, intro, action }: { eyebrow: string; title: string; intro: string; action?: React.ReactNode }) {
  return <header className="intel-page-heading"><div><span className="eyebrow">{eyebrow}</span><h2>{title}</h2></div><div className="intel-heading-side"><p>{intro}</p>{action}</div></header>;
}

function StatusTag({ status }: { status: OutputStatus | ModuleStatus | RiskStatus | string }) {
  const tone = status === "Approved" || status === "Resolved" ? "good" : status === "Needs review" || status === "Under review" || status === "In review" ? "watch" : "quiet";
  return <span className={`intel-status ${tone}`}><i />{status}</span>;
}

function ModuleStatusSelect({ moduleId }: { moduleId: ModuleId }) {
  const { moduleStatus, setModuleStatus } = useWorkspace();
  const value = moduleStatus[moduleId] ?? "Not started";
  return <label className="intel-status-select"><span>Stage decision</span><select className="select-field" value={value} onChange={(event) => setModuleStatus(moduleId, event.target.value as ModuleStatus)} aria-label={`${modules.find((module) => module.id === moduleId)?.name} stage decision`}>{statusOptions.map((status) => <option key={status}>{status}</option>)}</select></label>;
}

function StrategyCanvas() {
  const { strategy, strategyHistory, moduleStatus, setStrategyText } = useWorkspace();
  const [selected, setSelected] = useState<StrategyKey>("proposition");
  const [draft, setDraft] = useState(strategy.proposition);
  const [editing, setEditing] = useState(false);
  const node = strategyNodes.find((item) => item.key === selected) ?? strategyNodes[0];
  const currentText = strategy[selected];
  const chooseNode = (key: StrategyKey) => { setSelected(key); setDraft(strategy[key]); setEditing(false); };
  return <section className="intel-canvas" aria-labelledby="strategy-canvas-heading">
    <div className="intel-section-head"><div><span className="eyebrow">Shared campaign logic</span><h3 id="strategy-canvas-heading">Strategy canvas</h3></div><span className="intel-canvas-note">Scroll sideways to see all seven stages. Select one to inspect its evidence and downstream impact.</span></div>
    <div className="intel-node-track" role="list" aria-label="Campaign strategy stages">{strategyNodes.map((item, index) => <div className="intel-node-wrap" role="listitem" key={item.key}>
      <button className={`intel-node ${selected === item.key ? "selected" : ""}`} aria-pressed={selected === item.key} onClick={() => chooseNode(item.key)}>
        <span className="intel-node-index">0{index + 1}</span><strong>{item.label}</strong><small>{item.kind}</small><StatusTag status={moduleStatus[item.moduleId] ?? "Not started"} />
      </button>{index < strategyNodes.length - 1 && <span className="intel-node-link" aria-hidden="true">→</span>}
    </div>)}</div>
    <div className="intel-inspector">
      <div className="intel-inspector-intro"><span className="eyebrow">Selected intelligence · {node.kind}</span><h4>{node.label}</h4><p>{node.rationale}</p>
        <div className="intel-evidence"><span>Evidence / current basis</span><p>{node.evidence}</p>{node.source && <a href={node.source} target="_blank" rel="noreferrer">Open manufacturer source ↗</a>}</div>
      </div>
      <div className="intel-inspector-edit"><label htmlFor="strategy-text" className="form-label">Working statement · saved to this browser</label>{editing ? <textarea id="strategy-text" className="text-area" value={draft} onChange={(event) => setDraft(event.target.value)} /> : <p className="intel-working-copy">{currentText}</p>}
        <div className="output-actions">{editing ? <><button className="tiny-button primary" onClick={() => { setStrategyText(selected, draft); setEditing(false); }}>Save statement</button><button className="tiny-button" onClick={() => { setDraft(currentText); setEditing(false); }}>Cancel</button></> : <button className="tiny-button" onClick={() => { setDraft(currentText); setEditing(true); }}>Edit statement</button>}</div>
        <div className="intel-downstream"><span>Connected modules</span><div>{node.downstream.map((item) => <span key={item}>{item}</span>)}</div></div>
        <details className="intel-strategy-history"><summary>Revision history · {strategyHistory[selected]?.length ?? 1} saved versions</summary><ol>{(strategyHistory[selected] ?? [currentText]).map((version, index) => <li key={`${index}-${version}`}><span>Version {String(index + 1).padStart(2, "0")}</span><p>{version}</p>{index < (strategyHistory[selected]?.length ?? 1) - 1 && <button className="tiny-button" onClick={() => setStrategyText(selected, version)}>Restore this version</button>}</li>)}</ol></details>
      </div>
    </div>
  </section>;
}

function Pipeline() {
  const { moduleStatus, checks } = useWorkspace();
  const getProgress = (id: ModuleId) => {
    const items = moduleChecklists[id];
    const done = items.filter((item) => checks[`${id}::${item}`]).length;
    return { done, total: items.length, status: moduleStatus[id] ?? "Not started" };
  };
  return <section className="intel-pipeline" aria-labelledby="pipeline-heading"><div className="intel-section-head"><div><span className="eyebrow">Seven connected stages</span><h3 id="pipeline-heading">Campaign pipeline</h3></div><span className="intel-canvas-note">Completion counts come from saved review checks.</span></div>
    <div className="intel-pipeline-list">{modules.map((module, index) => { const stage = getProgress(module.id as ModuleId); return <Link href={`/workspace/${module.id}`} className="intel-pipeline-stage" key={module.id}>
      <span className="intel-pipeline-number">{module.number}</span><div className="intel-pipeline-main"><strong>{module.name}</strong><span>{stage.done} / {stage.total} review checkpoints</span><div className="intel-progress-track"><i style={{ width: `${stage.total ? stage.done / stage.total * 100 : 0}%` }} /></div></div><StatusTag status={stage.status} /><span className="intel-stage-arrow">↗</span>
    </Link>; })}</div>
  </section>;
}

function RiskCentre() {
  const { risks, setRiskStatus } = useWorkspace();
  return <section className="intel-risk-centre" aria-labelledby="risk-heading"><div className="intel-section-head"><div><span className="eyebrow">Decisions and dependencies</span><h3 id="risk-heading">Risk & readiness register</h3></div><span className="intel-canvas-note">A locally changed status records a user decision; it does not validate the underlying item.</span></div>
    <div className="intel-risk-list">{riskItems.map((risk, index) => { const status = risks[risk.id] ?? "Open"; const owner = modules.find((module) => module.id === risk.moduleId); return <article className="intel-risk-row" key={risk.id}>
      <span className="intel-risk-number">0{index + 1}</span><div className="intel-risk-copy"><div className="intel-risk-title"><h4>{risk.title}</h4><span>{risk.severity}</span></div><p>{risk.detail}</p><Link href={`/workspace/${risk.moduleId}`}>{owner?.number} · {owner?.name} ↗</Link></div><div className="intel-risk-action"><label className="form-label" htmlFor={`risk-${risk.id}`}>Local action status</label><select id={`risk-${risk.id}`} className="select-field" value={status} onChange={(event) => setRiskStatus(risk.id, event.target.value as RiskStatus)}>{riskOptions.map((item) => <option key={item}>{item}</option>)}</select><small>{risk.action}</small></div>
    </article>; })}</div>
  </section>;
}

function BusinessValueDashboard() {
  const { scores, evaluationReports } = useWorkspace();
  const documentedKpis = kpiDefinitions.filter((item) => item.objective && item.definition && item.method && item.event && item.source && item.stage && item.frequency).length;
  return <section className="intel-business-dashboard" aria-labelledby="business-value-heading">
    <div className="intel-section-head"><div><span className="eyebrow">Business-value intelligence · no uplift claims</span><h3 id="business-value-heading">Outcomes and measurement readiness</h3></div><span className="intel-canvas-note">Capability status is separate from observed campaign impact.</span></div>
    <div className="intel-value-summary"><div><span>Defined KPI specifications</span><strong>{documentedKpis} / {kpiDefinitions.length}</strong><small>Planning coverage · no metrics collected</small></div><div><span>Instrumented signals</span><strong>00</strong><small>Not yet measured</small></div><div><span>Saved evaluation snapshots</span><strong>{String(evaluationReports.length).padStart(2, "0")}</strong><small>Local review history</small></div></div>
    <div className="intel-value-grid">{businessOutcomes.map((outcome) => <article className="intel-value-card" key={outcome.id}><div className="intel-value-card-top"><span className="eyebrow">Designed outcome</span><span className={`intel-data-state ${outcome.state.toLowerCase().replaceAll(" ", "-")}`}>{outcome.state}</span></div><h4>{outcome.name}</h4><p>{outcome.designedToImprove}</p><dl><div><dt>Supporting modules</dt><dd>{outcome.modules.map((name) => <span key={name}>{name}</span>)}</dd></div><div><dt>Measurement method</dt><dd>{outcome.measurement}</dd></div><div><dt>Evidence available</dt><dd>{outcome.evidence}</dd></div><div><dt>Still needs verification</dt><dd>{outcome.verify}</dd></div></dl><footer>{outcome.readiness}</footer></article>)}</div>
    <div className="intel-measurement-readiness"><div><span className="eyebrow">Campaign measurement readiness · specification only</span><h4>4 KPI definitions · 0 instrumented · 0 observed results</h4><p>Readiness counts reflect whether each KPI has an objective, definition, method, event, source, stage, and reporting cadence. They do not represent campaign performance.</p><div className="intel-kpi-coverage"><span>Specification completeness</span><div><i style={{ width: `${documentedKpis / kpiDefinitions.length * 100}%` }} /></div><strong>{documentedKpis} / {kpiDefinitions.length}</strong></div></div><ul><li><b>Before launch</b> approve a consent basis, event owner, baseline, and data-retention plan.</li><li><b>During launch</b> QA event firing and report by the frequency defined for each KPI.</li><li><b>After launch</b> report observed values with source, time window, sample limits, and comparison basis.</li></ul></div>
    <div className="intel-six-score-summary"><div><span className="eyebrow">Campaign evaluation · six criteria</span><p>Current local judgement · normalized to 10</p></div>{dimensionMeta.map((item) => <div key={item.key}><span>{item.criterion}</span><strong>{(scores[item.key] * 2).toFixed(1)}<small> / 10</small></strong></div>)}</div>
  </section>;
}

function OutputWorkbench() {
  const { outputs, updateOutput, regenerateOutput, setOutputStatus } = useWorkspace();
  const [editing, setEditing] = useState<string | null>(null);
  const [draft, setDraft] = useState("");
  const [compare, setCompare] = useState<string | null>(null);
  const beginEdit = (output: DemoOutput) => { setEditing(output.id); setDraft(output.body); setCompare(null); };
  return <section className="intel-output-workbench" aria-labelledby="output-heading"><div className="intel-section-head"><div><span className="eyebrow">Campaign copy · local prototype</span><h3 id="output-heading">Working outputs</h3></div><span className="intel-canvas-note">Human approval is explicit and reversible.</span></div>
    <div className="intel-output-list">{outputs.map((output) => <article className="intel-output" key={output.id}>
      <div className="intel-output-top"><span className="eyebrow">{output.category}</span><StatusTag status={output.status} /></div><h4>{output.title}</h4>
      {editing === output.id ? <><label className="form-label" htmlFor={`edit-${output.id}`}>Revise demonstration copy</label><textarea id={`edit-${output.id}`} className="text-area" value={draft} onChange={(event) => setDraft(event.target.value)} /><div className="output-actions"><button className="tiny-button primary" onClick={() => { updateOutput(output.id, draft); setEditing(null); }}>Save revision</button><button className="tiny-button" onClick={() => setEditing(null)}>Cancel</button></div></> : <p className="intel-output-body">{output.body}</p>}
      {compare === output.id && <div className="intel-version-compare"><div><span className="form-label">Current version · {output.history.length}</span><p>{output.body}</p></div><div><span className="form-label">Previous version</span><p>{output.previous ?? "No previous version. Edit or create a local alternative to compare."}</p></div></div>}
      <div className="intel-output-footer"><div className="output-actions"><button className="tiny-button" onClick={() => beginEdit(output)}>Edit</button><button className="tiny-button" onClick={() => { regenerateOutput(output.id); setEditing(null); }}>Create local alternative</button><button className="tiny-button" onClick={() => setCompare(compare === output.id ? null : output.id)}>{compare === output.id ? "Close comparison" : "Compare versions"}</button><button className="tiny-button danger" onClick={() => setOutputStatus(output.id, "Rejected")}>Reject</button><button className="tiny-button primary" onClick={() => setOutputStatus(output.id, "Approved")}>Approve</button></div><span>{output.history.length} saved version{output.history.length === 1 ? "" : "s"}</span></div>
    </article>)}</div><p className="intel-boundary-note">Local sample alternatives only. No AI service is connected; approvals are stored in this browser and do not constitute brand sign-off.</p>
  </section>;
}

function Scorecard({ detailed = false }: { detailed?: boolean }) {
  const { scores, setScore, criterionStatus, setCriterionStatus, productClaimStatus, evaluationConcept, evaluationDecision } = useWorkspace();
  const total = Object.values(scores).reduce((sum, value) => sum + value, 0);
  const accuracyWarning = productClaimStatus === "Unsupported" || productClaimStatus === "Unreviewed" || scores.accuracy <= 2;
  const stateLabel = productClaimStatus === "Unsupported" ? "Blocked · unsupported product claim" : accuracyWarning ? "Human product review required" : total >= 27 ? "Strong draft · approval still required" : total >= 18 ? "Developing · review gaps remain" : "Needs revision";
  return <section className="intel-scorecard" aria-labelledby={detailed ? "scorecard-detail-heading" : "scorecard-heading"}><div className="intel-section-head"><div><span className="eyebrow">Six evaluation criteria · 0–5 each</span><h3 id={detailed ? "scorecard-detail-heading" : "scorecard-heading"}>Campaign scorecard</h3></div><span className="intel-canvas-note">Concept: {creativeTerritories.find((item) => item.id === evaluationConcept)?.name ?? evaluationConcept} · {evaluationDecision}</span></div>
    <div className="intel-score-summary"><div><strong>{total.toFixed(1)}<small> / 30</small></strong><span>{stateLabel}</span></div><p>Every criterion is also normalized to 0–10. Product accuracy remains an independent gate; creative strength cannot clear unsupported product information.</p></div>
    {accuracyWarning && <div className={`intel-accuracy-alert ${productClaimStatus === "Unsupported" ? "critical" : "watch"}`} role="status"><b>{productClaimStatus === "Unsupported" ? "Unsupported product claim flagged" : "Product accuracy not cleared"}</b><span>{productClaimStatus === "Unsupported" ? "This concept cannot be marked ready even when creative scores are high." : "The vehicle imagery and current-market product details still need source review."}</span></div>}
    <div className="intel-dimension-list">{dimensionMeta.map((item) => { const detail = evaluationDimensions.find((entry) => entry.key === item.key); const status = criterionStatus[item.key] ?? "Not started"; const normalized = scores[item.key] * 2; return <article className="intel-dimension" key={item.key}><div className="intel-dimension-heading"><div><span className="eyebrow">{item.criterion}</span><p>{detail?.definition ?? item.prompt}</p></div><div className="intel-score-control"><output aria-live="polite"><strong>{scores[item.key].toFixed(1)}</strong><span>/5</span><b>{normalized.toFixed(1)} / 10</b></output><input type="range" min="0" max="5" step="0.5" value={scores[item.key]} aria-label={`${item.criterion} score out of five`} onChange={(event) => setScore(item.key, Number(event.target.value))} /></div></div>{detailed && detail && <div className="intel-dimension-evidence"><p><b>Evaluation question</b>{detail.question}</p><p><b>Rationale</b>{detail.rationale}</p><p><b>Supporting evidence</b>{detail.evidence}</p><p><b>Weakness</b>{detail.weakness}</p><p><b>Risk · {detail.riskLevel}</b>{detail.risk}</p><p><b>Recommended improvement</b>{detail.recommendation}</p><label className="intel-criterion-state"><span>Human approval status</span><select className="select-field" value={status} onChange={(event) => setCriterionStatus(item.key, event.target.value as ModuleStatus)} aria-label={`${item.criterion} approval status`}>{statusOptions.map((option) => <option key={option}>{option}</option>)}</select></label></div>}</article>; })}</div>
    {!detailed && <div className="intel-score-footer"><span>Approval state · {evaluationDecision}</span><span>Selected concept · {creativeTerritories.find((item) => item.id === evaluationConcept)?.name ?? evaluationConcept}</span></div>}
    {detailed && <p className="intel-boundary-note">Scores express a local review judgement only. They are not test results, market findings, or approval evidence. Set a source-supported product review explicitly; the interface does not verify claims automatically.</p>}
  </section>;
}

function SharedReviewChecks({ moduleId }: { moduleId: ModuleId }) {
  const { checks, setChecklistItem, moduleStatus } = useWorkspace();
  const items = moduleChecklists[moduleId];
  const done = items.filter((item) => checks[`${moduleId}::${item}`]).length;
  return <section className="intel-review-checks"><div className="intel-section-head"><div><span className="eyebrow">Shared campaign state</span><h3>Review checkpoints</h3></div><span>{done} / {items.length}</span></div><ul className="intel-checklist">{items.map((item) => <li key={item}><label><input type="checkbox" checked={Boolean(checks[`${moduleId}::${item}`])} onChange={(event) => setChecklistItem(moduleId, item, event.target.checked)} /><span>{item}</span></label></li>)}</ul><ModuleStatusSelect moduleId={moduleId} /><p className="intel-boundary-note">Checking a box records a local review action; it does not verify a source, asset or claim.</p></section>;
}

function EvidenceLibrary() {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("All");
  const categories = ["All", ...Array.from(new Set(evidenceLibrary.map((item) => item.category)))];
  const matches = evidenceLibrary.filter((item) => (filter === "All" || item.category === filter) && `${item.title} ${item.claim} ${item.sourceLabel}`.toLowerCase().includes(query.toLowerCase()));
  return <section className="intel-evidence-library"><div className="intel-section-head"><div><span className="eyebrow">Brand knowledge · source and interpretation index</span><h3>Evidence library</h3></div><span className="intel-canvas-note">Verified facts, source observations, interpretations, hypotheses, and unverified claims stay distinct.</span></div><div className="intel-filter-row"><label className="form-label" htmlFor="evidence-search">Search evidence</label><input id="evidence-search" className="text-field" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search source notes" /><div className="intel-filter-tabs" role="group" aria-label="Filter evidence category">{categories.map((category) => <button key={category} className={filter === category ? "active" : ""} onClick={() => setFilter(category)}>{category}</button>)}</div></div><div className="intel-evidence-list">{matches.map((item) => <article key={item.id}><div className="intel-evidence-card-heading"><span className="eyebrow">{item.category}</span><StatusTag status={item.verificationStatus} /></div><h4>{item.title}</h4><p>{item.claim}</p><dl><div><dt>Source</dt><dd>{item.sourceLabel}{item.source && <> · <a href={item.source} target="_blank" rel="noreferrer">Open source ↗</a></>}</dd></div><div><dt>Date</dt><dd>{item.sourceDate}</dd></div><div><dt>Scope</dt><dd>{item.scope}</dd></div><div><dt>Related</dt><dd>{item.related}</dd></div><div><dt>Last reviewed</dt><dd>{item.lastReviewed}</dd></div></dl><small>{item.status}</small></article>)}</div></section>;
}

function AudienceWorkbench() {
  const [selected, setSelected] = useState(0);
  const profile = audienceHypotheses[selected];
  return <section className="intel-audience-workbench"><div className="intel-section-head"><div><span className="eyebrow">Research prompts · not findings</span><h3>Audience opportunity hypotheses</h3></div><span className="intel-status watch"><i />Unvalidated</span></div><div className="intel-audience-tabs" role="tablist" aria-label="Audience hypotheses">{audienceHypotheses.map((item, index) => <button role="tab" aria-selected={selected === index} className={selected === index ? "active" : ""} key={item.name} onClick={() => setSelected(index)}>{item.name}</button>)}</div><article className="intel-audience-detail"><span className="eyebrow">Hypothesis 0{selected + 1}</span><h4>{profile.name}</h4><div className="intel-audience-facts"><div><span>Possible motivation</span><p>{profile.motivation}</p></div><div><span>Possible barrier</span><p>{profile.barrier}</p></div><div><span>Why it matters to this story</span><p>{profile.why}</p></div></div><div className="intel-research-question"><span>Research question</span><p>“{profile.question}”</p><small>Next evidence step: qualitative interviews and approved market research. No audience result is currently connected.</small></div></article></section>;
}

function StrategyAlternatives() {
  const { strategy, setStrategyText } = useWorkspace();
  const options = [defaultStrategyText.proposition, "The destination matters. So does the calm you bring with you.", "Arrive with less noise around you, and more of yourself intact."];
  const [compare, setCompare] = useState(false);
  return <section className="intel-strategy-alternatives"><div className="intel-section-head"><div><span className="eyebrow">Positioning to proposition</span><h3>Strategy route</h3></div><span className="intel-canvas-note">Sample copy directions · select to make one the current working line.</span></div><div className="intel-strategy-bridge">{strategyNodes.slice(0, 5).map((node, index) => <div key={node.key}><span>0{index + 1} · {node.label}</span><p>{strategy[node.key]}</p></div>)}</div><div className="intel-alternative-list">{options.map((copy, index) => <button key={copy} className={`intel-alternative ${strategy.proposition === copy ? "active" : ""}`} aria-pressed={strategy.proposition === copy} onClick={() => setStrategyText("proposition", copy)}><span>Direction 0{index + 1}{strategy.proposition === copy ? " · selected" : ""}</span><strong>{copy}</strong><small>{index === 0 ? "Current campaign proposition" : "Local sample alternative · not generated by an AI service"}</small></button>)}</div><button className="tiny-button" onClick={() => setCompare((value) => !value)}>{compare ? "Close rationale view" : "Compare strategic rationale"}</button>{compare && <div className="intel-rationale-grid"><p><b>Current premise</b>Personal calm gives the campaign an emotional centre while the arrival remains understated.</p><p><b>Open question</b>Validate whether the passenger tension resonates with the intended audience before using it as a market truth.</p></div>}</section>;
}

function CreativeDirectionWorkbench() {
  const { territory, setTerritory } = useWorkspace();
  const chosen = creativeTerritories.find((item) => item.id === territory) ?? creativeTerritories[0];
  return <section className="intel-territories"><div className="intel-section-head"><div><span className="eyebrow">Creative directions</span><h3>Three ways into the story</h3></div><span className="intel-canvas-note">Routes are comparative prompts; the current campaign remains Quiet Arrival.</span></div><div className="intel-territory-grid">{creativeTerritories.map((item, index) => <button key={item.id} className={`intel-territory ${territory === item.id ? "active" : ""}`} onClick={() => setTerritory(item.id)} aria-pressed={territory === item.id}><div className="intel-territory-image"><img src={item.image} alt="" /><span>Territory 0{index + 1}</span></div><div className="intel-territory-copy"><h4>{item.name}</h4><p className="intel-territory-thought">{item.thought}</p><small>{item.mood}</small><div><b>Creative risk</b><p>{item.risk}</p></div></div></button>)}</div><p className="intel-boundary-note">The supplied photos are previews; rights, talent windows, accurate vehicle identity, and high-resolution masters need review.</p></section>;
}

function CampaignEngineering() {
  const { scenes, setScenePlanned } = useWorkspace();
  return <section className="intel-production-plan"><div className="intel-section-head"><div><span className="eyebrow">Production sequence</span><h3>Six-scene architecture</h3></div><span className="intel-canvas-note">Scene planning status is shared across routes in this browser.</span></div><div className="intel-scene-list">{campaignScenePlan.map((scene) => <article className="intel-scene" key={scene.number}><div className="intel-scene-image"><img src={scene.image} alt="" /><span>{scene.number}</span></div><div className="intel-scene-copy"><span className="eyebrow">{scene.status}</span><h4>{scene.title}</h4><p>{scene.direction}</p></div><label className="intel-scene-check"><input type="checkbox" checked={Boolean(scenes[scene.number])} onChange={(event) => setScenePlanned(scene.number, event.target.checked)} /><span>Planned</span></label></article>)}</div><div className="intel-production-requirements"><h4>Open production requirements</h4><ul><li>Clean, cleared landscape video for genuine movement and any video-scrubbed chapter.</li><li>High-resolution authorized photo masters; current set is 1024px preview renditions.</li><li>Written image and talent rights confirmation, including the documented talent-use window.</li><li>Product and market verification of visible details and any copy that makes a factual claim.</li></ul></div><div className="intel-asset-boundary"><strong>Video source excluded</strong><p>The provided clips are portrait with visible embedded handles/text in sampled frames. No overlays are removed and no clip is used as campaign footage.</p><a href="/assets/videos/README.md" target="_blank" rel="noreferrer">Open asset note ↗</a></div></section>;
}

function EvaluationWorkbench() {
  const { answers, setReviewAnswer, evaluationConcept, conceptScores, setEvaluationConcept, evaluationDecision, setEvaluationDecision, evaluationReportDraft, setEvaluationReportDraft, evaluationReports, saveEvaluationReport, productClaimStatus, setProductClaimStatus, scores } = useWorkspace();
  const selectedConcept = creativeTerritories.find((item) => item.id === evaluationConcept) ?? creativeTerritories[0];
  const questions = [
    ["brand", "Brand connection", "Does the idea genuinely belong to the brand?"],
    ["human", "Human truth", "Does it express a real human truth?"],
    ["originality", "Creative originality", "Is it creatively original?"],
    ["product", "Product role", "Does the product have a meaningful role?"],
    ["experience", "Audience experience", "Does the experience give the audience something to feel, discover or do?"],
  ];
  const total = Object.values(scores).reduce((sum, score) => sum + score, 0);
  const generatedReport = `CAMPAIGN EVALUATION · ${selectedConcept.name}\n\nWorking score: ${total.toFixed(1)} / 30. The six normalized criteria are shown in the scorecard below.\n\nProduct claim review: ${productClaimStatus}. This status is a human-entered review state; the application does not verify product claims automatically.\n\nCreative discussion:\n${questions.map(([key, label, question]) => `• ${label}: ${answers[key] ?? "Not reviewed"} — ${question}`).join("\n")}\n\nDecision: ${evaluationDecision}.\n\nEvidence boundary: audience assumptions, product identity, source freshness, asset rights, and market-specific equipment require human verification before publication.`;
  const saveAs = (decision: EvaluationDecision) => saveEvaluationReport(decision, evaluationReportDraft || generatedReport);
  return <section className="intel-evaluation-suite">
    <div className="intel-section-head"><div><span className="eyebrow">Campaign evaluation · concept-level review</span><h3>Evaluate a creative direction</h3></div><span className="intel-status watch"><i />Human decision · local only</span></div>
    <div className="intel-evaluation-target"><label htmlFor="evaluation-concept">Concept under review</label><select id="evaluation-concept" className="select-field" value={evaluationConcept} onChange={(event) => setEvaluationConcept(event.target.value)}>{creativeTerritories.map((concept) => <option key={concept.id} value={concept.id}>{concept.name}</option>)}</select><div><span className="eyebrow">Emotional territory</span><h4>{selectedConcept.name}</h4><p>{selectedConcept.thought}</p><small>{selectedConcept.mood} · Risk: {selectedConcept.risk}</small></div></div>
    <div className="intel-concept-compare"><div className="intel-section-head"><div><span className="eyebrow">Compare alternative campaign directions</span><h4>Concept score comparison</h4></div><span>Unscored directions stay marked “Not evaluated”.</span></div><div className="intel-comparison-table-wrap"><table className="intel-comparison-table"><thead><tr><th scope="col">Criterion</th>{creativeTerritories.map((concept) => <th scope="col" key={concept.id}><button className={evaluationConcept === concept.id ? "active" : ""} onClick={() => setEvaluationConcept(concept.id)}>{concept.name}</button></th>)}</tr></thead><tbody>{dimensionMeta.map((criterion) => <tr key={criterion.key}><th scope="row">{criterion.criterion}</th>{creativeTerritories.map((concept) => { const conceptScore = conceptScores[concept.id]?.[criterion.key]; return <td key={concept.id}>{typeof conceptScore === "number" ? <><b>{conceptScore.toFixed(1)} / 5</b><small>{(conceptScore * 2).toFixed(1)} / 10</small></> : <span>Not evaluated</span>}</td>; })}</tr>)}</tbody></table></div></div>
    <div className="intel-section-head"><div><span className="eyebrow">Human review before approval</span><h4>Five creative evaluation questions</h4></div><span className="intel-canvas-note">Answers are saved against the selected concept and do not replace supporting evidence.</span></div>
    <div className="intel-question-list">{questions.map(([key, label, question], index) => <article key={key}><span>0{index + 1} · {label}</span><p>{question}</p><div role="group" aria-label={`${label} discussion status`} className="intel-response-group">{["Yes", "Review", "No"].map((answer) => <button key={answer} className={answers[key] === answer ? "selected" : ""} aria-pressed={answers[key] === answer} onClick={() => setReviewAnswer(key, answer as "Yes" | "Review" | "No")}>{answer}</button>)}</div></article>)}</div>
    <div className="intel-claim-review"><div><span className="eyebrow">Independent accuracy gate</span><h4>Product-claim review</h4><p>A creative score never clears an unsupported detail or claim. Select a state only after a human compares the content with an approved, current source.</p></div><label htmlFor="product-claim-status">Review status<select id="product-claim-status" className="select-field" value={productClaimStatus} onChange={(event) => setProductClaimStatus(event.target.value as ProductClaimStatus)}><option>Unreviewed</option><option>Source supported</option><option>Unsupported</option></select></label>{productClaimStatus === "Unsupported" && <strong role="alert">Product accuracy warning · this concept is blocked from approval pending correction and source review.</strong>}{productClaimStatus === "Unreviewed" && <strong role="status">Product accuracy not cleared · verify model identity, visible details, market equipment, and claims.</strong>}</div>
    <div className="intel-report-builder"><div className="intel-section-head"><div><span className="eyebrow">Reviewable evaluation report</span><h4>Report and decision</h4></div><StatusTag status={evaluationDecision} /></div><div className="intel-report-actions"><button className="tiny-button" onClick={() => { setEvaluationReportDraft(generatedReport); setEvaluationDecision("In review"); }}>{evaluationReports.some((report) => report.conceptId === evaluationConcept) ? "Re-evaluate" : "Evaluate"}</button><button className="tiny-button" onClick={() => saveAs("In review")}>Save report</button><button className="tiny-button primary" disabled={productClaimStatus !== "Source supported"} title={productClaimStatus !== "Source supported" ? "A human must mark product claims source-supported before approval." : undefined} onClick={() => saveAs("Approved")}>Approve</button><button className="tiny-button danger" onClick={() => saveAs("Rejected")}>Reject</button><button className="tiny-button" onClick={() => saveAs("Return for revision")}>Return for revision</button></div><label className="form-label" htmlFor="evaluation-report-draft">Generated report · editable before saving</label><textarea id="evaluation-report-draft" className="text-area intel-report-textarea" value={evaluationReportDraft || generatedReport} onChange={(event) => setEvaluationReportDraft(event.target.value)} />{evaluationReports.length > 0 && <div className="intel-report-history"><span className="eyebrow">Saved report history</span>{evaluationReports.filter((report) => report.conceptId === evaluationConcept).map((report) => <details key={report.id}><summary>{new Date(report.createdAt).toLocaleString()} · {report.decision} · {report.total.toFixed(1)} / 30</summary><pre>{report.reportText}</pre></details>)}</div>}<p className="intel-boundary-note">Approval and rejection are local workflow decisions, not manufacturer sign-off. Return for revision preserves the previous report and flags downstream creative and production work.</p></div>
  </section>;
}

function JourneyAndKpis() {
  const [selectedKpi, setSelectedKpi] = useState(0);
  const { checks, setChecklistItem } = useWorkspace();
  const journey = ["Discovery", "Explore", "Consider", "Appointment", "Ownership"];
  const selected = kpiDefinitions[selectedKpi];
  return <section className="intel-measurement"><div className="intel-section-head"><div><span className="eyebrow">Experience & performance intelligence</span><h3>Journey and measurement plan</h3></div><span className="intel-status watch"><i />Planned · no analytics connected</span></div><div className="intel-journey">{journey.map((stage, index) => <div key={stage}><span>0{index + 1}</span><strong>{stage}</strong><small>{["First look", "Discover the story", "Questions and reassurance", "Approved channel hand-off", "Relationship over time"][index]}</small></div>)}</div><div className="intel-kpi-area"><div className="intel-kpi-list" role="tablist" aria-label="KPI definitions">{kpiDefinitions.map((kpi, index) => <button role="tab" aria-selected={index === selectedKpi} className={index === selectedKpi ? "active" : ""} key={kpi.name} onClick={() => setSelectedKpi(index)}><span>0{index + 1}</span><strong>{kpi.name}</strong></button>)}</div><article className="intel-kpi-detail"><span className="eyebrow">Metric definition · {selected.status}</span><h4>{selected.name}</h4><p>{selected.definition}</p><dl><div><dt>Business objective</dt><dd>{selected.objective}</dd></div><div><dt>Event</dt><dd>{selected.event}</dd></div><div><dt>Measurement method</dt><dd>{selected.method}</dd></div><div><dt>Required data source</dt><dd>{selected.source}</dd></div><div><dt>Campaign stage</dt><dd>{selected.stage}</dd></div><div><dt>Reporting frequency</dt><dd>{selected.frequency}</dd></div><div><dt>Measurement status</dt><dd>{selected.status} · no sample result is available</dd></div></dl></article></div><div className="intel-measurement-actions"><label><input type="checkbox" checked={Boolean(checks["experience-performance::kpi-reviewed"])} onChange={(event) => setChecklistItem("experience-performance", "kpi-reviewed", event.target.checked)} /> KPI definition reviewed locally</label><label><input type="checkbox" checked={Boolean(checks["experience-performance::consent-reviewed"])} onChange={(event) => setChecklistItem("experience-performance", "consent-reviewed", event.target.checked)} /> Consent and ownership reviewed locally</label></div><p className="intel-boundary-note">No event tracking, consent mechanism, baseline, channel data, conversion data, or live performance metrics exist in this prototype. No sample values are displayed as results.</p></section>;
}

function CommandCentre() {
  const { outputs, activities, risks, moduleStatus } = useWorkspace();
  const unresolved = riskItems.filter((risk) => (risks[risk.id] ?? "Open") !== "Resolved").length;
  const approved = outputs.filter((item) => item.status === "Approved").length;
  const activeStages = modules.filter((module) => moduleStatus[module.id as ModuleId] === "Approved").length;
  return <>
    <PageHeader eyebrow="BRANDPILOT · strategy and campaign intelligence" title="Make the next decision clear." intro="One connected view of the Quiet Arrival concept: the idea, its evidence, open production needs, and where a human decision is still required." action={<Link href="/campaign/the-quiet-arrival" className="button">Open campaign experience ↗</Link>} />
    <div className="intel-command-summary"><div><span>Campaign context</span><strong>The Quiet Arrival</strong><small>Mercedes-Maybach EQS 680 SUV · independent concept</small></div><div><span>Modules marked approved</span><strong>{activeStages}<small> / 07</small></strong><small>Local stage decisions</small></div><div><span>Open dependencies</span><strong>{String(unresolved).padStart(2, "0")}</strong><small>Of {riskItems.length} tracked risks</small></div><div><span>Human-approved outputs</span><strong>{String(approved).padStart(2, "0")}</strong><small>Of {outputs.length} working copy items</small></div></div>
    <BusinessValueDashboard />
    <div className="intel-workspace-layout"><div className="intel-main-column"><StrategyCanvas /><Pipeline /><RiskCentre /><EvidenceLibrary /><Scorecard /></div><aside className="intel-aside-column"><section className="intel-aside-brief"><span className="eyebrow">Campaign north star</span><blockquote>“True luxury isn't about making an entrance. It's about how you feel when you arrive.”</blockquote><p>Use this as a creative premise. It is not evidence about the audience.</p><Link href="/workspace/creative-strategy">Open strategy module ↗</Link></section><section className="intel-aside-activity"><div className="intel-section-head"><div><span className="eyebrow">Saved locally</span><h3>Decision trail</h3></div></div><ol>{activities.slice(0, 6).map((activity, index) => <li key={`${activity.title}-${index}`}><span>{index === 0 ? "NOW" : activity.time}</span><div><strong>{activity.title}</strong><p>{activity.detail}</p></div></li>)}</ol></section><section className="intel-aside-modules"><span className="eyebrow">Seven connected modules</span><div>{modules.map((module) => <Link key={module.id} href={`/workspace/${module.id}`}><span>{module.number}</span><strong>{module.name}</strong><i>↗</i></Link>)}</div></section></aside></div>
  </>;
}

const moduleIntro: Record<ModuleId, { title: string; intro: string; eyebrow: string; outcome: string }> = {
  "brand-dna": { eyebrow: "01 · Brand DNA Intelligence", title: "Principles before expression.", intro: "Keep source-derived observations, creative interpretations and working assumptions separate. The available manufacturer material is archived and requires current market review.", outcome: "A source-aware foundation for claims, voice and product observations." },
  audience: { eyebrow: "02 · Audience & Cultural Intelligence", title: "Human context, held with care.", intro: "Explore audience opportunities as research questions, not demographic facts. No Indian consumer research or audience statistics are connected to this prototype.", outcome: "A clear route from hypothesis to evidence before the campaign makes a market claim." },
  "creative-strategy": { eyebrow: "03 · Creative Strategy Intelligence", title: "Find the bridge from truth to idea.", intro: "Connect brand material, human motivation and a campaign proposition. This is a worked strategic route, not a validated insight about Maybach customers.", outcome: "A coherent reasoning chain that can be edited, compared and reviewed." },
  "creative-direction": { eyebrow: "04 · Creative Direction Studio", title: "Explore the feeling before the frame.", intro: "Compare visual and narrative territories using genuine supplied photographs. The current stills are previews and do not establish a continuous journey.", outcome: "A stronger point of view with asset, rights and continuity constraints visible." },
  "campaign-engine": { eyebrow: "05 · Campaign Engineering Engine", title: "A story, carried through every format.", intro: "Shape six scenes, track planning checks and expose what production still needs. The supplied short-form videos remain excluded due to visible overlays and unresolved rights.", outcome: "A practical scene plan tied to real asset limitations and approval needs." },
  evaluation: { eyebrow: "06 · Brand & Creative Evaluation", title: "A useful conversation, made visible.", intro: "Use five review questions and six explained dimensions. Creative strength and factual product verification are intentionally scored separately.", outcome: "Transparent reasoning, human decisions and evidence gaps in one review." },
  "experience-performance": { eyebrow: "07 · Experience & Performance Intelligence", title: "Connect the story to the journey.", intro: "Define what the experience should teach the team, and how future instrumentation could measure it. This prototype collects no analytics.", outcome: "A measurable plan without invented business results." },
};

function ModuleWorkbench({ moduleId }: { moduleId: ModuleId }) {
  switch (moduleId) {
    case "brand-dna": return <><EvidenceLibrary /><div className="intel-brand-pillars"><div className="intel-section-head"><div><span className="eyebrow">Review lenses, not verified claims</span><h3>Brand and product guardrails</h3></div></div>{[["Technology", "Ask what the detail contributes to the passenger story; verify every feature claim."], ["Safety", "Do not add safety language without a current, approved source."], ["Comfort", "Use only source-supported descriptions and check market-specific equipment."], ["Design", "Describe what is visible; separate observation from model specification."]].map(([title, copy]) => <article key={title}><span className="eyebrow">Pillar · review lens</span><h4>{title}</h4><p>{copy}</p><StatusTag status="Needs review" /></article>)}</div></>;
    case "audience": return <><AudienceWorkbench /><div className="intel-local-context"><span className="eyebrow">Local relevance</span><h3>Questions for Indian market review</h3><div><p>How do language and regional context change the meaning of “arrival”?</p><p>Which journey occasions, if any, make a restorative travel premise relevant?</p><p>What privacy and consent standards apply to research and campaign measurement?</p></div><small>No cultural behaviour or channel preference is asserted. Review with local research and regional experts.</small></div></>;
    case "creative-strategy": return <StrategyAlternatives />;
    case "creative-direction": return <CreativeDirectionWorkbench />;
    case "campaign-engine": return <CampaignEngineering />;
    case "evaluation": return <><EvaluationWorkbench /><Scorecard detailed /></>;
    case "experience-performance": return <JourneyAndKpis />;
  }
}

export function WorkspaceOverview() { return <CommandCentre />; }

export function WorkspaceModulePage({ moduleId }: { moduleId: string }) {
  const info = moduleIntro[moduleId as ModuleId];
  if (!info) return <PageHeader eyebrow="Workspace" title="Module not found." intro="Return to the campaign command centre to choose one of the seven connected modules." action={<Link href="/workspace" className="button">Back to command centre</Link>} />;
  const id = moduleId as ModuleId;
  const module = modules.find((item) => item.id === id)!;
  const next = modules[(modules.indexOf(module) + 1) % modules.length];
  return <>
    <PageHeader eyebrow={info.eyebrow} title={info.title} intro={info.intro} action={<ModuleStatusSelect moduleId={id} />} />
    <div className="intel-module-overview"><div><span className="eyebrow">Module outcome</span><p>{info.outcome}</p></div><div className="intel-module-context"><span className="eyebrow">Campaign context</span><strong>The Quiet Arrival</strong><small>Shared local state · edits may flag connected stages for review</small></div></div>
    <div className="intel-module-layout"><div className="intel-main-column"><ModuleWorkbench moduleId={id} /><SharedReviewChecks moduleId={id} />{id !== "evaluation" && <OutputWorkbench />}</div><aside className="intel-aside-column"><section className="intel-module-next"><span className="eyebrow">Connected next step</span><h3>{next.name}</h3><p>{id === "audience" ? "Validate the hypothesis before it becomes strategic language." : id === "creative-strategy" ? "Explore more than one emotional route and document the trade-off." : id === "creative-direction" ? "Translate the selected story direction into a scene and asset plan." : id === "campaign-engine" ? "Review product evidence, creative reasoning and execution dependencies." : id === "evaluation" ? "Plan what the digital experience should teach the team and define the event method." : "Keep the campaign joined to source material and a human decision."}</p><Link className="button quiet" href={`/workspace/${next.id}`}>Continue to {next.name} ↗</Link></section><section className="intel-module-next"><span className="eyebrow">Review note</span><p>Actions here save in this browser only. They do not publish content, verify claims, clear assets or create an external approval record.</p><Link href="/workspace">Back to command centre ↗</Link></section></aside></div>
  </>;
}
