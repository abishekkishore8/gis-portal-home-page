// Content of "Digital Microplanning Framework — Indicator Ranking, Scoring Direction &
// Operational Assessment Guidelines" (Biodiversity Card/Score card/Digital_Microplanning_Indicator_Scoring_Guidelines.docx).
// Shown from the map's Score Legend.

export type ScoringDirection =
  | "Positive"
  | "Reverse / Pressure"
  | "Contextual / Neutral"
  | "Contextual / Pressure assessment";

export const GUIDELINES_TITLE = "Digital Microplanning Framework";
export const GUIDELINES_SUBTITLE =
  "Indicator Ranking, Scoring Direction & Operational Assessment Guidelines";

export const RANKING_SCALE = [
  { score: 1, category: "Very Poor", interpretation: "Absent, extremely inadequate, very high pressure or severe deficiency" },
  { score: 2, category: "Poor", interpretation: "Limited, inadequate, weak implementation or high pressure" },
  { score: 3, category: "Moderate", interpretation: "Partial progress, mixed condition or moderate pressure" },
  { score: 4, category: "Good", interpretation: "Adequate, established, effective or low pressure" },
  { score: 5, category: "Very Good", interpretation: "Strong, well-established, effective or very low pressure" },
] as const;

export const RANKING_SCALE_NOTE =
  "For positive indicators, score higher when the condition, awareness, practice, access or functionality is better. For reverse indicators, score higher when pressure is lower.";

export const SCORING_DIRECTIONS = [
  {
    direction: "Positive",
    meaning: "Higher awareness, access, participation, functionality or sustainable practice is desirable.",
    approach: "1 = Very Poor condition; 5 = Very Good condition",
  },
  {
    direction: "Reverse / Pressure",
    meaning: "Higher extraction, harmful practice, degradation or unsustainable pressure is undesirable.",
    approach: "Assess raw pressure (1 = very low to 5 = very high), then reverse: Final score = 6 − Raw pressure score",
  },
  {
    direction: "Contextual / Neutral",
    meaning:
      "Dependence or presence alone is not inherently good or bad; assess sustainability, ecological impact, management or livelihood context.",
    approach: "Use indicator-specific evidence and criteria; do not penalize livelihood dependence alone",
  },
] as const;

export const REVERSE_SCORING_EXAMPLE =
  "Raw pressure score 5 (very high pressure) becomes final microplan score 1 (Very Poor). Raw pressure score 1 (very low pressure) becomes final score 5 (Very Good).";

export type GuidelineTheme = {
  name: string;
  /** Category name used for the same theme elsewhere in the portal. */
  portalCategory: string;
  indicators: { name: string; direction: ScoringDirection; note?: string }[];
  rubricFocus: string;
  rubric: [string, string, string, string, string];
};

