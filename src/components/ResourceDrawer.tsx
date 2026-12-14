import React, { useState } from 'react';
import {
  X,
  BookOpen,
  FileText,
  Target,
  Sparkles,
  HelpCircle,
  Award,
  ChevronDown,
  ChevronUp,
  AlertTriangle,
  ArrowRight,
  Send,
  Loader2,
  FileCheck,
  CheckCircle2,
  XCircle,
  RotateCcw
} from 'lucide-react';
import { VTUSubject } from '../data/vtuData';
import { BCS501_TEXTBOOKS } from '../data/bcs501Textbooks';
import { DoubtCategory, NoteAnalysisResult, QueryMode } from '../types';

export type ResourceTab = 'modules' | 'textbooks' | 'doubt' | 'pyq' | 'notes' | 'drill';

export interface AskQuestionOptions {
  queryMode?: QueryMode;
  doubtCategory?: DoubtCategory;
  moduleOverride?: number | 'all';
}

interface ResourceDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  subject: VTUSubject;
  selectedModule: number | 'all';
  onSelectModule: (mod: number | 'all') => void;
  onAskQuestion: (prompt: string, options?: AskQuestionOptions) => void;
  customNotes: string;
  setCustomNotes: (notes: string) => void;
  activeTabDefault?: ResourceTab;
}

