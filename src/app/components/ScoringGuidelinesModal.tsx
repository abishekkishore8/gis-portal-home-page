"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { X, BookOpen, ArrowUp, ArrowDown, Scale, AlertTriangle, Info } from "lucide-react";
import { getCategoryIcon, getCategoryLabel, getIndicatorLabel } from "../data/site-content-helpers";
import {
  GUIDELINES_TITLE,
  GUIDELINES_SUBTITLE,
  RANKING_SCALE,
  RANKING_SCALE_NOTE,
  SCORING_DIRECTIONS,
  REVERSE_SCORING_EXAMPLE,
  REVERSE_FORMULA,
  GUIDELINE_THEMES,
  PERCENTAGE_RUBRIC,
  INDICATOR_CAUTIONS,
  EXCEL_STRUCTURE,
  SCORING_WORKFLOW,
  GUIDELINES_SUMMARY,
  type ScoringDirection,
} from "../data/scoring-guidelines";

// Same bands and colours as the map legend / markers.
const MAP_BANDS = [
  { color: "#ef4444", label: "Needs Attention", range: "0 – 2.00" },
  { color: "#eab308", label: "Improvement Needed", range: "2.01 – 3.50" },
  { color: "#10b981", label: "Well Performing", range: "3.51 – 5.00" },
];

const SCORE_CHIP: Record<number, string> = {
  1: "bg-red-500",
  2: "bg-orange-500",
  3: "bg-yellow-500",
  4: "bg-lime-500",
  5: "bg-emerald-500",
};

const DIRECTION_STYLE: Record<ScoringDirection, { badge: string; icon: typeof ArrowUp }> = {
  Positive: { badge: "bg-emerald-50 text-emerald-700 border-emerald-200", icon: ArrowUp },
  "Reverse / Pressure": { badge: "bg-rose-50 text-rose-700 border-rose-200", icon: ArrowDown },
  "Contextual / Neutral": { badge: "bg-slate-100 text-slate-700 border-slate-200", icon: Scale },
  "Contextual / Pressure assessment": { badge: "bg-amber-50 text-amber-800 border-amber-200", icon: Scale },
};

const DIRECTION_ORDER: ScoringDirection[] = [
  "Positive",
  "Reverse / Pressure",
  "Contextual / Neutral",
  "Contextual / Pressure assessment",
];

const TABS = [
  { key: "scale", label: "Scale & Direction" },
  { key: "indicators", label: "Indicators (59)" },
  { key: "rubrics", label: "Theme Rubrics" },
  { key: "method", label: "Method & Workflow" },
] as const;
type TabKey = (typeof TABS)[number]["key"];

function DirectionBadge({ direction }: { direction: ScoringDirection }) {
  const { badge, icon: Icon } = DIRECTION_STYLE[direction];
  return (
    <span className={`inline-flex items-center gap-1 whitespace-nowrap px-2 py-0.5 rounded-full border text-[11px] font-medium ${badge}`}>
      <Icon className="w-3 h-3" />
      {direction}
    </span>
  );
}

function ScoreChip({ score }: { score: number }) {
  return (
    <span
      className={`inline-flex w-7 h-7 shrink-0 items-center justify-center rounded-lg text-[13px] font-bold text-white ${SCORE_CHIP[score]}`}
    >
      {score}
    </span>
  );
}

function SectionTitle({ children }: { children: ReactNode }) {
  return <h4 className="text-[15px] font-semibold text-gray-800 mb-3">{children}</h4>;
}

function ThemeHeading({ name, portalCategory }: { name: string; portalCategory: string }) {
  return (
    <div className="flex items-start gap-2.5">
      <span className="text-[20px] leading-none mt-0.5" aria-hidden="true">
        {getCategoryIcon(portalCategory)}
      </span>
      <div className="min-w-0">
        <p className="text-[14px] font-semibold text-gray-800">{name}</p>
        {getCategoryLabel(portalCategory) !== name.replace(/^\d+\. /, "") && (
          <p className="text-[11px] text-gray-500">Shown in portal as “{getCategoryLabel(portalCategory)}”</p>
        )}
      </div>
    </div>
  );
}

