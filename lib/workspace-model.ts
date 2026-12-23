import type { ModuleId } from "@/lib/content";

export type StrategyKey =
  | "brandTruth"
  | "humanTruth"
  | "audienceTension"
  | "culturalOpportunity"
  | "proposition"
  | "campaignIdea"
  | "experience";

export const officialModelSource =
  "https://media.mercedes-benz.com/en/article/513c48d1-48d8-4d8a-b2c4-71a1b92d7c89";

export const strategyNodes: {
  key: StrategyKey;
  label: string;
  kind: string;
  moduleId: ModuleId;
  rationale: string;
  evidence: string;
  source?: string;
  downstream: string[];
}[] = [
  {
    key: "brandTruth",
    label: "Brand truth",
    kind: "Archived manufacturer source",
    moduleId: "brand-dna",
    rationale: "Translate a published product description into an editorial point of view without turning it into an unsupported product promise.",
    evidence: "Mercedes-Benz Media describes an upright hood star, black-panel front with vertical brightwork, and a rear lounge with a cocooning feel. The source is archived and dated 09 October 2023.",
    source: officialModelSource,
    downstream: ["01 Brand DNA", "03 Creative Strategy", "04 Creative Direction"],
  },
  {
    key: "humanTruth",
    label: "Human truth",
    kind: "Creative interpretation",
    moduleId: "creative-strategy",
    rationale: "This is the emotional premise the campaign explores. It is not a research finding about Maybach owners.",
    evidence: "The premise is expressed by the approved campaign proposition and is ready for qualitative validation with the intended audience.",
    downstream: ["02 Audience", "03 Creative Strategy", "04 Creative Direction"],
  },
  {
    key: "audienceTension",
    label: "Audience tension",
    kind: "Unvalidated hypothesis",
    moduleId: "audience",
    rationale: "A useful tension gives the story a human reason to exist. The hypothesis needs interviews or approved research before it is treated as audience truth.",
    evidence: "No segment sizes, regional preferences, survey results, or consumer statistics are connected to this prototype.",
    downstream: ["02 Audience", "03 Creative Strategy"],
  },
  {
    key: "culturalOpportunity",
    label: "Cultural opportunity",
    kind: "Strategic interpretation",
    moduleId: "audience",
    rationale: "The opportunity reframes the campaign around a feeling at arrival. It does not assert a cultural behaviour or market trend.",
    evidence: "Treat as a discussion prompt until local context, language, occasion, and regional nuance have been reviewed by people with relevant expertise.",
    downstream: ["02 Audience", "03 Creative Strategy", "04 Creative Direction"],
  },
  {
    key: "proposition",
    label: "Proposition",
    kind: "Campaign line",
    moduleId: "creative-strategy",
    rationale: "Keep this line as the campaign's north star while testing whether the work earns it in the story and the product experience.",
    evidence: "Core campaign proposition: “True luxury isn't about making an entrance. It's about how you feel when you arrive.”",
    downstream: ["03 Creative Strategy", "04 Creative Direction", "05 Campaign Engineering", "06 Evaluation"],
  },
  {
    key: "campaignIdea",
    label: "Campaign idea",
    kind: "Creative route",
    moduleId: "creative-direction",
    rationale: "A six-chapter image-led story moves from the outside world through design and cabin experience to a composed arrival.",
    evidence: "The current sequence uses genuine still photographs. The supplied short-form clips are portrait, visibly overlaid, and not independently cleared.",
    downstream: ["04 Creative Direction", "05 Campaign Engineering", "06 Evaluation"],
  },
  {
    key: "experience",
    label: "Experience",
    kind: "Experience design",
    moduleId: "experience-performance",
    rationale: "A scroll-led story, interactive detail notes, and an optional studio hand-off form the current local prototype experience.",
    evidence: "The desktop uses a custom Three.js image-plane shader. It is not a 3D vehicle model, and no campaign analytics are collected.",
    downstream: ["05 Campaign Engineering", "07 Experience & Performance"],
  },
];

export const defaultStrategyText: Record<StrategyKey, string> = {
  brandTruth: "Maybach expression gives the electric EQS SUV a distinct visual and cabin language.",
  humanTruth: "The journey can hold a moment that feels like your own.",
  audienceTension: "The pace outside can leave little room to reset. (Hypothesis — validate)",
  culturalOpportunity: "Let arrival describe a feeling, not a display of status. (Interpretation — review locally)",
  proposition: "True luxury isn't about making an entrance. It's about how you feel when you arrive.",
  campaignIdea: "Outside movement → design and detail → passenger experience → composed arrival.",
  experience: "Scroll through six photographic chapters, explore verified visual details, and review the work in BRANDPILOT.",
};