export const GUIDELINE_THEMES: GuidelineTheme[] = [
  {
    name: "Awareness and Capacity Building",
    portalCategory: "Community Awareness",
    indicators: [
      { name: "Awareness of key biodiversity species and ecological importance", direction: "Positive" },
      { name: "Awareness of ecosystem services provided by the river", direction: "Positive" },
      { name: "Awareness of threats to river ecosystems and biodiversity", direction: "Positive" },
      { name: "Awareness of impacts of pesticides and fertilizers on biodiversity", direction: "Positive" },
      { name: "Awareness of sanitation and waste management practices", direction: "Positive" },
      { name: "Awareness and adoption of clean energy alternatives", direction: "Positive" },
      { name: "Awareness of government programmes", direction: "Positive" },
    ],
    rubricFocus:
      "Assess household/respondent understanding, awareness activities, practical knowledge and evidence of adoption.",
    rubric: [
      "Awareness absent/negligible",
      "Awareness among a limited group",
      "Partial/basic awareness; important gaps remain",
      "Most respondents show good understanding",
      "Widespread, sound understanding with practical application",
    ],
  },
  {
    name: "Community-Based Institutions",
    portalCategory: "Community Based Institution",
    indicators: [
      { name: "Presence and functionality of community institutions (SHGs, Panchayat, local groups)", direction: "Positive" },
      { name: "Community participation in village planning processes", direction: "Positive" },
      { name: "Presence and functionality of Biodiversity Management Committee (BMC)", direction: "Positive" },
      { name: "Institutional linkages with government departments and schemes", direction: "Positive" },
      { name: "Capacity of local institutions to support biodiversity conservation and village development", direction: "Positive" },
    ],
    rubricFocus:
      "Review records, regularity of meetings, inclusiveness, participation, action planning, implementation and institutional linkages.",
    rubric: [
      "Absent or non-functional",
      "Exists but very limited activity/participation",
      "Partially functional; occasional activity",
      "Regular functioning and active participation",
      "Effective, inclusive, transparent and action-oriented",
    ],
  },
  {
    name: "Sanitation and Waste Management",
    portalCategory: "Hygiene and Sanitation",
    indicators: [
      { name: "Overall cleanliness of village and public spaces", direction: "Positive" },
      { name: "Toilet coverage and ODF status", direction: "Positive" },
      { name: "Community sanitation facilities", direction: "Positive" },
      { name: "Waste collection infrastructure", direction: "Positive" },
      { name: "Waste management facilities", direction: "Positive" },
      { name: "Waste segregation at source", direction: "Positive" },
      { name: "Wastewater and drainage management", direction: "Positive" },
      { name: "Community participation in sanitation initiatives", direction: "Positive" },
    ],
    rubricFocus:
      "Observe facilities, coverage, functionality, collection, segregation, disposal/treatment, drainage and community participation.",
    rubric: [
      "Facilities/services absent; unmanaged waste or sanitation",
      "Limited services; irregular management",
      "Partial facilities/services and inconsistent practices",
      "Adequate and regularly managed services",
      "Comprehensive, functional management with effective participation",
    ],
  },
  {
    name: "Livelihood and Skill Development",
    portalCategory: "Livelihood and Skill Development",
    indicators: [
      { name: "Coverage under livelihood schemes", direction: "Positive" },
      { name: "Alternative livelihood opportunities", direction: "Positive" },
      { name: "Skill development opportunities", direction: "Positive" },
      { name: "Community participation in livelihood development", direction: "Positive" },
      { name: "Awareness of livelihood promotion programmes", direction: "Positive" },
      { name: "Sustainable livelihood practices", direction: "Positive" },
      { name: "Income diversification", direction: "Positive" },
    ],
    rubricFocus:
      "Consider programme access, training, skills, implementation, sustainable livelihood practices and diversification.",
    rubric: [
      "Opportunities/programmes largely absent",
      "Limited access and opportunities",
      "Some opportunities but limited reach or sustainability",
      "Good access, skills and sustainable practices",
      "Broad participation, effective linkages and diversified sustainable livelihoods",
    ],
  },
  {
    name: "Alternative Energy",
    portalCategory: "Renewable Energy",
    indicators: [
      { name: "Access to clean cooking fuels", direction: "Positive" },
      { name: "Dependence on biomass fuels", direction: "Reverse / Pressure" },
      { name: "Adoption of renewable energy technologies", direction: "Positive" },
      { name: "Availability of alternative energy infrastructure", direction: "Positive" },
      { name: "Access to clean energy schemes", direction: "Positive" },
      { name: "Awareness of clean energy benefits", direction: "Positive" },
    ],
    rubricFocus:
      "Assess household energy sources, clean-fuel access, renewable-energy adoption and functionality. For biomass dependence, reverse score.",
    rubric: [
      "Very limited clean energy; very high traditional biomass dependence",
      "Limited clean-energy access; high dependence",
      "Mixed adoption and moderate dependence",
      "Good access/adoption; relatively low dependence",
      "Widespread clean energy; minimal traditional biomass dependence",
    ],
  },
  {
    name: "Agriculture",
    portalCategory: "Agriculture",
    indicators: [
      { name: "Household dependence on agriculture as a primary source of livelihood", direction: "Contextual / Neutral" },
      { name: "Dependence on river water for agricultural irrigation", direction: "Contextual / Pressure assessment" },
      { name: "Extent of riverbed/riverbank farming and cultivation within riverine habitats", direction: "Reverse / Pressure" },
      { name: "Use of chemical fertilizers in agricultural production", direction: "Reverse / Pressure" },
      { name: "Use of chemical pesticides and agrochemicals in agricultural production", direction: "Reverse / Pressure" },
      { name: "Adoption of organic, natural, or low-chemical farming practices", direction: "Positive" },
      { name: "Contribution of agriculture activities to household income diversification", direction: "Positive" },
    ],
    rubricFocus:
      "Assess sustainable practices, chemical use, riverine cultivation, irrigation pressure and habitat impacts. Dependence on agriculture itself is not automatically negative.",
    rubric: [
      "Intensive harmful practices and very high ecological pressure",
      "High pressure and limited sustainable practices",
      "Mixed practices and moderate pressure",
      "Good practices, reduced pressure",
      "Sustainable practices broadly adopted and low ecological pressure",
    ],
  },
  {
    name: "Livestock Management",
    portalCategory: "Animal Husbandry",
    indicators: [
      { name: "Household dependence on livestock-based livelihoods", direction: "Contextual / Neutral" },
      { name: "Dependence on river and wetland resources for livestock water requirements", direction: "Contextual / Pressure assessment" },
      { name: "Pressure on riverine vegetation and habitats due to fodder collection", direction: "Reverse / Pressure" },
      { name: "Impact of livestock activities on riverine ecosystems", direction: "Reverse / Pressure" },
      { name: "Contribution of livestock-related activities to household income diversification", direction: "Positive" },
    ],
    rubricFocus:
      "Assess grazing/fodder pressure, water use, management practices and impacts on riverine habitats. Livestock dependence alone is not a negative score.",
    rubric: [
      "Severe unmanaged ecological pressure",
      "High pressure with limited management",
      "Moderate pressure and partial management",
      "Low pressure and good management",
      "Minimal pressure and effective sustainable management",
    ],
  },
  {
    name: "Fisheries Management",
    portalCategory: "Fishery",
    indicators: [
      { name: "Household dependence on fishing for livelihood", direction: "Contextual / Neutral" },
      { name: "Use of unsustainable fishing practices", direction: "Reverse / Pressure" },
      { name: "Awareness of sustainable fishing practices", direction: "Positive" },
      { name: "Awareness and practice of fishing regulations and closed seasons", direction: "Positive" },
    ],
    rubricFocus:
      "Assess fishing methods, awareness, regulatory compliance and impacts. Fishing livelihood dependence alone is not negative.",
    rubric: [
      "Widespread unsustainable practice; poor awareness/compliance",
      "Frequent unsustainable practices and limited compliance",
      "Mixed practices and partial compliance",
      "Mostly sustainable practices and good compliance",
      "Sustainable practices and effective compliance widely established",
    ],
  },
  {
    name: "Biodiversity and Habitat Management",
    portalCategory: "Biodiversity Conservation Plan",
    indicators: [
      {
        name: "Presence and occurrence of priority aquatic and terrestrial biodiversity species",
        direction: "Positive",
        note:
          "Species occurrence should not be judged only by the number of species recorded. Consider priority species, conservation significance, habitat condition, survey effort and quality of evidence. Lack of a recorded observation is not automatically evidence of absence.",
      },
      { name: "Dependence on river for livelihood", direction: "Contextual / Neutral" },
      { name: "Dependence on river for drinking water and irrigation (Level of extraction)", direction: "Contextual / Pressure assessment" },
      { name: "Dependence on riverine natural resources and associated pressure on biodiversity", direction: "Reverse / Pressure" },
      { name: "Dependence on river for Sand and other construction material", direction: "Reverse / Pressure" },
      { name: "Incidence of illegal hunting, poaching, wildlife capture, or exploitation", direction: "Reverse / Pressure" },
      { name: "Habitat degradation due to human activities", direction: "Reverse / Pressure" },
      { name: "Occurrence of unsustainable fishing practices affecting aquatic biodiversity", direction: "Reverse / Pressure" },
      { name: "Protection status of critical habitats, breeding areas, nesting sites, and riverine vegetation", direction: "Positive" },
      {
        name: "Presence and functionality of biodiversity governance mechanisms (Activities by BMC, Forest department, Ganga Prahari, etc.)",
        direction: "Positive",
      },
    ],
    rubricFocus:
      "Assess priority biodiversity evidence, habitat integrity, exploitation, protection, governance and survey quality.",
    rubric: [
      "Severe degradation and very high exploitation; weak protection",
      "Significant pressure and limited conservation",
      "Moderate pressure and partial conservation",
      "Relatively healthy habitat and active conservation",
      "High habitat integrity, low pressure and effective conservation",
    ],
  },
];