function ScaleTab() {
  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-blue-100 bg-blue-50/60 p-4">
        <p className="flex items-center gap-1.5 text-[13px] font-semibold text-blue-900">
          <Info className="w-4 h-4" />
          How the map colours work
        </p>
        <p className="mt-1.5 text-[12.5px] leading-relaxed text-blue-900/80">
          Each village marker is coloured by its overall score: the average of its nine theme scores, where each theme
          score is the average of its indicator scores on the 1–5 scale below.
        </p>
        <div className="mt-3 grid gap-2 sm:grid-cols-3">
          {MAP_BANDS.map((b) => (
            <div key={b.label} className="flex items-center gap-2 rounded-lg bg-white px-3 py-2 border border-blue-100">
              <span className="w-3 h-3 rounded-full shrink-0" style={{ background: b.color }} />
              <span className="text-[12px] text-gray-700">
                <span className="font-medium">{b.label}</span>
                <span className="text-gray-500"> · {b.range}</span>
              </span>
            </div>
          ))}
        </div>
      </div>

      <section>
        <SectionTitle>1. Standard Ranking Scale</SectionTitle>
        <div className="overflow-hidden rounded-xl border border-gray-200">
          {RANKING_SCALE.map((r, i) => (
            <div key={r.score} className={`flex items-center gap-3 px-3 py-2.5 ${i > 0 ? "border-t border-gray-100" : ""}`}>
              <ScoreChip score={r.score} />
              <span className="w-20 shrink-0 text-[13px] font-semibold text-gray-800">{r.category}</span>
              <span className="text-[12.5px] text-gray-600">{r.interpretation}</span>
            </div>
          ))}
        </div>
        <p className="mt-2.5 text-[12.5px] text-gray-600 leading-relaxed">{RANKING_SCALE_NOTE}</p>
      </section>

      <section>
        <SectionTitle>2. Scoring Direction and Reverse Scoring</SectionTitle>
        <div className="grid gap-3 md:grid-cols-3">
          {SCORING_DIRECTIONS.map((d) => (
            <div key={d.direction} className="rounded-xl border border-gray-200 p-3.5">
              <DirectionBadge direction={d.direction} />
              <p className="mt-2 text-[12.5px] text-gray-700 leading-relaxed">{d.meaning}</p>
              <p className="mt-2 pt-2 border-t border-gray-100 text-[12px] text-gray-500 leading-relaxed">
                <span className="font-medium text-gray-600">Scoring: </span>
                {d.approach}
              </p>
            </div>
          ))}
        </div>
        <div className="mt-3 rounded-xl bg-gray-50 border border-gray-200 p-3.5">
          <p className="text-[12px] font-semibold text-gray-700">Reverse-scoring example</p>
          <p className="mt-1 text-[12.5px] text-gray-600 leading-relaxed">{REVERSE_SCORING_EXAMPLE}</p>
          <div className="mt-3 flex flex-wrap items-center gap-2 text-[12px]">
            {[5, 4, 3, 2, 1].map((raw) => (
              <span key={raw} className="inline-flex items-center gap-1.5 rounded-lg bg-white border border-gray-200 px-2 py-1">
                <span className="text-gray-500">Raw {raw}</span>
                <span className="text-gray-400">→</span>
                <ScoreChip score={6 - raw} />
              </span>
            ))}
          </div>
          <p className="mt-3 text-[12.5px] font-semibold text-gray-800">{REVERSE_FORMULA}</p>
        </div>
      </section>
    </div>
  );
}