export const moduleChecklists: Record<ModuleId, string[]> = {
  "brand-dna": [
    "Source and publication date recorded",
    "Product observation separated from interpretation",
    "Current-market claim review assigned",
  ],
  audience: [
    "Hypotheses labelled as unvalidated",
    "Research question and owner recorded",
    "Local language and regional review planned",
  ],
  "creative-strategy": [
    "Brand truth connected to source material",
    "Human truth separated from research claims",
    "Proposition saved and compared",
  ],
  "creative-direction": [
    "Creative territory selected for review",
    "Image rights and talent use checked",
    "Vehicle identity and continuity reviewed",
  ],
  "campaign-engine": [
    "Scene sequence and asset needs recorded",
    "Clean landscape footage source identified",
    "Production and approval owners assigned",
  ],
  evaluation: [
    "Five creative questions discussed",
    "Product accuracy considered separately",
    "Score rationale and reviewer recorded",
  ],
  "experience-performance": [
    "KPI definitions selected",
    "Event source and collection method documented",
    "Consent, baseline, and owner reviewed",
  ],
};

export const evidenceLibrary = [
  {
    id: "front-design",
    title: "Front design language",
    category: "Source-derived observation",
    claim: "The archived manufacturer release describes an upright Mercedes star and a black-panel front with vertical chrome-plated trim.",
    sourceLabel: "Mercedes-Benz Media · 09 Oct 2023 · archived product release",
    source: officialModelSource,
    sourceDate: "2023-10-09",
    scope: "Archived global product release; current India-market fit not checked",
    related: "Brand design language · exterior identity",
    verificationStatus: "Source verified · historical",
    lastReviewed: "Not reviewed for this prototype",
    status: "Source available · current-market review needed",
  },
  {
    id: "rear-lounge",
    title: "Rear lounge description",
    category: "Source-derived observation",
    claim: "The release frames the rear cabin as a lounge with a cocooning feel and describes comfort and material details.",
    sourceLabel: "Mercedes-Benz Media · 09 Oct 2023 · archived product release",
    source: officialModelSource,
    sourceDate: "2023-10-09",
    scope: "Archived global product release; equipment may vary by market",
    related: "Passenger experience · rear cabin description",
    verificationStatus: "Source verified · historical",
    lastReviewed: "Not reviewed for this prototype",
    status: "Source available · equipment varies by market",
  },
  {
    id: "campaign-proposition",
    title: "Campaign proposition",
    category: "Strategic interpretation",
    claim: "True luxury isn't about making an entrance. It's about how you feel when you arrive.",
    sourceLabel: "The Quiet Arrival · campaign concept",
    sourceDate: "Concept draft",
    scope: "Campaign concept · India intent · not market research",
    related: "Creative strategy · campaign proposition",
    verificationStatus: "Human review required",
    lastReviewed: "Not reviewed",
    status: "Working copy · human review required",
  },
  {
    id: "audience-hypothesis",
    title: "A quieter moment between destinations",
    category: "Illustrative hypothesis",
    claim: "Some intended passengers may value a calm transition between commitments. This is not validated audience research.",
    sourceLabel: "The Quiet Arrival · hypothesis for research",
    sourceDate: "Concept draft",
    scope: "India-market question · no regional evidence attached",
    related: "Audience motivation · passenger experience",
    verificationStatus: "Unverified hypothesis",
    lastReviewed: "Not reviewed",
    status: "Unvalidated · do not present as a finding",
  },
];

export const audienceHypotheses = [
  {
    name: "The in-between moment",
    motivation: "Find a little space between commitments.",
    barrier: "A journey may feel like more time to fill.",
    why: "Could give the story a passenger-led emotional centre if research supports it.",
    question: "When, if ever, does travel time feel restorative rather than simply transitional?",
  },
  {
    name: "The thoughtful host",
    motivation: "Make the people travelling with you feel considered.",
    barrier: "Needs and expectations can vary by person and context.",
    why: "Could inform a passenger-first story without assuming one family or chauffeur norm.",
    question: "Which parts of a premium journey matter to the person in the rear seat?",
  },
  {
    name: "The design appreciator",
    motivation: "Notice care in form, material, and atmosphere.",
    barrier: "A feature list may miss why the details matter.",
    why: "Could make craftsmanship legible through details instead of a feature montage.",
    question: "Which design details do people notice, and what meaning do they assign to them?",
  },
];