export const PERCENTAGE_RUBRIC = {
  intro:
    "For indicators measured by household responses or adoption coverage, percentage thresholds may be used as an operational starting point. They are proposed cut-offs, not validated standards in the workbook.",
  rows: [
    { range: "0–20%", score: 1, category: "Very Poor" },
    { range: ">20–40%", score: 2, category: "Poor" },
    { range: ">40–60%", score: 3, category: "Moderate" },
    { range: ">60–80%", score: 4, category: "Good" },
    { range: ">80–100%", score: 5, category: "Very Good" },
  ],
  usage:
    "This approach may be suitable for awareness, participation, scheme coverage, adoption and compliance indicators where the denominator and definition are clearly specified. It should not be applied automatically to habitat quality, institutional functionality, species occurrence or complex pressure indicators.",
};

export const INDICATOR_CAUTIONS = [
  "Awareness of pesticide/fertilizer impacts is a positive awareness indicator and should not be reverse scored. The Excel interpretation block appears to mix positive awareness with reverse-threat labels; this should be corrected.",
  "Dependence on agriculture, livestock or fishing as a livelihood should not, by itself, receive a low score. Evaluate ecological pressure, sustainability, management, diversification or impacts as relevant.",
  "Dependence on river water for irrigation, drinking or livestock needs should be interpreted using context, extraction pressure, availability, seasonality and management rather than dependence alone.",
  "Species occurrence must account for conservation significance, habitat condition, survey effort and detectability; a missing observation does not necessarily prove absence.",
  "Every indicator should have a defined evidence source (household survey, direct observation, institutional records, transect/field survey, stakeholder discussion or other documented evidence).",
  "Use a Not Applicable (NA) option where an indicator genuinely cannot be assessed or does not apply. Do not treat NA as zero or as a score of 1 unless a documented framework explicitly requires it.",
];