function IndicatorsTab() {
  const counts = DIRECTION_ORDER.map((d) => ({
    direction: d,
    count: GUIDELINE_THEMES.reduce((n, t) => n + t.indicators.filter((i) => i.direction === d).length, 0),
  }));
  return (
    <div className="space-y-4">
      <div>
        <SectionTitle>3. Indicator-wise Scoring Direction</SectionTitle>
        <div className="flex flex-wrap gap-2">
          {counts.map((c) => (
            <span key={c.direction} className="inline-flex items-center gap-1.5">
              <DirectionBadge direction={c.direction} />
              <span className="text-[12px] text-gray-500">× {c.count}</span>
            </span>
          ))}
        </div>
      </div>
      {GUIDELINE_THEMES.map((theme, ti) => (
        <div key={theme.name} className="rounded-xl border border-gray-200 overflow-hidden">
          <div className="flex items-center justify-between gap-3 bg-gray-50 px-3.5 py-2.5 border-b border-gray-200">
            <ThemeHeading name={`${ti + 1}. ${theme.name}`} portalCategory={theme.portalCategory} />
            <span className="shrink-0 text-[11px] text-gray-500">{theme.indicators.length} indicators</span>
          </div>
          <ol>
            {theme.indicators.map((ind, i) => (
              <li
                key={ind.name}
                className={`flex flex-col sm:flex-row sm:items-start gap-1.5 sm:gap-3 px-3.5 py-2 ${i > 0 ? "border-t border-gray-100" : ""}`}
              >
                <span className="flex-1 text-[12.5px] text-gray-700">
                  <span className="text-gray-400 mr-1.5">{i + 1}.</span>
                  {getIndicatorLabel(ind.name)}
                  {ind.note && <span className="text-gray-400">*</span>}
                  {ind.note && <span className="mt-1 block text-[11.5px] text-gray-500 italic">* {ind.note}</span>}
                </span>
                <span className="sm:pt-0.5">
                  <DirectionBadge direction={ind.direction} />
                </span>
              </li>
            ))}
          </ol>
        </div>
      ))}
    </div>
  );
}