export const creativeTerritories = [
  {
    id: "quiet-space",
    name: "Quiet space",
    thought: "A moment that belongs to you.",
    mood: "Open composition · soft contrast · measured movement",
    image: "/assets/images/06-Wide-desert-drive.jpg",
    risk: "Can become generic serenity without a specific human moment.",
  },
  {
    id: "craft-in-passing",
    name: "Craft in passing",
    thought: "Details noticed without being announced.",
    mood: "Close observation · tactile materials · slower cuts",
    image: "/assets/images/10-Cabin-ambient-light.jpg",
    risk: "Must not turn into a feature showcase or imply unverified equipment.",
  },
  {
    id: "arrival-inward",
    name: "Arrival, inward",
    thought: "Transformation before the destination.",
    mood: "Human presence · dusk light · room to breathe",
    image: "/assets/images/14-Passenger-door-arrival.jpg",
    risk: "The supplied stills are separate setups, not one continuous trip.",
  },
];

export const campaignScenePlan = [
  { number: "01", title: "The arrival", direction: "Open on the vehicle in a wide landscape; allow the headline to breathe.", image: "/assets/images/01-Hero-desert-reveal.jpg", status: "Preview image · 1024px" },
  { number: "02", title: "The journey", direction: "Use a genuine driving still to establish outside movement.", image: "/assets/images/04-Desert-driving-front-three-quarter.jpg", status: "No cleared landscape video" },
  { number: "03", title: "The details", direction: "Move into visible front design details, with observations tied to source material.", image: "/assets/images/07-Grille-detail.jpg", status: "Source reference required" },
  { number: "04", title: "The experience", direction: "Let the passenger and rear-cabin composition carry the emotional shift.", image: "/assets/images/12-Rear-passenger-seating.jpg", status: "Talent-use review required" },
  { number: "05", title: "The reveal", direction: "A separate dusk setup carries the transition toward arrival.", image: "/assets/images/14-Passenger-door-arrival.jpg", status: "Different shoot setup" },
  { number: "06", title: "The signature", direction: "Resolve on the full vehicle and the campaign proposition.", image: "/assets/images/15-Front-hero-at-dusk.jpg", status: "Preview image · 1024px" },
];

export const evaluationDimensions = [
  {
    key: "brand" as const,
    label: "Brand alignment",
    definition: "How well the work reflects approved brand positioning, voice, pillars, communication principles, and guardrails.",
    question: "Does the campaign reflect approved positioning, voice, pillars, and guardrails?",
    rationale: "The visual language is restrained and the model reference is cited. Current brand guidelines are not connected.",
    evidence: "Official 2023 product release and the local asset manifest.",
    weakness: "The available source is archived and no current brand guideline or reviewer sign-off is connected.",
    riskLevel: "Moderate",
    risk: "Source is archived; the current market and official brand system need review.",
    recommendation: "Connect approved market-specific brand guidance and record the reviewer.",
  },
  {
    key: "audience" as const,
    label: "Audience relevance",
    definition: "How well the story responds to researched audience motivations, barriers, occasions, and local context.",
    question: "Is the story grounded in the intended audience's motivations and context?",
    rationale: "The campaign has a clear passenger premise, but the audience material remains hypothetical.",
    evidence: "Three explicitly labelled research hypotheses; no survey or segment data.",
    weakness: "No interviews, validated segments, regional review, or channel evidence is available.",
    riskLevel: "High",
    risk: "No audience interviews, validated segments, or local research are connected.",
    recommendation: "Validate the emotional premise with qualitative research before making market claims.",
  },
  {
    key: "originality" as const,
    label: "Creative originality",
    definition: "How distinctive the strategy, emotional territory, and narrative approach are within the relevant category.",
    question: "Is the idea distinctive and meaningfully different from category conventions?",
    rationale: "The inward arrival point of view gives the concept a coherent emotional direction.",
    evidence: "A six-chapter narrative and a single campaign proposition.",
    weakness: "There is no current competitive review or audience recall test to establish category distinctiveness.",
    riskLevel: "Moderate",
    risk: "No competitive review is included to establish distinctiveness.",
    recommendation: "Compare the platform against current category work and test recall.",
  },
  {
    key: "accuracy" as const,
    label: "Product accuracy",
    definition: "Whether product naming, visible vehicle details, claims, equipment, and market context are supported by current approved sources.",
    question: "Are visible details and product claims checked against current, approved sources?",
    rationale: "The image set is genuine, and factual language is restrained. The manufacturer source is archived.",
    evidence: "Photopass manifest and archived Mercedes-Benz Media release.",
    weakness: "Exact vehicle identity, image rights, talent windows, current market equipment, and claims lack approval in this workspace.",
    riskLevel: "High",
    risk: "Image rights, talent windows, exact market equipment, and current claims are not approved here.",
    recommendation: "Obtain current product review and written rights/talent confirmation before publication.",
  },
  {
    key: "execution" as const,
    label: "Execution quality",
    definition: "Whether the work can be produced, rendered, accessed, and adapted at the intended creative and technical standard.",
    question: "Can the work be produced and adapted at the intended creative and technical standard?",
    rationale: "The local prototype has a reversible GSAP story and a desktop image-based shader with a DOM fallback.",
    evidence: "Production build and browser chapter-state captures.",
    weakness: "Still previews are 1024px and there is no cleared continuous footage or authenticated vehicle mesh.",
    riskLevel: "High",
    risk: "The 1024px still previews are not campaign masters; there is no cleared continuous footage or vehicle model.",
    recommendation: "Secure high-resolution, cleared assets and review the render at the target delivery sizes.",
  },
  {
    key: "measurement" as const,
    label: "Measurement readiness",
    definition: "Whether objectives, KPIs, event sources, consent, reporting cadence, ownership, and baselines are specified.",
    question: "Are objectives, KPIs, sources, consent, baselines, and owners defined?",
    rationale: "The prototype can document KPI definitions and methods, but it has no analytics or event collection.",
    evidence: "A local measurement plan with named events, sources, and methods.",
    weakness: "No event implementation, privacy decision, accountable owner, baseline, or live result is connected.",
    riskLevel: "High",
    risk: "No consent model, instrumentation, baseline, or production data is configured.",
    recommendation: "Approve an event taxonomy and privacy review before implementation in a live product.",
  },
];