export const EXCEL_STRUCTURE = [
  { column: "Theme", content: "Theme name/number" },
  { column: "Indicator ID", content: "Unique indicator number within theme" },
  { column: "Indicator", content: "Indicator wording retained from framework" },
  { column: "Scoring direction", content: "Positive, Reverse/Pressure, Contextual or NA-eligible" },
  { column: "Evidence source", content: "Survey, observation, record, interview, field assessment etc." },
  { column: "Operational definition", content: "What exactly is being assessed" },
  { column: "Score 1 criterion", content: "Specific condition for Very Poor" },
  { column: "Score 2 criterion", content: "Specific condition for Poor" },
  { column: "Score 3 criterion", content: "Specific condition for Moderate" },
  { column: "Score 4 criterion", content: "Specific condition for Good" },
  { column: "Score 5 criterion", content: "Specific condition for Very Good" },
  { column: "Raw score", content: "Recorded assessment" },
  { column: "Final score", content: "Adjusted score after reverse scoring, where applicable" },
  { column: "Remarks/evidence", content: "Brief justification and supporting evidence" },
];

export const SCORING_WORKFLOW = [
  "Confirm the indicator definition and the evidence to be used.",
  "Identify whether the indicator is Positive, Reverse/Pressure or Contextual.",
  "Assess the village condition using evidence rather than impression alone.",
  "Assign a raw score from 1 to 5 using the operational criteria.",
  "For reverse indicators, calculate Final Score = 6 − Raw Score.",
  "Record evidence, remarks and any limitations.",
  "Calculate theme averages using valid scored indicators only; handle NA consistently.",
  "Use theme scores to identify priority interventions, not as a substitute for field validation.",
];

export const GUIDELINES_SUMMARY =
  "Retain the existing nine themes and indicator wording. Standardize the score labels as 1 = Very Poor, 2 = Poor, 3 = Moderate, 4 = Good and 5 = Very Good. Explicitly label scoring direction, apply reverse scoring to environmental pressure indicators, and avoid penalizing livelihood dependence without assessing ecological sustainability or management.";

export const REVERSE_FORMULA = "Final Score = 6 − Raw Pressure Score";
