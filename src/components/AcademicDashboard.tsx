import React, { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Bookmark,
  Clock,
  FileCheck,
  FileText,
  GitBranch,
  GraduationCap,
  HelpCircle,
  Image as ImageIcon,
  Layers,
  ShieldAlert,
  Target,
  X,
} from 'lucide-react';
import { VTU_SUBJECTS, VTUSubject } from '../data/vtuData';
import { BCS501_TEXTBOOKS } from '../data/bcs501Textbooks';
import { AskQuestionOptions, ResourceTab } from './ResourceDrawer';
import { PrepMode, QueryMode, VTUScheme } from '../types';
import { ALL_CONCEPT_VISUALS, ConceptVisual } from '../utils/visualHelpers';

interface AcademicDashboardProps {
  currentSubject: VTUSubject;
  onSelectSubject: (subject: VTUSubject) => void;
  selectedModule: number | 'all';
  onSelectModule: (mod: number | 'all') => void;
  prepMode: PrepMode;
  queryMode: QueryMode;
  onSelectQueryMode: (mode: QueryMode) => void;
  scheme: VTUScheme;
  customNotes: string;
  sessionsCount: number;
  onSendMessage: (text: string, options?: AskQuestionOptions) => void;
  onOpenResources: (tab?: ResourceTab) => void;
  onOpenBlueprint: () => void;
}