export const riskItems = [
  {
    id: "product-review",
    title: "Current product and market review needed",
    moduleId: "brand-dna" as ModuleId,
    severity: "Product accuracy",
    detail: "The available manufacturer reference is an archived 2023 release. Treat its design descriptions as source material and recheck current availability and market-specific equipment before publication.",
    action: "Open the brand evidence library and record an accountable reviewer.",
  },
  {
    id: "audience-research",
    title: "Audience hypotheses need validation",
    moduleId: "audience" as ModuleId,
    severity: "Audience evidence",
    detail: "Audience cards are qualitative hypotheses. No Indian consumer data, segment size, or regional preference is claimed by this prototype.",
    action: "Choose a research question and record its owner before the strategy is approved.",
  },
  {
    id: "asset-clearance",
    title: "Image and talent permissions need confirmation",
    moduleId: "creative-direction" as ModuleId,
    severity: "Rights and quality",
    detail: "The included Photopass images are 1024px preview renditions. The collection notes a time-limited talent-use window for identifiable people.",
    action: "Confirm usage terms and obtain authorized high-resolution masters.",
  },
  {
    id: "video-source",
    title: "No clean, cleared landscape video is available",
    moduleId: "campaign-engine" as ModuleId,
    severity: "Production dependency",
    detail: "The supplied 13 MP4 clips are portrait, show embedded handles or text in sampled frames, and are not independently cleared. They remain untouched and excluded.",
    action: "Add a clean authorized landscape master only after rights and source review.",
  },
  {
    id: "measurement-plan",
    title: "Measurement is planned, not instrumented",
    moduleId: "experience-performance" as ModuleId,
    severity: "Measurement gap",
    detail: "The app has no analytics collection, consent configuration, baseline, or campaign performance data.",
    action: "Approve the event definitions, owner, consent approach, and baseline before implementation.",
  },
];