export const ResourceDrawer: React.FC<ResourceDrawerProps> = ({
  isOpen,
  onClose,
  subject,
  selectedModule,
  onSelectModule,
  onAskQuestion,
  customNotes,
  setCustomNotes,
  activeTabDefault = 'modules',
}) => {
  const [activeTab, setActiveTab] = useState<ResourceTab>(activeTabDefault);
  const [activeModuleIndex, setActiveModuleIndex] = useState<number>(
    typeof selectedModule === 'number' ? selectedModule : 1
  );
  const [expandedQuestion, setExpandedQuestion] = useState<string | null>(null);

  // Notes analyzer state
  const [analyzingNotes, setAnalyzingNotes] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<NoteAnalysisResult | null>(null);
  const [analysisError, setAnalysisError] = useState<string | null>(null);

  // Doubt solver state
  const [doubtText, setDoubtText] = useState('');
  const [doubtCategory, setDoubtCategory] = useState<DoubtCategory>('concept');
  const [doubtModule, setDoubtModule] = useState<number | 'all'>(selectedModule);

  // Drill state
  const [currentDrillIndex, setCurrentDrillIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [drillCompleted, setDrillCompleted] = useState(false);

  React.useEffect(() => {
    if (activeTabDefault) {
      setActiveTab(activeTabDefault);
    }
  }, [activeTabDefault]);

  React.useEffect(() => {
    setDoubtModule(selectedModule);
    if (typeof selectedModule === 'number') {
      setActiveModuleIndex(selectedModule);
    }
  }, [selectedModule]);

  React.useEffect(() => {
    setSelectedAnswers({});
    setCurrentDrillIndex(0);
    setDrillCompleted(false);
    setExpandedQuestion(null);
  }, [subject.id]);

  if (!isOpen) return null;

  const currentMod = subject.modules.find((m) => m.moduleNumber === activeModuleIndex) || subject.modules[0];
  const pyqPaper = subject.pyqs[0] || null;

  const handleAnalyzeNotes = async () => {
    if (!customNotes || customNotes.trim().length < 20) {
      setAnalysisError('Please enter at least 20 characters of lecture note text.');
      return;
    }

    setAnalyzingNotes(true);
    setAnalysisError(null);
    try {
      const res = await fetch('/api/analyze-notes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          noteContent: customNotes,
          subjectName: `${subject.code} ${subject.name}`,
        }),
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || 'Failed to analyze lecture notes.');
      }

      const data: NoteAnalysisResult = await res.json();
      setAnalysisResult(data);
    } catch (err: any) {
      setAnalysisError(err.message || 'Error communicating with notes analyzer.');
    } finally {
      setAnalyzingNotes(false);
    }
  };

  const currentDrillList = subject.drills;
  const currentDrillQ = currentDrillList[currentDrillIndex];

  const handleSelectDrillOption = (optionIndex: number) => {
    if (drillCompleted) return;
    setSelectedAnswers((prev) => ({ ...prev, [currentDrillIndex]: optionIndex }));
  };

  const calculateDrillScore = () => {
    let score = 0;
    currentDrillList.forEach((q, idx) => {
      if (selectedAnswers[idx] === q.correctIndex) {
        score += 1;
      }
    });
    return score;
  };

  const getVTUGrade = (percentage: number) => {
    if (percentage >= 90) return { grade: 'O', text: 'Outstanding (90-100)', color: 'text-amber-700' };
    if (percentage >= 80) return { grade: 'S', text: 'Excellent (80-89)', color: 'text-indigo-700' };
    if (percentage >= 70) return { grade: 'A', text: 'Very Good (70-79)', color: 'text-emerald-700' };
    if (percentage >= 60) return { grade: 'B', text: 'Good (60-69)', color: 'text-blue-700' };
    if (percentage >= 50) return { grade: 'C', text: 'Above Average (50-59)', color: 'text-cyan-700' };
    if (percentage >= 40) return { grade: 'P', text: 'Passing (40-49)', color: 'text-amber-600' };
    return { grade: 'F', text: 'Fail (<40)', color: 'text-rose-700' };
  };

  return (
    <div className="fixed inset-y-0 right-0 z-40 w-full max-w-2xl bg-white border-l border-slate-200 shadow-2xl flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-200 bg-slate-50">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-indigo-50 border border-indigo-200 flex items-center justify-center text-indigo-600">
            <BookOpen className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-slate-950 flex items-center gap-2">
              <span>VTU Knowledge Grounding Base</span>
              <span className="text-xs font-mono text-indigo-700">
                · {subject.code}
              </span>
            </h3>
            <p className="text-[11px] text-slate-600">
              Official Syllabi, Prescribed Textbooks, Repetitive PYQs & Notes Ingestion
            </p>
          </div>
        </div>
        <button
          onClick={onClose}
          className="p-1.5 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-200/70 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Tabs */}
      <div className="flex overflow-x-auto border-b border-slate-200 bg-slate-50/70 px-4 gap-1 pt-1.5">
        <button
          onClick={() => setActiveTab('modules')}
          className={`px-3 py-2 text-xs font-semibold border-b-2 transition-all flex items-center gap-1.5 shrink-0 whitespace-nowrap cursor-pointer ${
            activeTab === 'modules'
              ? 'border-indigo-600 text-indigo-700'
              : 'border-transparent text-slate-600 hover:text-slate-900'
          }`}
        >
          <BookOpen className="w-3.5 h-3.5" />
          5-Module Syllabus
        </button>
        <button
          onClick={() => setActiveTab('textbooks')}
          className={`px-3 py-2 text-xs font-semibold border-b-2 transition-all flex items-center gap-1.5 shrink-0 whitespace-nowrap cursor-pointer ${
            activeTab === 'textbooks'
              ? 'border-indigo-600 text-indigo-700'
              : 'border-transparent text-slate-600 hover:text-slate-900'
          }`}
        >
          <FileCheck className="w-3.5 h-3.5" />
          Textbooks {subject.code === 'BCS501' ? '(5 PDFs)' : ''}
        </button>
        <button
          onClick={() => setActiveTab('doubt')}
          className={`px-3 py-2 text-xs font-semibold border-b-2 transition-all flex items-center gap-1.5 shrink-0 whitespace-nowrap cursor-pointer ${
            activeTab === 'doubt'
              ? 'border-emerald-600 text-emerald-700'
              : 'border-transparent text-slate-600 hover:text-slate-900'
          }`}
        >
          <HelpCircle className="w-3.5 h-3.5" />
          Ask a Doubt
        </button>
        <button
          onClick={() => setActiveTab('pyq')}
          className={`px-3 py-2 text-xs font-semibold border-b-2 transition-all flex items-center gap-1.5 shrink-0 whitespace-nowrap cursor-pointer ${
            activeTab === 'pyq'
              ? 'border-indigo-600 text-indigo-700'
              : 'border-transparent text-slate-600 hover:text-slate-900'
          }`}
        >
          <FileText className="w-3.5 h-3.5" />
          Official PYQ Papers
        </button>
        <button
          onClick={() => setActiveTab('notes')}
          className={`px-3 py-2 text-xs font-semibold border-b-2 transition-all flex items-center gap-1.5 shrink-0 whitespace-nowrap cursor-pointer ${
            activeTab === 'notes'
              ? 'border-indigo-600 text-indigo-700'
              : 'border-transparent text-slate-600 hover:text-slate-900'
          }`}
        >
          <Sparkles className="w-3.5 h-3.5" />
          Notes Analyzer
        </button>
        <button
          onClick={() => setActiveTab('drill')}
          className={`px-3 py-2 text-xs font-semibold border-b-2 transition-all flex items-center gap-1.5 shrink-0 whitespace-nowrap cursor-pointer ${
            activeTab === 'drill'
              ? 'border-indigo-600 text-indigo-700'
              : 'border-transparent text-slate-600 hover:text-slate-900'
          }`}
        >
          <Target className="w-3.5 h-3.5" />
          Exam Drill ({currentDrillList.length}Q)
        </button>
      </div>

      {/* Tab Contents */}
      <div className="flex-1 overflow-y-auto p-5 space-y-4 bg-white">
        {/* MODULES TAB */}
        {activeTab === 'modules' && (
          <div className="space-y-4">
            <div className="flex items-center gap-1.5 p-1 bg-slate-100 rounded-xl border border-slate-200">
              {subject.modules.map((m) => (
                <button
                  key={m.moduleNumber}
                  onClick={() => {
                    setActiveModuleIndex(m.moduleNumber);
                    onSelectModule(m.moduleNumber);
                  }}
                  className={`flex-1 py-1.5 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
                    activeModuleIndex === m.moduleNumber
                      ? 'bg-white text-indigo-700 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Mod {m.moduleNumber}
                </button>
              ))}
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <span className="text-[11px] font-semibold text-indigo-700">
                    Module {currentMod.moduleNumber} · {currentMod.hours} Teaching Hours
                  </span>
                  <h4 className="text-sm font-bold text-slate-950 mt-0.5">{currentMod.title}</h4>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  {subject.code === 'BCS501' && (() => {
                    const tb = BCS501_TEXTBOOKS.find((t) => t.moduleNumber === currentMod.moduleNumber);
                    return tb ? (
                      <a
                        href={tb.pdfUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-2.5 py-1 text-[11px] rounded-lg bg-white border border-slate-200 hover:border-indigo-300 text-slate-800 font-semibold transition-colors whitespace-nowrap"
                      >
                        Open Textbook PDF
                      </a>
                    ) : null;
                  })()}
                  <button
                    onClick={() => {
                      onAskQuestion(
                        `Provide a complete VTU exam summary for ${subject.code} Module ${currentMod.moduleNumber} (${currentMod.title}) strictly grounded in the prescribed textbook. List the 3 most important derivations, formulas, and examiner marking pitfalls.`
                      );
                      onClose();
                    }}
                    className="px-2.5 py-1 text-[11px] rounded-lg bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 text-indigo-800 font-semibold transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Ask Module Summary
                  </button>
                </div>
              </div>

              <div>
                <h5 className="text-[11px] font-semibold text-slate-800 mb-1.5">Syllabus Prescribed Topics:</h5>
                <ul className="space-y-1 text-xs text-slate-700 list-disc list-inside">
                  {currentMod.syllabusTopics.map((topic, i) => (
                    <li key={i} className="leading-relaxed">
                      {topic}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2 border-t border-slate-200 text-[11px]">
                <div className="p-3 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-950">
                  <span className="font-semibold text-emerald-900 block mb-0.5">Passing Priority (35+ M):</span>
                  <span className="text-emerald-800 leading-tight">{currentMod.passingPackagePriority}</span>
                </div>
                <div className="p-3 rounded-lg bg-amber-50 border border-amber-200 text-amber-950">
                  <span className="font-semibold text-amber-900 block mb-0.5">Distinction Edge (85+ M):</span>
                  <span className="text-amber-800 leading-tight">{currentMod.distinctionEdgeCases}</span>
                </div>
              </div>
            </div>

            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                  <Award className="w-4 h-4 text-amber-600" />
                  Guaranteed / Repetitive SEE Questions (5-Year Analysis)
                </h4>
                <span className="text-[11px] text-slate-500">Click question to solve</span>
              </div>

              <div className="space-y-2.5">
                {currentMod.repetitiveQuestions.map((q, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 rounded-xl bg-white border border-slate-200 hover:border-indigo-300 transition-all space-y-2"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <p className="text-xs font-semibold text-slate-900 leading-relaxed">{q.question}</p>
                      <div className="flex flex-col items-end shrink-0 gap-0.5 text-[11px] font-mono tabular-nums">
                        <span className="text-indigo-700 font-bold">{q.marks} Marks</span>
                        <span className="text-emerald-700 font-semibold">{q.frequency}</span>
                      </div>
                    </div>

                    <div className="p-2.5 rounded-lg bg-amber-50/70 border border-amber-200 text-[11px] font-mono text-amber-900">
                      <span className="font-semibold text-amber-950">Rubric: </span>
                      {q.rubricPreview}
                    </div>

                    <div className="flex items-center justify-between pt-1 gap-2">
                      <div className="text-[11px] text-rose-700 flex items-center gap-1 max-w-[70%] truncate">
                        <AlertTriangle className="w-3.5 h-3.5 shrink-0 text-rose-600" />
                        <span className="truncate">{q.examinerTrap}</span>
                      </div>
                      <button
                        onClick={() => {
                          onAskQuestion(
                            `Solve this VTU ${q.marks}-mark question for ${subject.code} Module ${currentMod.moduleNumber}: "${q.question}". Provide the official valuation scheme marks rubric, step-by-step derivation/code, and warn about examiner traps.`
                          );
                          onClose();
                        }}
                        className="px-3 py-1.5 text-[11px] rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-semibold flex items-center gap-1 transition-colors cursor-pointer shrink-0"
                      >
                        Ask Assistant
                        <Send className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TEXTBOOKS TAB */}
        {activeTab === 'textbooks' && (
          <div className="space-y-4">
            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
              <h4 className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                <FileCheck className="w-4 h-4 text-emerald-600" />
                Prescribed Reference Textbooks ({subject.code})
              </h4>
              <p className="text-[11px] text-slate-600 leading-relaxed">
                {subject.code === 'BCS501'
                  ? 'All 5 uploaded BCS501 module textbook PDFs (Pressman 7th Ed. & Hughes, Cotterell & Mall) are actively indexed for strict textbook-grounded Q&A with chapter, figure, table, and equation citations.'
                  : 'Official VTU prescribed reference books for this 5th semester subject:'}
              </p>
            </div>

            {subject.code === 'BCS501' ? (
              <div className="space-y-3">
                {BCS501_TEXTBOOKS.map((tb) => (
                  <div
                    key={tb.moduleNumber}
                    className="p-4 rounded-xl bg-white border border-slate-200 hover:border-indigo-300 transition-all space-y-2.5"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <span className="text-[11px] font-mono font-semibold text-indigo-700">
                          Module {tb.moduleNumber} · {tb.pageCount} Pages · {tb.chaptersCovered}
                        </span>
                        <h5 className="text-xs sm:text-sm font-bold text-slate-950 mt-0.5">
                          {tb.moduleTitle}
                        </h5>
                        <p className="text-[11px] text-slate-600 mt-0.5">
                          {tb.authors} — <em>{tb.textbookTitle}</em>
                        </p>
                      </div>
                      <a
                        href={tb.pdfUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="shrink-0 px-2.5 py-1.5 rounded-lg bg-slate-50 hover:bg-slate-100 border border-slate-200 text-indigo-700 text-[11px] font-semibold flex items-center gap-1.5 transition-colors whitespace-nowrap"
                      >
                        <FileText className="w-3.5 h-3.5" />
                        <span>View PDF</span>
                      </a>
                    </div>

                    <p className="text-[11px] text-slate-600 leading-relaxed">{tb.overview}</p>

                    <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100">
                      <span className="text-[11px] font-mono text-emerald-700 font-medium">
                        Active in AI Grounding Engine
                      </span>
                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          onClick={() => {
                            onSelectModule(tb.moduleNumber);
                            setDoubtModule(tb.moduleNumber);
                            setActiveTab('doubt');
                          }}
                          className="px-2.5 py-1 rounded-lg bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-emerald-800 text-[11px] font-semibold flex items-center gap-1 cursor-pointer"
                        >
                          <HelpCircle className="w-3 h-3" />
                          <span>Ask Doubt</span>
                        </button>
                        <button
                          onClick={() => {
                            onSelectModule(tb.moduleNumber);
                            onAskQuestion(
                              `Using the uploaded BCS501 Module ${tb.moduleNumber} textbook (${tb.authors}, ${tb.chaptersCovered}), summarize the core concepts, formulas, tables/figures, and top 10-mark exam questions.`,
                              { moduleOverride: tb.moduleNumber, queryMode: 'exam' }
                            );
                            onClose();
                          }}
                          className="px-2.5 py-1 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-[11px] font-semibold flex items-center gap-1 cursor-pointer"
                        >
                          <span>Ask from Textbook</span>
                          <Send className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="space-y-2.5">
                {subject.textbooks.map((book, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 flex items-start gap-2.5"
                  >
                    <BookOpen className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
                    <span>{book}</span>
                  </div>
                ))}
                <div className="p-3 rounded-xl bg-indigo-50 border border-indigo-200 text-[11px] text-indigo-900">
                  Tip: Switch subject to <strong>BCS501 - Software Engineering & Project Management</strong> to browse and query the 5 uploaded module textbook PDFs directly.
                </div>
              </div>
            )}
          </div>
        )}

        {/* ASK A DOUBT (TEXTBOOK-REFERRED) TAB */}
        {activeTab === 'doubt' && (
          <div className="space-y-4">
            <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 space-y-1.5">
              <h4 className="text-xs font-bold text-emerald-900 flex items-center gap-1.5">
                <HelpCircle className="w-4 h-4 text-emerald-600" />
                Textbook-Referred Doubt Solver ({subject.code})
              </h4>
              <p className="text-[11px] text-emerald-900/90 leading-relaxed">
                Ask any concept, formula, worked table, or diagram doubt. The assistant answers strictly using the prescribed textbook and cites the exact book, chapter, section, figure/table, and page reference.
              </p>
            </div>

            <div className="space-y-2">
              <label className="text-[11px] font-semibold text-slate-800 block">
                1. Choose Reference Textbook Module:
              </label>
              <div className="grid grid-cols-3 sm:grid-cols-6 gap-1.5">
                <button
                  onClick={() => setDoubtModule('all')}
                  className={`py-1.5 px-2 rounded-lg text-[11px] font-semibold border transition-all cursor-pointer ${
                    doubtModule === 'all'
                      ? 'bg-emerald-50 border-emerald-400 text-emerald-800'
                      : 'bg-slate-50 border-slate-200 text-slate-700 hover:text-slate-950'
                  }`}
                >
                  All
                </button>
                {[1, 2, 3, 4, 5].map((mNum) => (
                  <button
                    key={mNum}
                    onClick={() => setDoubtModule(mNum)}
                    className={`py-1.5 px-2 rounded-lg text-[11px] font-semibold border transition-all cursor-pointer ${
                      doubtModule === mNum
                        ? 'bg-emerald-50 border-emerald-400 text-emerald-800'
                        : 'bg-slate-50 border-slate-200 text-slate-700 hover:text-slate-950'
                    }`}
                  >
                    Mod {mNum}
                  </button>
                ))}
              </div>

              {subject.code === 'BCS501' && typeof doubtModule === 'number' && (() => {
                const tb = BCS501_TEXTBOOKS.find((t) => t.moduleNumber === doubtModule);
                if (!tb) return null;
                return (
                  <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200 flex items-center justify-between gap-2 text-[11px]">
                    <div className="truncate">
                      <span className="text-emerald-800 font-semibold">{tb.authors}</span>
                      <span className="text-slate-600"> · {tb.chaptersCovered}</span>
                    </div>
                    <a
                      href={tb.pdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="shrink-0 text-indigo-700 hover:text-indigo-800 font-semibold"
                    >
                      Open PDF
                    </a>
                  </div>
                );
              })()}
            </div>

            <div className="space-y-2">
              <label className="text-[11px] font-semibold text-slate-800 block">
                2. Doubt Type:
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                {[
                  { id: 'concept' as DoubtCategory, label: 'Concept / Why' },
                  { id: 'numerical' as DoubtCategory, label: 'Numerical / Table' },
                  { id: 'diagram' as DoubtCategory, label: 'Diagram / Case' },
                  { id: 'comparison' as DoubtCategory, label: 'Compare Terms' },
                ].map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setDoubtCategory(cat.id)}
                    className={`py-1.5 px-2.5 rounded-lg text-[11px] font-semibold border transition-all cursor-pointer ${
                      doubtCategory === cat.id
                        ? 'bg-indigo-50 border-indigo-400 text-indigo-800'
                        : 'bg-slate-50 border-slate-200 text-slate-700 hover:text-slate-950'
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[11px] font-semibold text-slate-800 block">
                3. Enter Your Doubt:
              </label>
              <textarea
                value={doubtText}
                onChange={(e) => setDoubtText(e.target.value)}
                rows={4}
                placeholder={
                  subject.code === 'BCS501'
                    ? 'E.g. "Why does software deteriorate over time instead of wearing out (Pressman Fig 1.2)?" or "How is discount factor applied in NPV Table 2.3?"'
                    : `Type your doubt for ${subject.code} (will be answered strictly from the VTU textbook & syllabus)...`
                }
                className="w-full p-3 rounded-xl bg-slate-50 border border-slate-200 focus:bg-white focus:border-emerald-500 focus:outline-none text-xs text-slate-900 placeholder-slate-400 leading-relaxed"
              />
              <button
                onClick={() => {
                  if (!doubtText.trim()) return;
                  onSelectModule(doubtModule);
                  onAskQuestion(doubtText.trim(), {
                    queryMode: 'doubt',
                    doubtCategory,
                    moduleOverride: doubtModule,
                  });
                  setDoubtText('');
                  onClose();
                }}
                disabled={!doubtText.trim()}
                className="w-full py-2.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-40 text-white text-xs font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <HelpCircle className="w-4 h-4" />
                <span>Resolve Doubt from Textbook</span>
              </button>
            </div>

            <div className="space-y-2 pt-2 border-t border-slate-200">
              <span className="text-[11px] font-semibold text-slate-700 block">
                Sample Textbook Doubts (Click to ask immediately):
              </span>
              <div className="space-y-1.5">
                {(subject.code === 'BCS501'
                  ? [
                      {
                        mod: 1,
                        cat: 'concept' as DoubtCategory,
                        q: 'Why does software deteriorate over time instead of wearing out like hardware (Pressman Fig 1.1 & Fig 1.2)?',
                      },
                      {
                        mod: 2,
                        cat: 'comparison' as DoubtCategory,
                        q: 'In QFD (Pressman Ch 5), what is the exact difference between Normal, Expected, and Exciting requirements with SafeHome examples?',
                      },
                      {
                        mod: 3,
                        cat: 'concept' as DoubtCategory,
                        q: 'In Extreme Programming (Pressman Ch 3), why are unit tests written before coding and what is a Spike Solution?',
                      },
                      {
                        mod: 4,
                        cat: 'numerical' as DoubtCategory,
                        q: 'In Hughes Ch 2 (Tables 2.1–2.3), why does Project 3 have a higher NPV than Project 1 at 10% even though both have £50,000 Net Profit?',
                      },
                      {
                        mod: 5,
                        cat: 'numerical' as DoubtCategory,
                        q: 'In Pressman Ch 26 (Eq 26.4), why does compressing delivery time t cause software effort E to explode dramatically?',
                      },
                    ]
                  : subject.modules.slice(0, 3).map((m) => ({
                      mod: m.moduleNumber,
                      cat: 'concept' as DoubtCategory,
                      q: `Clear my doubt on ${subject.code} Module ${m.moduleNumber} (${m.title}): explain "${m.syllabusTopics[0]}" with textbook references.`,
                    }))
                ).map((sample, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      onSelectModule(sample.mod);
                      onAskQuestion(sample.q, {
                        queryMode: 'doubt',
                        doubtCategory: sample.cat,
                        moduleOverride: sample.mod,
                      });
                      onClose();
                    }}
                    className="w-full p-2.5 rounded-lg bg-slate-50 hover:bg-emerald-50/60 border border-slate-200 hover:border-emerald-300 text-left text-[11px] text-slate-800 flex items-center justify-between gap-2 transition-colors cursor-pointer"
                  >
                    <span>
                      <strong className="text-emerald-700 font-mono mr-1.5">M{sample.mod}</strong>
                      {sample.q}
                    </span>
                    <Send className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* PYQ PAPERS TAB */}
        {activeTab === 'pyq' && (
          <div className="space-y-4">
            {pyqPaper ? (
              <div className="space-y-3">
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-center space-y-2">
                  <div className="flex justify-between items-center text-[11px] font-mono text-slate-600 border-b border-slate-200 pb-2">
                    <div>
                      <span>USN: </span>
                      <span className="px-2 py-0.5 bg-white border border-slate-200 rounded text-slate-800 font-semibold">
                        1 M S 2 2 C S 0 4 2
                      </span>
                    </div>
                    <span className="font-bold text-indigo-700">{pyqPaper.subjectCode}</span>
                  </div>

                  <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-950">
                    Visvesvaraya Technological University, Belagavi
                  </h3>
                  <p className="text-[11px] font-medium text-slate-700">
                    Fifth Semester B.E./B.Tech Examination - {pyqPaper.session}
                  </p>
                  <p className="text-xs font-bold text-indigo-700">{subject.name}</p>

                  <div className="flex justify-between text-[11px] text-slate-600 border-t border-slate-200 pt-2 font-mono tabular-nums">
                    <span>Time: {pyqPaper.timeAllowed}</span>
                    <span>Max. Marks: {pyqPaper.maxMarks}</span>
                  </div>
                  <p className="text-[10px] text-slate-500 italic">
                    Note: Answer any FIVE full questions, choosing ONE full question from each module.
                  </p>
                </div>

                <div className="space-y-3">
                  {pyqPaper.modulePairs.map((pair) => (
                    <div key={pair.moduleNum} className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
                      <div className="flex items-center justify-between border-b border-slate-200 pb-1.5">
                        <span className="font-bold text-indigo-700 text-xs">Module {pair.moduleNum}</span>
                        <span className="text-[11px] text-slate-500 font-mono tabular-nums">20 Marks</span>
                      </div>

                      <div className="space-y-2">
                        <div className="text-[11px] font-semibold text-slate-700">Choice Option A:</div>
                        {pair.choiceA.map((q) => (
                          <div key={q.qNum} className="p-3 rounded-lg bg-white border border-slate-200 space-y-1.5">
                            <div className="flex justify-between items-start gap-2">
                              <span className="text-xs text-slate-900">
                                <strong className="text-indigo-700 font-mono">Q{q.qNum}. </strong>
                                {q.text}
                              </span>
                              <span className="shrink-0 text-[11px] font-mono font-semibold text-slate-600 tabular-nums">
                                {q.marks}M
                              </span>
                            </div>

                            <div className="pt-1 flex items-center justify-between text-[11px]">
                              <button
                                onClick={() =>
                                  setExpandedQuestion(expandedQuestion === q.qNum ? null : q.qNum)
                                }
                                className="text-indigo-700 hover:text-indigo-800 flex items-center gap-1 font-semibold cursor-pointer"
                              >
                                {expandedQuestion === q.qNum ? (
                                  <>
                                    <span>Hide Model Solution</span>
                                    <ChevronUp className="w-3.5 h-3.5" />
                                  </>
                                ) : (
                                  <>
                                    <span>View Model Solution & Rubric</span>
                                    <ChevronDown className="w-3.5 h-3.5" />
                                  </>
                                )}
                              </button>

                              <button
                                onClick={() => {
                                  onAskQuestion(
                                    `Provide the official VTU valuation solution for Exam Question ${q.qNum} (${q.marks} Marks): "${q.text}". Show step-by-step marks rubric and examiner valuation traps.`
                                  );
                                  onClose();
                                }}
                                className="text-emerald-700 hover:text-emerald-800 font-semibold cursor-pointer"
                              >
                                Ask AI to Explain
                              </button>
                            </div>

                            {expandedQuestion === q.qNum && (
                              <div className="mt-2 p-3 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-700 space-y-2">
                                <div>
                                  <strong className="text-slate-900 block text-[11px] mb-0.5">Model Answer Summary:</strong>
                                  <p className="text-slate-700 text-[11px] leading-relaxed">{q.modelAnswer}</p>
                                </div>
                                <div className="p-2.5 rounded bg-amber-50 border border-amber-200 text-amber-950 text-[11px]">
                                  <strong className="block text-amber-900 mb-0.5">VTU Marking Scheme:</strong>
                                  <ul className="list-disc list-inside space-y-0.5">
                                    {q.marksRubric.map((r, rIdx) => (
                                      <li key={rIdx}>
                                        {r.step}: <strong>{r.marks} Marks</strong>
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                                <div className="text-rose-700 text-[11px] flex items-center gap-1">
                                  <AlertTriangle className="w-3.5 h-3.5 text-rose-600 shrink-0" />
                                  <span>{q.examinerTips}</span>
                                </div>
                              </div>
                            )}
                          </div>
                        ))}
                      </div>

                      <div className="text-center font-mono text-xs font-bold text-amber-700 py-0.5">
                        — OR —
                      </div>

                      <div className="space-y-2">
                        <div className="text-[11px] font-semibold text-slate-700">Choice Option B:</div>
                        {pair.choiceB.map((q) => (
                          <div key={q.qNum} className="p-3 rounded-lg bg-white border border-slate-200 space-y-1.5">
                            <div className="flex justify-between items-start gap-2">
                              <span className="text-xs text-slate-900">
                                <strong className="text-indigo-700 font-mono">Q{q.qNum}. </strong>
                                {q.text}
                              </span>
                              <span className="shrink-0 text-[11px] font-mono font-semibold text-slate-600 tabular-nums">
                                {q.marks}M
                              </span>
                            </div>

                            <div className="pt-1 flex items-center justify-between text-[11px]">
                              <button
                                onClick={() =>
                                  setExpandedQuestion(expandedQuestion === q.qNum ? null : q.qNum)
                                }
                                className="text-indigo-700 hover:text-indigo-800 flex items-center gap-1 font-semibold cursor-pointer"
                              >
                                {expandedQuestion === q.qNum ? (
                                  <>
                                    <span>Hide Solution</span>
                                    <ChevronUp className="w-3.5 h-3.5" />
                                  </>
                                ) : (
                                  <>
                                    <span>View Solution</span>
                                    <ChevronDown className="w-3.5 h-3.5" />
                                  </>
                                )}
                              </button>

                              <button
                                onClick={() => {
                                  onAskQuestion(
                                    `Provide the official VTU valuation solution for Exam Question ${q.qNum} (${q.marks} Marks): "${q.text}". Show step-by-step marks rubric and examiner valuation traps.`
                                  );
                                  onClose();
                                }}
                                className="text-emerald-700 hover:text-emerald-800 font-semibold cursor-pointer"
                              >
                                Ask AI to Explain
                              </button>
                            </div>

                            {expandedQuestion === q.qNum && (
                              <div className="mt-2 p-3 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-700 space-y-2">
                                <div>
                                  <strong className="text-slate-900 block text-[11px] mb-0.5">Model Answer Summary:</strong>
                                  <p className="text-slate-700 text-[11px] leading-relaxed">{q.modelAnswer}</p>
                                </div>
                                <div className="p-2.5 rounded bg-amber-50 border border-amber-200 text-amber-950 text-[11px]">
                                  <strong className="block text-amber-900 mb-0.5">VTU Marking Scheme:</strong>
                                  <ul className="list-disc list-inside space-y-0.5">
                                    {q.marksRubric.map((r, rIdx) => (
                                      <li key={rIdx}>
                                        {r.step}: <strong>{r.marks} Marks</strong>
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="p-8 text-center text-slate-500 text-xs">
                No past question paper loaded for this subject yet. You can paste questions into the chat directly!
              </div>
            )}
          </div>
        )}

        {/* NOTES ANALYZER TAB */}
        {activeTab === 'notes' && (
          <div className="space-y-4">
            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
              <h4 className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-indigo-600" />
                Lecture Notes & Custom Ingestion Engine
              </h4>
              <p className="text-[11px] text-slate-600 leading-relaxed">
                Paste lecture notes from your college professor. The engine extracts
                invariant formulas, probable 8/10-mark exam questions, Bloom's levels, and examiner marking pitfalls.
              </p>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center text-xs">
                <label className="font-semibold text-slate-800">Paste Lecture Notes or Syllabus Text:</label>
                <button
                  onClick={() => {
                    if (subject.code === 'BCS501') {
                      setCustomNotes(
                        `BCS501 Module 5 Estimation (Pressman Ch 26): Expected Size S = (s_opt + 4*s_m + s_pess) / 6 (Eq 26.1). In COCOMO II Application Composition Model, New Object Points NOP = (object points) * [(100 - %reuse) / 100], and Effort = NOP / PROD. Putnam's Software Equation (Eq 26.4): E = [LOC * B^0.333 / P]^3 * (1 / t^4), and minimum development time t_min = 8.14 * (LOC / P)^0.43.`
                      );
                    } else {
                      setCustomNotes(
                        `Module 3 TCP Congestion Control (BCS502 5th Sem): In TCP Reno, the sender maintains cwnd and ssthresh. During Slow Start, cwnd starts at 1 MSS and doubles every RTT (cwnd = cwnd * 2). Once cwnd >= ssthresh, Congestion Avoidance triggers with additive increase (cwnd = cwnd + 1 MSS per RTT). Upon packet loss detected via 3 Duplicate ACKs, Fast Retransmit occurs: ssthresh is set to cwnd/2, and cwnd becomes ssthresh + 3 MSS (Fast Recovery). If timeout occurs, ssthresh is set to cwnd/2 and cwnd resets to 1 MSS, restarting Slow Start.`
                      );
                    }
                  }}
                  className="text-indigo-700 hover:text-indigo-800 text-[11px] font-semibold cursor-pointer"
                >
                  Load Sample {subject.code} Note
                </button>
              </div>

              <textarea
                value={customNotes}
                onChange={(e) => setCustomNotes(e.target.value)}
                placeholder="Paste class notes, handwritten transcript, algorithm pseudocode, or syllabus extract..."
                rows={6}
                className="w-full p-3 rounded-xl bg-slate-50 border border-slate-200 focus:bg-white text-slate-900 placeholder-slate-400 text-xs focus:outline-none focus:border-indigo-500 leading-relaxed font-mono"
              />

              {analysisError && (
                <div className="p-2.5 rounded-lg bg-rose-50 border border-rose-200 text-rose-800 text-xs">
                  {analysisError}
                </div>
              )}

              <button
                onClick={handleAnalyzeNotes}
                disabled={analyzingNotes || !customNotes.trim()}
                className="w-full py-2.5 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white font-semibold text-xs flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                {analyzingNotes ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Extracting VTU Exam Invariants & Rubrics...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    <span>Analyze Notes for VTU Exam Patterns</span>
                  </>
                )}
              </button>
            </div>

            {analysisResult && (
              <div className="space-y-3 pt-3 border-t border-slate-200">
                <div className="p-3 rounded-xl bg-indigo-50 border border-indigo-200 text-xs">
                  <span className="font-semibold text-indigo-900 block mb-0.5">Topic Summary:</span>
                  <p className="text-slate-800 leading-relaxed">{analysisResult.summary}</p>
                </div>

                {analysisResult.invariantsFormulas && analysisResult.invariantsFormulas.length > 0 && (
                  <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                    <h5 className="font-bold text-xs text-amber-800 flex items-center gap-1.5">
                      <FileCheck className="w-4 h-4 text-amber-600" />
                      Exam Invariant Formulas / Conditions
                    </h5>
                    <div className="space-y-1.5">
                      {analysisResult.invariantsFormulas.map((item, idx) => (
                        <div key={idx} className="p-2.5 rounded-lg bg-white border border-slate-200 text-[11px]">
                          <div className="flex justify-between font-semibold text-slate-900 gap-2">
                            <span>{item.name}</span>
                            <code className="text-indigo-700 font-mono">{item.formula}</code>
                          </div>
                          <p className="text-slate-600 text-[10px] mt-0.5">{item.utility}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {analysisResult.repetitiveQuestions && analysisResult.repetitiveQuestions.length > 0 && (
                  <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                    <h5 className="font-bold text-xs text-indigo-900 flex items-center gap-1.5">
                      <Award className="w-4 h-4 text-indigo-600" />
                      Predicted 8 / 10-Mark Repetitive Questions
                    </h5>
                    <div className="space-y-1.5">
                      {analysisResult.repetitiveQuestions.map((q, idx) => (
                        <div key={idx} className="p-2.5 rounded-lg bg-white border border-slate-200 flex justify-between items-center text-[11px] gap-2">
                          <span className="text-slate-800">{q.question}</span>
                          <button
                            onClick={() => {
                              onAskQuestion(
                                `Solve this predicted exam question from my notes: "${q.question}" with ${q.marks} marks VTU rubric and step-by-step model answer.`
                              );
                              onClose();
                            }}
                            className="shrink-0 px-2.5 py-1 rounded bg-indigo-50 border border-indigo-200 text-indigo-800 hover:bg-indigo-100 font-semibold text-[11px] cursor-pointer"
                          >
                            Solve ({q.marks}M)
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {analysisResult.examinerTraps && analysisResult.examinerTraps.length > 0 && (
                  <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 space-y-1.5 text-xs">
                    <h5 className="font-bold text-rose-900 flex items-center gap-1.5">
                      <AlertTriangle className="w-4 h-4 text-rose-600" />
                      Examiner Marking Traps (Where Students Lose Marks)
                    </h5>
                    <ul className="list-disc list-inside space-y-1 text-rose-900 text-[11px]">
                      {analysisResult.examinerTraps.map((trap, idx) => (
                        <li key={idx}>{trap}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* DRILL QUIZ TAB */}
        {activeTab === 'drill' && (
          <div className="space-y-4">
            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between">
              <div>
                <h4 className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                  <Target className="w-4 h-4 text-indigo-600" />
                  VTU SEE Practice Drill
                </h4>
                <p className="text-[11px] text-slate-600">
                  Timed multiple-choice exam drill evaluated on the official VTU grade scale (O, S, A, B, C, P, F).
                </p>
              </div>
              <button
                onClick={() => {
                  setSelectedAnswers({});
                  setCurrentDrillIndex(0);
                  setDrillCompleted(false);
                }}
                className="p-1.5 rounded-lg bg-white border border-slate-200 text-slate-600 hover:text-slate-900 transition-colors cursor-pointer"
                title="Reset Quiz"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>

            {!drillCompleted ? (
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-4">
                <div className="flex items-center justify-between text-[11px] text-slate-600">
                  <span>
                    Question <strong className="text-indigo-700 tabular-nums">{currentDrillIndex + 1}</strong> of {currentDrillList.length}
                  </span>
                  <span className="font-mono text-slate-500">
                    Bloom's: {currentDrillQ.bloomLevel} · {currentDrillQ.vtuReference}
                  </span>
                </div>
                <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-indigo-600 transition-all duration-300"
                    style={{
                      width: `${((currentDrillIndex + 1) / currentDrillList.length) * 100}%`,
                    }}
                  />
                </div>

                <h4 className="text-xs sm:text-sm font-semibold text-slate-950 leading-relaxed">
                  {currentDrillQ.question}
                </h4>

                <div className="space-y-2">
                  {currentDrillQ.options.map((opt, optIdx) => {
                    const isSelected = selectedAnswers[currentDrillIndex] === optIdx;
                    return (
                      <button
                        key={optIdx}
                        onClick={() => handleSelectDrillOption(optIdx)}
                        className={`w-full p-3 rounded-xl border text-left text-xs font-medium transition-all flex items-center justify-between cursor-pointer ${
                          isSelected
                            ? 'bg-indigo-50 border-indigo-400 text-indigo-950'
                            : 'bg-white border-slate-200 text-slate-800 hover:border-slate-300'
                        }`}
                      >
                        <span>{opt}</span>
                        {isSelected && <CheckCircle2 className="w-4 h-4 text-indigo-600 shrink-0" />}
                      </button>
                    );
                  })}
                </div>

                <div className="flex justify-between items-center pt-2">
                  <button
                    onClick={() => setCurrentDrillIndex((prev) => Math.max(0, prev - 1))}
                    disabled={currentDrillIndex === 0}
                    className="px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-slate-700 disabled:opacity-40 text-xs font-medium cursor-pointer"
                  >
                    Previous
                  </button>

                  {currentDrillIndex < currentDrillList.length - 1 ? (
                    <button
                      onClick={() => setCurrentDrillIndex((prev) => prev + 1)}
                      className="px-4 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold flex items-center gap-1 cursor-pointer"
                    >
                      Next
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  ) : (
                    <button
                      onClick={() => setDrillCompleted(true)}
                      className="px-4 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center gap-1 cursor-pointer"
                    >
                      Submit Drill
                      <CheckCircle2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>
            ) : (
              <div className="p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-4 text-center">
                {(() => {
                  const score = calculateDrillScore();
                  const total = currentDrillList.length;
                  const pct = Math.round((score / total) * 100);
                  const gradeInfo = getVTUGrade(pct);

                  return (
                    <>
                      <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-white border-2 border-indigo-200">
                        <span className={`text-2xl font-black ${gradeInfo.color}`}>{gradeInfo.grade}</span>
                      </div>
                      <div>
                        <h4 className="text-base font-bold text-slate-950 tabular-nums">
                          Drill Completed! Score: {score} / {total} ({pct}%)
                        </h4>
                        <p className={`text-xs font-semibold ${gradeInfo.color} mt-0.5`}>
                          VTU Grade: {gradeInfo.text}
                        </p>
                      </div>

                      <div className="text-left space-y-2.5 pt-3 border-t border-slate-200">
                        <h5 className="text-xs font-bold text-slate-900">Answer Review & Syllabus Citations:</h5>
                        {currentDrillList.map((q, idx) => {
                          const userAns = selectedAnswers[idx];
                          const isCorrect = userAns === q.correctIndex;
                          return (
                            <div
                              key={idx}
                              className={`p-3 rounded-lg border text-xs space-y-1 ${
                                isCorrect
                                  ? 'bg-emerald-50 border-emerald-200'
                                  : 'bg-rose-50 border-rose-200'
                              }`}
                            >
                              <div className="flex items-start gap-1.5 font-semibold text-slate-900">
                                {isCorrect ? (
                                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                                ) : (
                                  <XCircle className="w-3.5 h-3.5 text-rose-600 shrink-0 mt-0.5" />
                                )}
                                <span>{q.question}</span>
                              </div>
                              <div className="text-[11px] text-slate-800">
                                Correct Answer:{' '}
                                <strong className="text-emerald-800">{q.options[q.correctIndex]}</strong>
                              </div>
                              <p className="text-[10px] text-slate-600 italic">{q.explanation}</p>
                            </div>
                          );
                        })}
                      </div>

                      <button
                        onClick={() => {
                          setSelectedAnswers({});
                          setCurrentDrillIndex(0);
                          setDrillCompleted(false);
                        }}
                        className="w-full py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold transition-colors cursor-pointer"
                      >
                        Retake Drill
                      </button>
                    </>
                  );
                })()}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="px-5 py-3 border-t border-slate-200 bg-slate-50 flex items-center justify-between text-xs text-slate-600">
        <span>Grounded to VTU Regulations</span>
        <button
          onClick={onClose}
          className="px-3.5 py-1.5 rounded-lg bg-white border border-slate-200 hover:bg-slate-100 text-slate-800 font-semibold transition-colors cursor-pointer"
        >
          Close Drawer
        </button>
      </div>
    </div>
  );
};
