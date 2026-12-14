import React from 'react';
import { X, Layers, CheckCircle, Target, Trophy, HelpCircle, ArrowRight } from 'lucide-react';
import { VTU_EXAM_BLUEPRINT, VTUSubject } from '../data/vtuData';

interface BlueprintModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentSubject: VTUSubject;
  onSelectPrompt: (prompt: string) => void;
}

export const BlueprintModal: React.FC<BlueprintModalProps> = ({
  isOpen,
  onClose,
  currentSubject,
  onSelectPrompt,
}) => {
  const [activeTab, setActiveTab] = React.useState<'blueprint' | 'passing' | 'distinction'>('blueprint');

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/35 backdrop-blur-xs">
      <div className="relative w-full max-w-4xl max-h-[90vh] bg-white border border-slate-200 rounded-2xl shadow-xl flex flex-col overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 bg-slate-50/70">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-50 border border-indigo-200 flex items-center justify-center text-indigo-600">
              <Layers className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-950 flex items-center gap-2">
                <span>VTU Question Paper Blueprint & Strategy</span>
                <span className="text-xs font-mono text-indigo-700">
                  · {currentSubject.code}
                </span>
              </h2>
              <p className="text-xs text-slate-600">
                Official SEE Examination Structure · 100 Marks · 3 Hours · Choice Mapping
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

        {/* Tab Navigation */}
        <div className="flex overflow-x-auto border-b border-slate-200 bg-slate-50 px-6 gap-2 pt-2">
          <button
            onClick={() => setActiveTab('blueprint')}
            className={`px-4 py-2.5 text-xs font-semibold border-b-2 transition-all flex items-center gap-2 whitespace-nowrap cursor-pointer ${
              activeTab === 'blueprint'
                ? 'border-indigo-600 text-indigo-700'
                : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            <Layers className="w-4 h-4" />
            Choice Mapping (Q1–Q10)
          </button>
          <button
            onClick={() => setActiveTab('passing')}
            className={`px-4 py-2.5 text-xs font-semibold border-b-2 transition-all flex items-center gap-2 whitespace-nowrap cursor-pointer ${
              activeTab === 'passing'
                ? 'border-emerald-600 text-emerald-700'
                : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            <Target className="w-4 h-4" />
            Passing Package (35+ Marks)
          </button>
          <button
            onClick={() => setActiveTab('distinction')}
            className={`px-4 py-2.5 text-xs font-semibold border-b-2 transition-all flex items-center gap-2 whitespace-nowrap cursor-pointer ${
              activeTab === 'distinction'
                ? 'border-amber-600 text-amber-700'
                : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            <Trophy className="w-4 h-4" />
            Distinction Package (85–95+ Marks)
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-6 text-xs text-slate-700 bg-white">
          {activeTab === 'blueprint' && (
            <div className="space-y-4">
              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="font-semibold text-slate-900">Total Marks: </span>
                  <span className="font-mono text-indigo-700 font-semibold tabular-nums">100 Marks</span>
                  <span className="mx-2 text-slate-300">|</span>
                  <span className="font-semibold text-slate-900">Passing Cutoff: </span>
                  <span className="font-mono text-emerald-700 font-semibold tabular-nums">35 Marks in SEE (50% CIE + 50% SEE)</span>
                </div>
                <div className="text-slate-500 text-[11px]">
                  Five Modules · One full question per module
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
                {VTU_EXAM_BLUEPRINT.moduleChoices.map((m) => {
                  const moduleData = currentSubject.modules.find((mod) => mod.moduleNumber === m.module);
                  return (
                    <div
                      key={m.module}
                      className="p-3.5 rounded-xl bg-slate-50/70 border border-slate-200 flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center justify-between mb-1.5">
                          <span className="font-bold text-indigo-700">Module {m.module}</span>
                          <span className="text-[11px] text-slate-500 font-mono tabular-nums">20 M</span>
                        </div>
                        <h4 className="text-[11px] font-semibold text-slate-900 line-clamp-2 mb-2">
                          {moduleData?.title || `Module ${m.module}`}
                        </h4>
                        <div className="p-2 rounded-lg bg-white border border-slate-200 text-center font-mono text-slate-800 text-[11px] font-semibold mb-2">
                          {m.questions[0]} <span className="text-amber-600">OR</span> {m.questions[1]}
                        </div>
                        <p className="text-[10px] text-slate-600 leading-tight">
                          Answer complete question. Mixing sub-parts from both questions is rejected by VTU evaluators.
                        </p>
                      </div>

                      <button
                        onClick={() => {
                          onSelectPrompt(
                            `Explain the optimal question choice strategy for ${currentSubject.code} Module ${m.module} (${moduleData?.title}). Which topics are easiest to score full 20 marks?`
                          );
                          onClose();
                        }}
                        className="mt-3 w-full py-1.5 px-2 rounded-lg bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 text-indigo-800 text-[11px] font-semibold flex items-center justify-center gap-1 transition-colors cursor-pointer"
                      >
                        Choice Advice
                        <ArrowRight className="w-3 h-3" />
                      </button>
                    </div>
                  );
                })}
              </div>

              <div className="p-4 rounded-xl bg-indigo-50/70 border border-indigo-200 space-y-2">
                <h4 className="font-semibold text-indigo-900 text-xs flex items-center gap-1.5">
                  <HelpCircle className="w-4 h-4 text-indigo-600" />
                  VTU Valuation Scheme & Step-Marking Guidelines
                </h4>
                <p className="text-[11px] text-slate-700 leading-relaxed">
                  Evaluators are provided a formal VTU Model Scheme with line-item marks. For derivations and algorithms,
                  marks are partitioned into Statement/Definition (2M), Core Equation/Loop logic (4M), Trace/Table/Diagram (3M),
                  and Final Result/Complexity (1M). Writing clean step headers guarantees partial marks even if arithmetic is incorrect.
                </p>
              </div>
            </div>
          )}

          {activeTab === 'passing' && (
            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200">
                <div className="flex items-center gap-2 text-emerald-900 font-bold text-sm mb-1">
                  <Target className="w-4 h-4 text-emerald-600" />
                  <span>35+ Guaranteed Passing Strategy for {currentSubject.code}</span>
                </div>
                <p className="text-slate-700 text-xs leading-relaxed">
                  VTU engineering passing criteria requires 35 marks in the SEE theory examination. Do not attempt all 5 modules superficially. Master 3 selected modules with high repetition!
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {VTU_EXAM_BLUEPRINT.passingRoadmapStrategy.map((step, idx) => (
                  <div key={idx} className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
                    <div className="flex items-center gap-2 text-emerald-800 font-semibold text-xs">
                      <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>{step.step}</span>
                    </div>
                    <p className="text-slate-700 text-[11px] leading-relaxed">{step.detail}</p>
                  </div>
                ))}
              </div>

              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                <h4 className="font-semibold text-slate-900 text-xs">
                  Highest-Yield Passing Derivations in {currentSubject.code}:
                </h4>
                <div className="space-y-2">
                  {currentSubject.modules.slice(0, 3).map((m) => (
                    <div key={m.moduleNumber} className="flex items-start justify-between gap-3 p-3 rounded-lg bg-white border border-slate-200">
                      <div>
                        <span className="font-semibold text-indigo-700 text-[11px]">Module {m.moduleNumber}: </span>
                        <span className="text-slate-700 text-[11px]">{m.passingPackagePriority}</span>
                      </div>
                      <button
                        onClick={() => {
                          onSelectPrompt(
                            `Generate a step-by-step Passing Package model answer for ${currentSubject.code} Module ${m.moduleNumber}: "${m.passingPackagePriority}". Include complete VTU marks breakdown and examiner pitfalls.`
                          );
                          onClose();
                        }}
                        className="shrink-0 px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-semibold transition-colors cursor-pointer"
                      >
                        Solve Now
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'distinction' && (
            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-amber-50 border border-amber-200">
                <div className="flex items-center gap-2 text-amber-900 font-bold text-sm mb-1">
                  <Trophy className="w-4 h-4 text-amber-600" />
                  <span>Distinction Package (85–95+ Marks, 'S' / 'O' Grade)</span>
                </div>
                <p className="text-slate-700 text-xs leading-relaxed">
                  To achieve distinction, you must solve edge cases, complex numericals, and boundary conditions that weed out 90% of students.
                </p>
              </div>

              <div className="space-y-3">
                {VTU_EXAM_BLUEPRINT.distinctionRoadmapStrategy.map((step, idx) => (
                  <div key={idx} className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
                    <div className="flex items-center gap-2 text-amber-800 font-semibold text-xs">
                      <Trophy className="w-4 h-4 text-amber-600 shrink-0" />
                      <span>{step.step}</span>
                    </div>
                    <p className="text-slate-700 text-[11px] leading-relaxed">{step.detail}</p>
                  </div>
                ))}
              </div>

              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                <h4 className="font-semibold text-slate-900 text-xs">
                  Distinction Boundary Questions in {currentSubject.code}:
                </h4>
                <div className="space-y-2">
                  {currentSubject.modules.map((m) => (
                    <div key={m.moduleNumber} className="flex items-start justify-between gap-3 p-3 rounded-lg bg-white border border-slate-200">
                      <div>
                        <span className="font-semibold text-amber-800 text-[11px]">Module {m.moduleNumber}: </span>
                        <span className="text-slate-700 text-[11px]">{m.distinctionEdgeCases}</span>
                      </div>
                      <button
                        onClick={() => {
                          onSelectPrompt(
                            `Provide a comprehensive Distinction-level solution with mathematical proof, boundary conditions, and 10-mark VTU rubric for ${currentSubject.code} Module ${m.moduleNumber}: "${m.distinctionEdgeCases}".`
                          );
                          onClose();
                        }}
                        className="shrink-0 px-2.5 py-1 rounded-lg bg-amber-600 hover:bg-amber-700 text-white text-[11px] font-semibold transition-colors cursor-pointer"
                      >
                        Deep Dive
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-3 border-t border-slate-200 bg-slate-50 flex items-center justify-between text-xs text-slate-600">
          <span>VTU Academic Regulations 2022 / 2021 Scheme</span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-lg bg-white border border-slate-200 hover:bg-slate-100 text-slate-800 font-semibold transition-colors cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