export const kpiDefinitions = [
  {
    name: "Chapter reach",
    definition: "Share of consenting sessions that reach a named story chapter.",
    objective: "Understand where consenting visitors reach in the campaign story.",
    event: "campaign_chapter_view",
    method: "One first-party event on chapter change, de-duplicated per session and chapter.",
    source: "Browser event stream after consent; none is connected in this prototype.",
    stage: "Explore",
    frequency: "Weekly during a live campaign",
    status: "Not yet measured",
  },
  {
    name: "Detail engagement",
    definition: "Share of sessions that open a vehicle-detail note or gallery item.",
    objective: "Learn which approved details visitors choose to inspect.",
    event: "campaign_detail_open",
    method: "Record the detail identifier and session only after the user opens it.",
    source: "First-party interaction events after privacy review.",
    stage: "Explore",
    frequency: "Weekly during a live campaign",
    status: "Not yet measured",
  },
  {
    name: "Story completion",
    definition: "Share of sessions that reach the final signature chapter.",
    objective: "Understand whether consenting visitors reach the campaign close.",
    event: "campaign_story_complete",
    method: "Emit once when the final chapter becomes active; exclude automated previews.",
    source: "First-party session events with a documented consent basis.",
    stage: "Consider",
    frequency: "Weekly during a live campaign",
    status: "Not yet measured",
  },
  {
    name: "Studio hand-off",
    definition: "Share of story completions that choose the studio call to action.",
    objective: "Measure an intentional hand-off from the story to the workspace concept.",
    event: "campaign_studio_click",
    method: "Measure the internal hand-off click, not an assumed business outcome.",
    source: "First-party CTA event; no downstream conversion is available here.",
    stage: "Appointment",
    frequency: "Monthly after privacy and tracking review",
    status: "Not yet measured",
  },
];

export const businessOutcomes = [
  {
    id: "brand-consistency",
    name: "Brand consistency",
    designedToImprove: "Keep positioning, voice, pillars, communication principles, visual expression, product representation, and guardrails connected.",
    modules: ["Brand DNA Intelligence", "Creative Strategy Intelligence", "Creative Direction Studio", "Brand & Creative Evaluation"],
    measurement: "Human review of each approved guideline and claim against current brand materials; record exceptions and reviewer.",
    evidence: "Two historical source-derived observations, four explicit review lenses, and a six-dimension scorecard.",
    verify: "Connect current India-market guidance, source owners, product review, and approved campaign assets.",
    state: "Illustrative" as const,
    readiness: "Framework demonstrable · brand-owner validation required",
  },
  {
    id: "local-relevance",
    name: "Local relevance",
    designedToImprove: "Surface audience motivations, emotional needs, barriers, occasions, regional context, channels, and cultural appropriateness for review.",
    modules: ["Audience & Cultural Intelligence", "Creative Strategy Intelligence", "Brand & Creative Evaluation"],
    measurement: "Qualitative research plan with market, region, occasion, question, respondent criteria, and reviewer recorded before synthesis.",
    evidence: "Three labelled research hypotheses and local review questions; no consumer findings or statistics.",
    verify: "Run approved qualitative research and regional review; replace hypotheses only with sourced findings.",
    state: "Illustrative" as const,
    readiness: "Question set demonstrable · audience evidence absent",
  },
  {
    id: "creative-differentiation",
    name: "Creative differentiation",
    designedToImprove: "Compare distinctiveness, strategic originality, emotional territory, brand relevance, category convention, and narrative approach.",
    modules: ["Creative Strategy Intelligence", "Creative Direction Studio", "Brand & Creative Evaluation"],
    measurement: "Documented category review plus concept-level criteria; audience recall testing if a claim of distinctiveness is needed.",
    evidence: "Three contrasting creative territories with a thought, mood, and risk each.",
    verify: "Add a dated category set and independent comparison; validate recall before asserting a market advantage.",
    state: "Illustrative" as const,
    readiness: "Comparative prompts demonstrable · category proof absent",
  },
  {
    id: "workflow-support",
    name: "Marketing workflow support",
    designedToImprove: "Keep the seven stages, deliverables, revisions, approvals, dependencies, and hand-offs visible in one local workflow.",
    modules: ["All seven modules"],
    measurement: "Count saved checkpoints, status changes, revisions, pending dependencies, and recorded cycle timestamps per campaign.",
    evidence: "Browser-local stage state, revision history, decision trail, risk status, and cross-module review flags are implemented.",
    verify: "Evaluate with real teams and compare observed cycle times; no time-saving or productivity claim is made here.",
    state: "Verified" as const,
    readiness: "Local workflow actions verified · business impact not measured",
  },
  {
    id: "measurability",
    name: "Measurability",
    designedToImprove: "Define campaign objectives, events, methods, data sources, stages, reporting frequency, consent, and ownership before launch.",
    modules: ["Experience & Performance Intelligence", "Campaign Engineering Engine"],
    measurement: "Completeness review of KPI definitions and tracking specification; report actual outcomes only after instrumentation and consent review.",
    evidence: "Four KPI specifications with objectives, event names, methods, sources, journey stages, cadence, and status.",
    verify: "Approve privacy basis, owners, baseline, event QA, and a live data connection.",
    state: "Not yet measured" as const,
    readiness: "Planning demonstrable · collection and results absent",
  },
];