export const AcademicDashboard: React.FC<AcademicDashboardProps> = ({
  currentSubject,
  onSelectSubject,
  selectedModule,
  onSelectModule,
  prepMode,
  queryMode,
  onSelectQueryMode,
  scheme,
  customNotes,
  sessionsCount,
  onSendMessage,
  onOpenResources,
  onOpenBlueprint,
}) => {
  const [previewVisual, setPreviewVisual] = useState<ConceptVisual | null>(null);

  const totalHours = currentSubject.modules.reduce((sum, m) => sum + m.hours, 0);
  const totalRepetitiveQs = currentSubject.modules.reduce(
    (sum, m) => sum + m.repetitiveQuestions.length,
    0
  );
  const indexedSourcesCount =
    currentSubject.code === 'BCS501'
      ? BCS501_TEXTBOOKS.length
      : currentSubject.textbooks.length;

  const currentModObj =
    typeof selectedModule === 'number'
      ? currentSubject.modules.find((m) => m.moduleNumber === selectedModule)
      : null;

  const getStarterPrompts = () => {
    if (queryMode === 'doubt') {
      if (currentSubject.code === 'BCS501') {
        return [
          {
            title: 'Why Software Deteriorates (Fig 1.2)',
            prompt:
              'Why does software deteriorate over time instead of wearing out like hardware (Pressman Ch 1, Fig 1.1 & Fig 1.2)? Include a clear flowchart comparing both.',
            meta: 'Module 1 · Pressman Ch 1',
            mod: 1,
          },
          {
            title: 'QFD Normal, Expected & Exciting Requirements',
            prompt:
              'Explain the difference between Normal, Expected, and Exciting requirements in QFD (Pressman Ch 5) with SafeHome examples and a classification flowchart.',
            meta: 'Module 2 · Pressman Ch 5',
            mod: 2,
          },
          {
            title: 'NPV Discounting in Hughes Table 2.3',
            prompt:
              'In Hughes Ch 2 (Tables 2.1–2.3), why does Project 3 have a higher NPV than Project 1 at 10% even though both have £50,000 Net Profit? Show the calculation flowchart.',
            meta: 'Module 4 · Hughes Ch 2',
            mod: 4,
          },
          {
            title: 'Putnam Eq 26.4 Schedule Compression',
            prompt:
              'In Putnam’s Software Equation (Pressman Ch 26, Eq 26.4), why does compressing schedule t cause required effort E to explode? Include a flowchart.',
            meta: 'Module 5 · Pressman Ch 26',
            mod: 5,
          },
        ];
      }
      return [
        {
          title: `Clarify Concept in ${currentSubject.code}`,
          prompt: `Clear my conceptual doubt on ${currentSubject.code} (${currentSubject.modules[0]?.title || 'Module 1'}) strictly referring to the prescribed VTU textbook, and draw a step-by-step flowchart.`,
          meta: 'Textbook Doubt · With Flowchart',
          mod: typeof selectedModule === 'number' ? selectedModule : 1,
        },
        {
          title: 'Step-by-Step Textbook Numerical',
          prompt: `Walk me through a worked numerical or derivation from the prescribed textbook for ${currentSubject.code} Module ${typeof selectedModule === 'number' ? selectedModule : 1} with a solution flowchart.`,
          meta: 'Worked Example · Step-by-Step',
          mod: typeof selectedModule === 'number' ? selectedModule : 1,
        },
        {
          title: 'Compare Key Textbook Terms',
          prompt: `Compare the core concepts in ${currentSubject.code} Module ${typeof selectedModule === 'number' ? selectedModule : 1} with exact textbook citations and a visual flowchart.`,
          meta: 'Comparison · Syllabus Anchored',
          mod: typeof selectedModule === 'number' ? selectedModule : 1,
        },
        {
          title: 'Verify Syllabus & Chapter Mapping',
          prompt: `Which prescribed textbooks and chapters cover ${currentSubject.code} Module ${typeof selectedModule === 'number' ? selectedModule : 1}?`,
          meta: 'Reference Check · Syllabus',
          mod: typeof selectedModule === 'number' ? selectedModule : 1,
        },
      ];
    }

    if (currentModObj) {
      return [
        {
          title: 'Solve Guaranteed 10M Question + Flowchart',
          prompt: `Solve this high-yield 10-mark question for ${currentSubject.code} Module ${currentModObj.moduleNumber} (${currentModObj.title}): "${currentModObj.repetitiveQuestions[0]?.question || 'Derivation'}". Include a Mermaid flowchart, complete VTU marks rubric, and examiner traps.`,
          meta: '10 Marks · With Flowchart',
          mod: currentModObj.moduleNumber,
        },
        {
          title: `Passing Roadmap (${currentModObj.title})`,
          prompt: `What are the must-memorize derivations, formulas, and loop algorithms to clear ${currentSubject.code} Module ${currentModObj.moduleNumber}? Include a study flowchart.`,
          meta: 'Passing Target · 35+ Marks',
          mod: currentModObj.moduleNumber,
        },
        {
          title: 'Extract Examiner Marking Traps',
          prompt: `What are the common mistakes and examiner traps where VTU evaluators deduct marks in ${currentSubject.code} Module ${currentModObj.moduleNumber}?`,
          meta: 'Valuation Traps · L2–L4',
          mod: currentModObj.moduleNumber,
        },
        {
          title: 'Distinction Edge Cases & Proofs',
          prompt: `Explain the advanced edge cases, tricky numerical variations, and proofs for ${currentSubject.code} Module ${currentModObj.moduleNumber}: "${currentModObj.distinctionEdgeCases}".`,
          meta: 'Distinction Target · 85+ Marks',
          mod: currentModObj.moduleNumber,
        },
      ];
    }

    return [
      {
        title: `Generate 35+ Passing Plan for ${currentSubject.code}`,
        prompt: `Create a guaranteed 35+ Marks Passing Package for ${currentSubject.code} (${currentSubject.name}) with a visual study flowchart showing which 3 modules and repetitive questions to target.`,
        meta: 'Passing Target · Flowchart Plan',
        mod: 'all' as const,
      },
      {
        title: 'VTU 100-Mark Exam Strategy Flowchart',
        prompt: `How should I navigate the question choice pairs (Q1 vs Q2, Q3 vs Q4, etc.) in ${currentSubject.code} to maximize marks in the 3-hour SEE exam? Draw a decision flowchart.`,
        meta: 'SEE Strategy · Q1–Q10',
        mod: 'all' as const,
      },
      {
        title: 'Solve Model Question 1(a) & 1(b)',
        prompt: `Solve Module 1 Question 1 for ${currentSubject.code} strictly grounded in the prescribed textbook, with an interactive flowchart and VTU scheme of valuation marks breakdown.`,
        meta: 'Official PYQ · Model Rubric',
        mod: 1,
      },
      {
        title: 'Complete 5-Module Syllabus Overview',
        prompt: `Summarize the complete 5-module syllabus of ${currentSubject.code} with textbook references and a module flow diagram.`,
        meta: 'Full Syllabus · Bloom L1–L4',
        mod: 'all' as const,
      },
    ];
  };

  return (
    <div className="max-w-5xl mx-auto py-4 sm:py-6 space-y-6">
      {/* Decorative Editorial Hero Card */}
      <section className="relative overflow-hidden rounded-2xl bg-white border border-slate-200/90 shadow-xs p-5 sm:p-7">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-academic-grid opacity-45"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-indigo-100/70 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 right-24 w-56 h-56 rounded-full bg-emerald-100/60 blur-3xl"
        />

        <svg
          aria-hidden="true"
          viewBox="0 0 220 220"
          className="pointer-events-none hidden lg:block absolute right-6 top-1/2 -translate-y-1/2 w-44 h-44 text-indigo-200/80"
          fill="none"
        >
          <circle cx="110" cy="110" r="88" stroke="currentColor" strokeWidth="1.25" strokeDasharray="4 4" />
          <circle cx="110" cy="110" r="62" stroke="#A7F3D0" strokeWidth="1.5" />
          <polygon points="110,28 181,150 39,150" stroke="currentColor" strokeWidth="1.25" />
          <rect x="68" y="68" width="84" height="84" rx="12" stroke="#C7D2FE" strokeWidth="1.25" transform="rotate(15 110 110)" />
        </svg>

        <div className="relative z-10 max-w-2xl space-y-4">
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-600">
            <GraduationCap className="w-4 h-4 text-indigo-600" />
            <span>Visvesvaraya Technological University</span>
            <span aria-hidden="true" className="text-slate-300">·</span>
            <span>5th Semester CSE</span>
            <span aria-hidden="true" className="text-slate-300">·</span>
            <span className="font-mono text-indigo-700 font-semibold">{scheme}</span>
          </div>

          <div className="space-y-2">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-950 tracking-tight leading-tight text-balance">
              {currentSubject.code}: {currentSubject.name}
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-xl">
              {currentSubject.description}
            </p>
          </div>

          {/* User-friendly 3-step guide */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-1 text-[11px] text-slate-700">
            <div className="px-3 py-2 rounded-xl bg-slate-50 border border-slate-200/90">
              <strong className="text-indigo-700">1. Pick Subject & Module</strong>
              <span className="block text-slate-500 mt-0.5">Select from 5th Sem syllabus below</span>
            </div>
            <div className="px-3 py-2 rounded-xl bg-slate-50 border border-slate-200/90">
              <strong className="text-emerald-700">2. Ask Exam or Doubt</strong>
              <span className="block text-slate-500 mt-0.5">Strictly from prescribed textbooks</span>
            </div>
            <div className="px-3 py-2 rounded-xl bg-slate-50 border border-slate-200/90">
              <strong className="text-slate-900">3. Visuals & Flowcharts</strong>
              <span className="block text-slate-500 mt-0.5">Concept diagrams + step flowcharts</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            <button
              onClick={() => onOpenResources('doubt')}
              className="py-2 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold flex items-center gap-2 shadow-xs transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <HelpCircle className="w-4 h-4" />
              <span>Ask a Textbook Doubt</span>
            </button>
            <button
              onClick={() => onOpenResources('textbooks')}
              className="py-2 px-4 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-slate-800 text-xs font-semibold flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <FileCheck className="w-4 h-4 text-indigo-600" />
              <span>
                {currentSubject.code === 'BCS501'
                  ? 'Browse 5 Textbook PDFs'
                  : 'Prescribed Textbooks'}
              </span>
            </button>
            <button
              onClick={onOpenBlueprint}
              className="py-2 px-4 rounded-xl bg-slate-100 hover:bg-slate-200/70 text-slate-700 text-xs font-semibold flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <Layers className="w-4 h-4 text-slate-600" />
              <span>100-Mark Blueprint</span>
            </button>
          </div>
        </div>
      </section>

      {/* 4-Column Tabular Academic KPI Strip */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <div className="p-4 rounded-2xl bg-white border border-slate-200/90 space-y-1.5">
          <div className="flex items-center justify-between text-xs text-slate-500 font-medium">
            <span>Syllabus Scope</span>
            <Clock className="w-4 h-4 text-indigo-600" />
          </div>
          <div className="text-xl font-extrabold text-slate-950 font-mono tabular-nums">
            {totalHours} hrs
          </div>
          <p className="text-[11px] text-slate-500">
            5 Modules · {currentSubject.credits} Credits
          </p>
        </div>

        <div className="p-4 rounded-2xl bg-white border border-slate-200/90 space-y-1.5">
          <div className="flex items-center justify-between text-xs text-slate-500 font-medium">
            <span>SEE Target</span>
            <Target className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="text-xl font-extrabold text-slate-950 font-mono tabular-nums">
            {prepMode === 'passing' ? '35+ / 100' : '85+ / 100'}
          </div>
          <p className="text-[11px] text-slate-500">
            {prepMode === 'passing' ? 'Passing Threshold' : 'Distinction (S/O Grade)'}
          </p>
        </div>

        <div className="p-4 rounded-2xl bg-white border border-slate-200/90 space-y-1.5">
          <div className="flex items-center justify-between text-xs text-slate-500 font-medium">
            <span>Textbooks & Notes</span>
            <BookOpen className="w-4 h-4 text-indigo-600" />
          </div>
          <div className="text-xl font-extrabold text-slate-950 font-mono tabular-nums">
            {indexedSourcesCount} {currentSubject.code === 'BCS501' ? 'PDFs' : 'Books'}
          </div>
          <p className="text-[11px] text-slate-500">
            {customNotes.trim() ? 'Custom Lecture Notes Active' : 'Curriculum Grounded'}
          </p>
        </div>

        <div className="p-4 rounded-2xl bg-white border border-slate-200/90 space-y-1.5">
          <div className="flex items-center justify-between text-xs text-slate-500 font-medium">
            <span>Visuals & Question Bank</span>
            <GitBranch className="w-4 h-4 text-amber-600" />
          </div>
          <div className="text-xl font-extrabold text-slate-950 font-mono tabular-nums">
            {totalRepetitiveQs} Qs · {currentSubject.drills.length} MCQ
          </div>
          <p className="text-[11px] text-slate-500">
            {sessionsCount} Active Query Session{sessionsCount === 1 ? '' : 's'}
          </p>
        </div>
      </section>

      {/* Two-Column Dashboard Content: Module Visual Breakdown + Subject & Resource Hub */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5 items-stretch">
        {/* Left 7 Columns: 5-Module Syllabus & Weightage Visualizer */}
        <div className="lg:col-span-7 p-5 rounded-2xl bg-white border border-slate-200/90 flex flex-col justify-between space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h2 className="text-sm font-bold text-slate-950">
                5-Module Syllabus & Marks Distribution
              </h2>
              <p className="text-[11px] text-slate-500 mt-0.5">
                Click any module to focus, ask a textbook doubt, or solve a 10-mark question
              </p>
            </div>
            <button
              onClick={() => onOpenResources('modules')}
              className="text-xs font-semibold text-indigo-600 hover:text-indigo-700 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              View All Topics
            </button>
          </div>

          <div className="space-y-2.5">
            {currentSubject.modules.map((mod) => {
              const isFocused = selectedModule === mod.moduleNumber;
              const pctWidth = Math.round((mod.hours / Math.max(totalHours, 1)) * 100);
              return (
                <div
                  key={mod.moduleNumber}
                  onClick={() => onSelectModule(isFocused ? 'all' : mod.moduleNumber)}
                  className={`p-3 rounded-xl border transition-all cursor-pointer ${
                    isFocused
                      ? 'bg-indigo-50/70 border-indigo-300'
                      : 'bg-slate-50/70 border-slate-200/80 hover:border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 text-xs">
                        <span className="font-mono font-bold text-indigo-700 tabular-nums shrink-0">
                          M{mod.moduleNumber}
                        </span>
                        <span className="font-semibold text-slate-900 truncate">
                          {mod.title}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-[11px] text-slate-500 mt-0.5 tabular-nums">
                        <span>{mod.hours} hrs</span>
                        <span aria-hidden="true">·</span>
                        <span>20M SEE Weight</span>
                        <span aria-hidden="true">·</span>
                        <span>{mod.repetitiveQuestions.length} Repetitive Qs</span>
                      </div>
                    </div>

                    <div
                      className="flex items-center gap-1.5 shrink-0"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <button
                        onClick={() => {
                          onSelectModule(mod.moduleNumber);
                          onOpenResources('doubt');
                        }}
                        className="px-2.5 py-1 rounded-lg bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-emerald-800 text-[11px] font-semibold transition-colors cursor-pointer whitespace-nowrap"
                      >
                        Doubt
                      </button>
                      <button
                        onClick={() => {
                          const q = mod.repetitiveQuestions[0]?.question || mod.title;
                          onSendMessage(
                            `Solve this high-yield question for ${currentSubject.code} Module ${mod.moduleNumber} (${mod.title}): "${q}". Include a step-by-step Mermaid flowchart, VTU marks rubric, and textbook citation.`,
                            { moduleOverride: mod.moduleNumber, queryMode: 'exam' }
                          );
                        }}
                        className="px-2.5 py-1 rounded-lg bg-white hover:bg-indigo-600 hover:text-white border border-slate-200 hover:border-indigo-600 text-slate-700 text-[11px] font-semibold transition-colors cursor-pointer whitespace-nowrap"
                      >
                        Solve 10M
                      </button>
                    </div>
                  </div>

                  <div className="mt-2.5 w-full h-1.5 rounded-full bg-slate-200/80 overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all ${
                        isFocused ? 'bg-indigo-600' : 'bg-indigo-500/80'
                      }`}
                      style={{ width: `${Math.max(pctWidth, 14)}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right 5 Columns: 5th Semester Subject Hub & Textbook Shelf */}
        <div className="lg:col-span-5 flex flex-col gap-4">
          <div className="p-5 rounded-2xl bg-white border border-slate-200/90 space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-bold text-slate-950">5th Semester Subjects</h2>
              <span className="text-[11px] text-slate-500 font-mono tabular-nums">
                {VTU_SUBJECTS.length} Courses
              </span>
            </div>

            <div className="space-y-1.5">
              {VTU_SUBJECTS.map((sub) => {
                const isActive = sub.id === currentSubject.id;
                return (
                  <button
                    key={sub.id}
                    onClick={() => {
                      onSelectSubject(sub);
                      onSelectModule('all');
                    }}
                    className={`w-full px-3 py-2.5 rounded-xl border text-left transition-all flex items-center justify-between gap-2 cursor-pointer ${
                      isActive
                        ? 'bg-indigo-50 border-indigo-300 text-slate-950'
                        : 'bg-slate-50/60 border-slate-200/80 text-slate-700 hover:bg-slate-100/70'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span
                          className={`font-mono text-xs font-bold shrink-0 ${
                            isActive ? 'text-indigo-700' : 'text-slate-800'
                          }`}
                        >
                          {sub.code}
                        </span>
                        <span className="text-xs font-medium truncate">{sub.name}</span>
                      </div>
                    </div>
                    <span className="text-[11px] text-slate-500 font-mono tabular-nums shrink-0">
                      {sub.credits} Cr
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-white border border-slate-200/90 flex-1 flex flex-col justify-between space-y-3">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-bold text-slate-950">
                  Prescribed Textbooks & Notes
                </h2>
                {currentSubject.code === 'BCS501' && (
                  <span className="text-[11px] font-mono font-semibold text-emerald-700">
                    5 PDFs Ready
                  </span>
                )}
              </div>
              <p className="text-[11px] text-slate-600 leading-relaxed line-clamp-3">
                {currentSubject.textbooks.join(' · ')}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2 pt-1">
              <button
                onClick={() => onOpenResources('textbooks')}
                className="py-2 px-3 rounded-xl bg-slate-100 hover:bg-slate-200/70 text-slate-800 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
              >
                {currentSubject.code === 'BCS501' ? 'Open PDFs' : 'View Books'}
              </button>
              <button
                onClick={() => onOpenResources('notes')}
                className="py-2 px-3 rounded-xl bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 text-indigo-800 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
              >
                {customNotes.trim() ? 'Edit Notes' : 'Upload Notes'}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Visual Concept Diagrams & Flowchart Starters (Strictly Subject & Topic Matched) */}
      {(() => {
        const subjectVisuals = ALL_CONCEPT_VISUALS.filter(
          (v) =>
            v.subjectCode === currentSubject.code ||
            (currentSubject.code === 'BCS515A' && v.subjectCode === 'BCS504')
        );
        if (subjectVisuals.length === 0) return null;
        return (
          <section className="p-5 rounded-2xl bg-white border border-slate-200/90 space-y-3.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="text-sm font-bold text-slate-950 flex items-center gap-2">
                  <ImageIcon className="w-4 h-4 text-indigo-600" />
                  <span>{currentSubject.code} Topic Diagrams & Flowcharts</span>
                </h2>
                <p className="text-[11px] text-slate-500 mt-0.5">
                  Answers strictly include only diagrams and flowcharts matching the exact topic you ask
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {subjectVisuals.map((vis) => (
                <div
                  key={vis.id}
                  className="rounded-xl border border-slate-200 bg-slate-50/70 overflow-hidden flex flex-col justify-between"
                >
                  <button
                    type="button"
                    onClick={() => setPreviewVisual(vis)}
                    className="w-full bg-white border-b border-slate-200 p-2 cursor-pointer hover:opacity-95 transition-opacity"
                  >
                    <img
                      src={vis.src}
                      alt={vis.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-32 object-contain"
                    />
                  </button>
                  <div className="p-3 space-y-2 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="text-[10px] font-mono font-semibold text-indigo-700">
                        {vis.subjectCode} · {vis.reference}
                      </div>
                      <h3 className="text-xs font-bold text-slate-900 mt-0.5 line-clamp-1">
                        {vis.title}
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        const matchedSub = VTU_SUBJECTS.find((s) => s.code === vis.subjectCode);
                        if (matchedSub) onSelectSubject(matchedSub);
                        onSendMessage(vis.samplePrompt, { queryMode: 'doubt' });
                      }}
                      className="w-full py-1.5 px-3 rounded-lg bg-white hover:bg-indigo-50 border border-slate-200 hover:border-indigo-300 text-indigo-700 text-[11px] font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <GitBranch className="w-3.5 h-3.5" />
                      <span>Explain Topic + Flowchart</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        );
      })()}

      {/* Starter Prompt Cards Section */}
      <section className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
            {queryMode === 'doubt' ? (
              <HelpCircle className="w-4 h-4 text-emerald-600" />
            ) : (
              <Bookmark className="w-4 h-4 text-indigo-600" />
            )}
            {queryMode === 'doubt'
              ? `Textbook Doubt Starters (${currentSubject.code})`
              : `Quick Exam Question Starters (${currentSubject.code})`}
          </span>
          <div className="inline-flex items-center p-1 rounded-xl bg-slate-200/70 border border-slate-200 text-[11px]">
            <button
              onClick={() => onSelectQueryMode('exam')}
              className={`px-3 py-1 rounded-lg font-semibold transition-all cursor-pointer whitespace-nowrap ${
                queryMode === 'exam'
                  ? 'bg-white text-slate-950 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Exam Mode
            </button>
            <button
              onClick={() => onSelectQueryMode('doubt')}
              className={`px-3 py-1 rounded-lg font-semibold transition-all cursor-pointer whitespace-nowrap ${
                queryMode === 'doubt'
                  ? 'bg-emerald-600 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Doubt Mode (Textbook)
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {getStarterPrompts().map((item, idx) => (
            <button
              key={idx}
              onClick={() =>
                onSendMessage(item.prompt, {
                  queryMode,
                  moduleOverride: item.mod,
                })
              }
              className={`p-4 rounded-2xl bg-white border transition-all text-left flex flex-col justify-between group cursor-pointer ${
                queryMode === 'doubt'
                  ? 'border-slate-200 hover:border-emerald-400 hover:shadow-xs'
                  : 'border-slate-200 hover:border-indigo-400 hover:shadow-xs'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <span
                    className={`text-[11px] font-mono font-semibold ${
                      queryMode === 'doubt' ? 'text-emerald-700' : 'text-indigo-700'
                    }`}
                  >
                    {item.meta}
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-indigo-600 group-hover:translate-x-0.5 transition-all" />
                </div>
                <h4 className="text-xs sm:text-[13px] font-bold text-slate-900 group-hover:text-slate-950 transition-colors">
                  {item.title}
                </h4>
              </div>
              <p className="text-[11px] text-slate-600 mt-1.5 line-clamp-2 leading-relaxed">
                {item.prompt}
              </p>
            </button>
          ))}
        </div>
      </section>

      {/* Strict Curriculum Grounding Notice */}
      <section className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200/90 text-xs text-slate-700 flex items-start gap-3">
        <ShieldAlert className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
        <div className="space-y-1">
          <span className="font-semibold text-slate-900">Strict Curriculum Grounding Rule:</span>
          <p className="text-[11px] text-slate-600 leading-relaxed">
            VTUGround strictly adheres to information in the official Visvesvaraya Technological University (VTU) 5th semester syllabus, prescribed textbooks, and your uploaded lecture notes. Out-of-curriculum queries will be explicitly flagged.
          </p>
        </div>
      </section>

      {/* Preview Visual Lightbox */}
      {previewVisual && (
        <div
          onClick={() => setPreviewVisual(null)}
          className="fixed inset-0 z-50 bg-slate-900/45 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl max-h-[90vh] bg-white rounded-2xl border border-slate-200 shadow-2xl flex flex-col overflow-hidden"
          >
            <div className="px-5 py-3.5 border-b border-slate-200 bg-slate-50 flex items-center justify-between gap-4">
              <div>
                <h3 className="text-sm font-bold text-slate-950">{previewVisual.title}</h3>
                <p className="text-[11px] text-slate-600">{previewVisual.reference}</p>
              </div>
              <button
                type="button"
                onClick={() => setPreviewVisual(null)}
                className="p-1.5 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-200/70 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-4 overflow-auto bg-white flex justify-center">
              <img
                src={previewVisual.src}
                alt={previewVisual.title}
                referrerPolicy="no-referrer"
                className="max-w-full max-h-[68vh] object-contain rounded-lg"
              />
            </div>
            <div className="px-5 py-3 border-t border-slate-200 bg-slate-50 flex items-center justify-between gap-3 text-xs">
              <span className="text-slate-600">{previewVisual.caption}</span>
              <button
                type="button"
                onClick={() => {
                  const matchedSub = VTU_SUBJECTS.find((s) => s.code === previewVisual.subjectCode);
                  if (matchedSub) onSelectSubject(matchedSub);
                  onSendMessage(previewVisual.samplePrompt, { queryMode: 'doubt' });
                  setPreviewVisual(null);
                }}
                className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer"
              >
                Explain with Flowchart
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