function RubricsTab() {
  return (
    <div>
      <SectionTitle>4. Operational Assessment Rubrics by Theme</SectionTitle>
      <div className="grid gap-3 lg:grid-cols-2">
        {GUIDELINE_THEMES.map((theme) => (
          <div key={theme.name} className="rounded-xl border border-gray-200 p-3.5">
            <ThemeHeading name={theme.name} portalCategory={theme.portalCategory} />
            <p className="mt-2 text-[12px] text-gray-500 leading-relaxed">{theme.rubricFocus}</p>
            <div className="mt-2.5 space-y-1.5">
              {theme.rubric.map((desc, i) => (
                <div key={i} className="flex items-center gap-2.5">
                  <ScoreChip score={i + 1} />
                  <span className="text-[12.5px] text-gray-700">
                    <span className="font-medium text-gray-800">{RANKING_SCALE[i].category}: </span>
                    {desc}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function MethodTab() {
  return (
    <div className="space-y-6">
      <section>
        <SectionTitle>5. Percentage-based Rubric: Suitable Survey Indicators</SectionTitle>
        <p className="text-[12.5px] text-gray-600 leading-relaxed">{PERCENTAGE_RUBRIC.intro}</p>
        <div className="mt-3 grid grid-cols-2 sm:grid-cols-5 gap-2">
          {PERCENTAGE_RUBRIC.rows.map((r) => (
            <div key={r.range} className="rounded-xl border border-gray-200 p-2.5 text-center">
              <p className="text-[13px] font-semibold text-gray-800">{r.range}</p>
              <p className="text-[11px] text-gray-500 mb-1.5">of households/respondents</p>
              <div className="flex items-center justify-center gap-1.5">
                <ScoreChip score={r.score} />
                <span className="text-[12px] text-gray-700">{r.category}</span>
              </div>
            </div>
          ))}
        </div>
        <p className="mt-2.5 text-[12.5px] text-gray-600 leading-relaxed">{PERCENTAGE_RUBRIC.usage}</p>
      </section>

      <section>
        <SectionTitle>6. Indicator-specific Cautions and Interpretation</SectionTitle>
        <ul className="space-y-2">
          {INDICATOR_CAUTIONS.map((c) => (
            <li key={c} className="flex gap-2.5 rounded-lg bg-amber-50/70 border border-amber-100 px-3 py-2">
              <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
              <span className="text-[12.5px] text-gray-700 leading-relaxed">{c}</span>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <SectionTitle>7. Recommended Excel Structure</SectionTitle>
        <div className="overflow-hidden rounded-xl border border-gray-200">
          {EXCEL_STRUCTURE.map((row, i) => (
            <div
              key={row.column}
              className={`grid grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-3 px-3.5 py-2 text-[12.5px] ${
                i > 0 ? "border-t border-gray-100" : ""
              } ${i % 2 ? "bg-gray-50/60" : ""}`}
            >
              <span className="font-medium text-gray-800">{row.column}</span>
              <span className="text-gray-600">{row.content}</span>
            </div>
          ))}
        </div>
      </section>

      <section>
        <SectionTitle>8. Recommended Scoring Workflow</SectionTitle>
        <ol className="space-y-2">
          {SCORING_WORKFLOW.map((step, i) => (
            <li key={step} className="flex items-start gap-2.5">
              <span className="flex w-6 h-6 shrink-0 items-center justify-center rounded-full bg-blue-600 text-[12px] font-semibold text-white">
                {i + 1}
              </span>
              <span className="pt-0.5 text-[12.5px] text-gray-700">{step}</span>
            </li>
          ))}
        </ol>
      </section>

      <section>
        <SectionTitle>9. Summary of Recommended Standard</SectionTitle>
        <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-4">
          <p className="text-[12.5px] text-gray-700 leading-relaxed">{GUIDELINES_SUMMARY}</p>
          <p className="mt-2.5 text-[12.5px] font-semibold text-emerald-800">
            Recommended reverse-scoring formula: {REVERSE_FORMULA}
          </p>
        </div>
      </section>
    </div>
  );
}

export function ScoringGuidelinesModal({ onClose }: { onClose: () => void }) {
  const [tab, setTab] = useState<TabKey>("scale");
  const bodyRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    dialogRef.current?.focus();
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  useEffect(() => {
    bodyRef.current?.scrollTo({ top: 0 });
  }, [tab]);

  return (
    <div
      className="fixed inset-0 bg-black/60 z-[9999] flex items-center justify-center p-3 sm:p-4 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="scoring-guidelines-title"
        tabIndex={-1}
        className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] flex flex-col overflow-hidden outline-none"
      >
        {/* Header */}
        <div className="px-4 sm:px-5 pt-4 pb-3 border-b border-gray-200 bg-gray-50/50">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-start gap-2.5 min-w-0">
              <div className="w-9 h-9 rounded-lg bg-blue-100 flex items-center justify-center shrink-0">
                <BookOpen className="w-[18px] h-[18px] text-blue-600" />
              </div>
              <div className="min-w-0">
                <h3 id="scoring-guidelines-title" className="text-[16px] sm:text-lg font-bold text-gray-800">
                  Indicator Scoring Guidelines
                </h3>
                <p className="text-[12px] text-gray-500">
                  {GUIDELINES_TITLE} · {GUIDELINES_SUBTITLE}
                </p>
              </div>
            </div>
            <button
              onClick={onClose}
              aria-label="Close scoring guidelines"
              className="p-2 rounded-lg hover:bg-gray-200/60 text-gray-500 transition-colors shrink-0"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          <div role="tablist" className="mt-3 -mb-3 flex gap-1 overflow-x-auto">
            {TABS.map((t) => (
              <button
                key={t.key}
                role="tab"
                aria-selected={tab === t.key}
                onClick={() => setTab(t.key)}
                className={`whitespace-nowrap px-3 py-2 text-[13px] border-b-2 transition-colors ${
                  tab === t.key
                    ? "border-blue-600 text-blue-700 font-semibold"
                    : "border-transparent text-gray-500 hover:text-gray-700"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        {/* Body */}
        <div ref={bodyRef} className="flex-1 overflow-y-auto p-4 sm:p-5">
          {tab === "scale" && <ScaleTab />}
          {tab === "indicators" && <IndicatorsTab />}
          {tab === "rubrics" && <RubricsTab />}
          {tab === "method" && <MethodTab />}
        </div>

        <div className="px-5 py-2.5 border-t border-gray-100 text-[11px] text-gray-400">
          Source: Digital Microplanning Framework | Indicator Scoring Guidelines
        </div>
      </div>
    </div>
  );
}
