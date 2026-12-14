import React, { useState, useRef, useEffect } from 'react';
import {
  Menu,
  Send,
  Loader2,
  Sparkles,
  BookOpen,
  Copy,
  Check,
  RotateCcw,
  Printer,
  Layers,
  FileText,
  HelpCircle,
  LayoutDashboard,
  MessageSquare,
  GitBranch,
  Image as ImageIcon,
  Maximize2,
  X,
} from 'lucide-react';
import { VTUSubject } from '../data/vtuData';
import { AskQuestionOptions, ResourceTab } from './ResourceDrawer';
import { AcademicDashboard } from './AcademicDashboard';
import { ChatMessage, PrepMode, QueryMode, VTUScheme } from '../types';
import { FormattedAcademicContent } from '../utils/formatUtils';
import { ConceptVisual, getRelevantConceptVisual } from '../utils/visualHelpers';

interface ChatAreaProps {
  currentSubject: VTUSubject;
  onSelectSubject: (subject: VTUSubject) => void;
  selectedModule: number | 'all';
  onSelectModule: (mod: number | 'all') => void;
  prepMode: PrepMode;
  queryMode: QueryMode;
  onSelectQueryMode: (mode: QueryMode) => void;
  scheme: VTUScheme;
  messages: ChatMessage[];
  sessionsCount: number;
  isLoading: boolean;
  showDashboard: boolean;
  onSetShowDashboard: (show: boolean) => void;
  onSendMessage: (text: string, options?: AskQuestionOptions) => void;
  onClearChat: () => void;
  onOpenResources: (tab?: ResourceTab) => void;
  onOpenBlueprint: () => void;
  onToggleSidebarMobile: () => void;
  customNotes: string;
}

export const ChatArea: React.FC<ChatAreaProps> = ({
  currentSubject,
  onSelectSubject,
  selectedModule,
  onSelectModule,
  prepMode,
  queryMode,
  onSelectQueryMode,
  scheme,
  messages,
  sessionsCount,
  isLoading,
  showDashboard,
  onSetShowDashboard,
  onSendMessage,
  onClearChat,
  onOpenResources,
  onOpenBlueprint,
  onToggleSidebarMobile,
  customNotes,
}) => {
  const [inputText, setInputText] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [expandedVisual, setExpandedVisual] = useState<ConceptVisual | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const showingDashboardView = showDashboard || messages.length === 0;

  useEffect(() => {
    if (!showingDashboardView) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isLoading, showingDashboardView]);

  const handleCopyMessage = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!inputText.trim() || isLoading) return;
    onSendMessage(inputText);
    setInputText('');
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  const handleInputResize = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setInputText(e.target.value);
    e.target.style.height = 'auto';
    e.target.style.height = `${Math.min(e.target.scrollHeight, 160)}px`;
  };

  const quickFollowUps = [
    {
      label: 'Step Flowchart',
      prompt: 'Draw a clear step-by-step Mermaid flowchart for solving or applying this exact topic.',
    },
    {
      label: 'Topic Diagram',
      prompt: 'Draw a topic-specific Mermaid diagram (sequence, state transition, architecture, or tree) illustrating only this exact concept.',
    },
    {
      label: 'Explain Simpler',
      prompt: 'Re-explain that in simpler, easy-to-remember terms with a concrete VTU textbook example.',
    },
    {
      label: '10-Mark Exam Answer',
      prompt: 'Format this into a full 10-mark VTU SEE exam answer with marks breakdown and topic flowchart.',
    },
  ];

  return (
    <div className="flex-1 flex flex-col h-full bg-slate-50 overflow-hidden">
      {/* Top Header Bar */}
      <header className="h-14 border-b border-slate-200 bg-white/95 backdrop-blur-md px-4 flex items-center justify-between gap-4 shrink-0 z-10">
        <div className="flex items-center gap-3 min-w-0">
          <button
            onClick={onToggleSidebarMobile}
            className="md:hidden p-1.5 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100 cursor-pointer shrink-0"
            aria-label="Open menu"
          >
            <Menu className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-2 text-xs min-w-0">
            <span className="font-bold text-slate-950 font-mono whitespace-nowrap shrink-0">
              {currentSubject.code}
            </span>
            <span className="hidden sm:inline text-slate-700 font-medium truncate max-w-[220px]">
              {currentSubject.name}
            </span>
            <span aria-hidden="true" className="text-slate-300">·</span>
            <span className="text-[11px] font-semibold text-indigo-700 whitespace-nowrap shrink-0">
              {selectedModule === 'all' ? 'All 5 Modules' : `Module ${selectedModule}`}
            </span>
          </div>
        </div>

        {/* Right Header Actions */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          {messages.length > 0 && (
            <div className="inline-flex items-center p-0.5 rounded-lg bg-slate-100 border border-slate-200 text-[11px] mr-1">
              <button
                onClick={() => onSetShowDashboard(true)}
                className={`px-2.5 py-1 rounded-md font-semibold flex items-center gap-1 transition-all cursor-pointer whitespace-nowrap ${
                  showingDashboardView
                    ? 'bg-white text-slate-950 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <LayoutDashboard className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Home</span>
              </button>
              <button
                onClick={() => onSetShowDashboard(false)}
                className={`px-2.5 py-1 rounded-md font-semibold flex items-center gap-1 transition-all cursor-pointer whitespace-nowrap ${
                  !showingDashboardView
                    ? 'bg-white text-indigo-700 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Answers ({messages.length})</span>
              </button>
            </div>
          )}

          <button
            onClick={() => onOpenResources('doubt')}
            className="py-1.5 px-3 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <HelpCircle className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Ask a Doubt</span>
          </button>

          <button
            onClick={() => onOpenResources('modules')}
            className="py-1.5 px-3 rounded-lg bg-white hover:bg-slate-100 border border-slate-200 text-slate-800 text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <BookOpen className="w-3.5 h-3.5 text-indigo-600" />
            <span className="hidden sm:inline">Study Library</span>
          </button>

          <button
            onClick={onOpenBlueprint}
            className="hidden md:flex py-1.5 px-3 rounded-lg bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 text-xs font-semibold items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            title="100-Mark Choice Blueprint"
          >
            <Layers className="w-3.5 h-3.5 text-indigo-600" />
            <span>Blueprint</span>
          </button>

          {messages.length > 0 && !showingDashboardView && (
            <>
              <button
                onClick={() => window.print()}
                className="p-1.5 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer"
                title="Print Answers"
              >
                <Printer className="w-4 h-4" />
              </button>

              <button
                onClick={onClearChat}
                className="p-1.5 rounded-lg text-slate-500 hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
                title="Start Fresh"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </>
          )}
        </div>
      </header>

      {/* Main Scroll Container: Decorative Dashboard OR Chat Thread */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">
        {showingDashboardView ? (
          <AcademicDashboard
            currentSubject={currentSubject}
            onSelectSubject={onSelectSubject}
            selectedModule={selectedModule}
            onSelectModule={onSelectModule}
            prepMode={prepMode}
            queryMode={queryMode}
            onSelectQueryMode={onSelectQueryMode}
            scheme={scheme}
            customNotes={customNotes}
            sessionsCount={sessionsCount}
            onSendMessage={onSendMessage}
            onOpenResources={onOpenResources}
            onOpenBlueprint={onOpenBlueprint}
          />
        ) : (
          /* Message Thread */
          <div className="max-w-3xl mx-auto space-y-6">
            {messages.map((msg, msgIdx) => {
              const precedingUserMsg =
                msg.sender === 'assistant'
                  ? [...messages.slice(0, msgIdx)].reverse().find((m) => m.sender === 'user')?.text
                  : undefined;

              const matchedVisual =
                msg.sender === 'assistant'
                  ? getRelevantConceptVisual(
                      msg.subjectId || currentSubject.code,
                      msg.moduleId ?? selectedModule,
                      msg.text,
                      precedingUserMsg
                    )
                  : null;

              const visualFailKey = `${msg.id}-${matchedVisual?.id}`;

              return (
                <div
                  key={msg.id}
                  className={`flex gap-3 sm:gap-4 ${
                    msg.sender === 'user' ? 'justify-end' : 'justify-start'
                  }`}
                >
                  {msg.sender === 'assistant' && (
                    <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-indigo-600 to-violet-600 flex items-center justify-center text-white shrink-0 shadow-xs">
                      <Sparkles className="w-4 h-4" />
                    </div>
                  )}

                  <div
                    className={`max-w-[90%] sm:max-w-[84%] rounded-2xl px-4 py-3.5 ${
                      msg.sender === 'user'
                        ? 'bg-indigo-600 text-white rounded-tr-xs shadow-xs'
                        : 'bg-white border border-slate-200 text-slate-800 rounded-tl-xs shadow-xs'
                    }`}
                  >
                    {msg.sender === 'assistant' ? (
                      <div className="space-y-3">
                        <div className="flex items-center justify-between border-b border-slate-100 pb-2 text-[11px] text-slate-500">
                          <span
                            className={`font-semibold flex items-center gap-1.5 ${
                              msg.queryMode === 'doubt' ? 'text-emerald-700' : 'text-indigo-700'
                            }`}
                          >
                            {msg.queryMode === 'doubt'
                              ? 'Textbook-Referred Doubt Answer'
                              : 'VTU Step-by-Step Answer'}
                          </span>
                          <div className="flex items-center gap-1.5">
                            <button
                              onClick={() => handleCopyMessage(msg.id, msg.text)}
                              className="px-2 py-1 rounded hover:bg-slate-100 text-slate-600 hover:text-slate-900 flex items-center gap-1 transition-colors cursor-pointer"
                              title="Copy answer"
                            >
                              {copiedId === msg.id ? (
                                <>
                                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                                  <span className="text-emerald-700 font-medium">Copied</span>
                                </>
                              ) : (
                                <>
                                  <Copy className="w-3.5 h-3.5" />
                                  <span>Copy</span>
                                </>
                              )}
                            </button>
                          </div>
                        </div>

                        {/* Relevant Concept Illustration Image */}
                        {matchedVisual && (
                          <div className="rounded-xl border border-slate-200 bg-slate-50/60 overflow-hidden">
                            <div className="flex items-center justify-between px-3 py-2 border-b border-slate-200/80 bg-white">
                              <div className="flex items-center gap-2 min-w-0">
                                <ImageIcon className="w-3.5 h-3.5 text-indigo-600 shrink-0" />
                                <span className="text-[11px] font-bold text-slate-900 truncate">
                                  {matchedVisual.title}
                                </span>
                              </div>
                              <button
                                type="button"
                                onClick={() => setExpandedVisual(matchedVisual)}
                                className="px-2 py-0.5 rounded-md bg-slate-100 hover:bg-slate-200 text-slate-700 text-[10px] font-semibold flex items-center gap-1 transition-colors cursor-pointer shrink-0"
                              >
                                <Maximize2 className="w-3 h-3" />
                                <span>Enlarge</span>
                              </button>
                            </div>
                            <div
                              onClick={() => setExpandedVisual(matchedVisual)}
                              className="cursor-pointer bg-white"
                            >
                              {failedImages[visualFailKey] ? (
                                <div className="p-6 flex flex-col items-center justify-center text-center bg-slate-50 text-slate-600 gap-1.5">
                                  <BookOpen className="w-6 h-6 text-indigo-600" />
                                  <span className="text-xs font-semibold text-slate-900">
                                    {matchedVisual.title}
                                  </span>
                                  <span className="text-[11px] text-slate-500">
                                    {matchedVisual.reference}
                                  </span>
                                </div>
                              ) : (
                                <img
                                  src={matchedVisual.src}
                                  alt={matchedVisual.title}
                                  referrerPolicy="no-referrer"
                                  onError={() =>
                                    setFailedImages((prev) => ({ ...prev, [visualFailKey]: true }))
                                  }
                                  className="w-full max-h-56 object-contain bg-white p-2"
                                />
                              )}
                            </div>
                            <div className="px-3 py-2 border-t border-slate-200/80 bg-slate-50 flex flex-wrap items-center justify-between gap-2 text-[11px]">
                              <span className="text-slate-600">{matchedVisual.caption}</span>
                              <span className="font-mono text-indigo-700 font-semibold shrink-0">
                                {matchedVisual.reference}
                              </span>
                            </div>
                          </div>
                        )}

                        <FormattedAcademicContent content={msg.text} />
                      </div>
                    ) : (
                      <div className="space-y-1">
                        {msg.queryMode === 'doubt' && (
                          <div className="text-[10px] font-mono font-semibold text-emerald-100 flex items-center gap-1">
                            <HelpCircle className="w-3 h-3" />
                            <span>Textbook Doubt</span>
                          </div>
                        )}
                        <p className="text-xs sm:text-[13px] leading-relaxed whitespace-pre-wrap font-medium text-white">
                          {msg.text}
                        </p>
                      </div>
                    )}
                  </div>

                  {msg.sender === 'user' && (
                    <div className="w-8 h-8 rounded-xl bg-indigo-50 border border-indigo-200 flex items-center justify-center text-[10px] font-mono text-indigo-800 font-bold shrink-0">
                      USN
                    </div>
                  )}
                </div>
              );
            })}

            {isLoading && (
              <div className="flex gap-3 sm:gap-4 justify-start">
                <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-indigo-600 to-violet-600 flex items-center justify-center text-white shrink-0">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div className="bg-white border border-slate-200 rounded-2xl rounded-tl-xs px-4 py-3.5 text-xs text-slate-600 flex items-center gap-2.5 shadow-xs">
                  <Loader2 className="w-4 h-4 animate-spin text-indigo-600" />
                  <span>Preparing textbook-grounded answer & interactive flowchart...</span>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>
        )}
      </div>

      {/* Grounded Input Footer */}
      <footer className="p-3 sm:p-4 border-t border-slate-200 bg-white/95 backdrop-blur-md shrink-0">
        <div className="max-w-3xl mx-auto space-y-2">
          {/* Quick One-Tap Follow-Up Chips when in active chat */}
          {!showingDashboardView && messages.length > 0 && !isLoading && (
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
              <span className="text-[11px] font-semibold text-slate-500 whitespace-nowrap shrink-0 mr-1">
                Quick follow-up:
              </span>
              {quickFollowUps.map((chip, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => onSendMessage(chip.prompt)}
                  className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-indigo-50 border border-slate-200 hover:border-indigo-300 text-slate-700 hover:text-indigo-800 text-[11px] font-medium flex items-center gap-1 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  {idx === 0 && <GitBranch className="w-3 h-3 text-indigo-600" />}
                  <span>{chip.label}</span>
                </button>
              ))}
            </div>
          )}

          {/* Grounding Context Bar + Doubt Mode Toggle */}
          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-600 px-1">
            <div className="flex items-center gap-1.5 truncate">
              <span className="font-semibold text-slate-900">
                {queryMode === 'doubt' ? 'Doubt Mode:' : 'Subject:'}
              </span>
              <span className="text-indigo-700 font-mono truncate">
                {currentSubject.code} · {selectedModule === 'all' ? 'All 5 Modules' : `Module ${selectedModule}`}
                {currentSubject.code === 'BCS501' ? ' · 5 Textbooks' : ''}
              </span>
              {customNotes.trim() && (
                <span className="text-[11px] font-semibold text-emerald-700">
                  · Notes Active
                </span>
              )}
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => onSelectQueryMode(queryMode === 'doubt' ? 'exam' : 'doubt')}
                className={`px-2.5 py-1 rounded-lg border text-[11px] font-semibold flex items-center gap-1 transition-colors cursor-pointer whitespace-nowrap ${
                  queryMode === 'doubt'
                    ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
                    : 'bg-slate-50 border-slate-200 text-slate-700 hover:border-emerald-300 hover:text-emerald-800'
                }`}
                title="Toggle Textbook Doubt Mode"
              >
                <HelpCircle className="w-3.5 h-3.5" />
                <span>{queryMode === 'doubt' ? 'Doubt Mode: ON' : 'Doubt Mode'}</span>
              </button>
              <button
                type="button"
                onClick={() => onOpenResources('doubt')}
                className="text-emerald-700 hover:text-emerald-800 font-semibold transition-colors cursor-pointer whitespace-nowrap"
              >
                Guided Doubt
              </button>
              {currentSubject.code === 'BCS501' && (
                <button
                  type="button"
                  onClick={() => onOpenResources('textbooks')}
                  className="text-slate-600 hover:text-indigo-700 flex items-center gap-1 font-medium transition-colors cursor-pointer whitespace-nowrap"
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>PDFs</span>
                </button>
              )}
              <button
                type="button"
                onClick={() => onOpenResources('notes')}
                className="text-slate-600 hover:text-indigo-700 flex items-center gap-1 font-medium transition-colors cursor-pointer whitespace-nowrap"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>{customNotes.trim() ? 'Notes' : 'Add Notes'}</span>
              </button>
            </div>
          </div>

          {/* Input Box */}
          <form onSubmit={handleSubmit} className="relative">
            <textarea
              ref={textareaRef}
              value={inputText}
              onChange={handleInputResize}
              onKeyDown={handleKeyDown}
              placeholder={
                queryMode === 'doubt'
                  ? `Ask any textbook doubt for ${currentSubject.code} — includes textbook citation, visual diagram & flowchart...`
                  : `Ask any ${currentSubject.code} exam question, concept, or request a flowchart...`
              }
              rows={1}
              className={`w-full py-3 pl-4 pr-12 rounded-xl bg-slate-50 border focus:outline-none focus:bg-white text-xs sm:text-sm text-slate-900 placeholder-slate-400 resize-none max-h-40 leading-relaxed font-sans transition-colors ${
                queryMode === 'doubt'
                  ? 'border-emerald-300 hover:border-emerald-400 focus:border-emerald-600'
                  : 'border-slate-200 hover:border-slate-300 focus:border-indigo-500'
              }`}
            />
            <button
              type="submit"
              disabled={!inputText.trim() || isLoading}
              className={`absolute right-2.5 bottom-2.5 p-2 rounded-lg disabled:opacity-35 text-white transition-all cursor-pointer ${
                queryMode === 'doubt'
                  ? 'bg-emerald-600 hover:bg-emerald-700 disabled:hover:bg-emerald-600'
                  : 'bg-indigo-600 hover:bg-indigo-700 disabled:hover:bg-indigo-600'
              }`}
            >
              {isLoading ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Send className="w-4 h-4" />
              )}
            </button>
          </form>

          <p className="text-[11px] text-center text-slate-500">
            Strictly grounded in VTU 5th Semester syllabus & textbooks. Answers include step-by-step explanations, concept diagrams, and flowcharts.
          </p>
        </div>
      </footer>

      {/* Enlarged Visual Lightbox */}
      {expandedVisual && (
        <div
          onClick={() => setExpandedVisual(null)}
          className="fixed inset-0 z-50 bg-slate-900/45 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl max-h-[90vh] bg-white rounded-2xl border border-slate-200 shadow-2xl flex flex-col overflow-hidden"
          >
            <div className="px-5 py-3.5 border-b border-slate-200 bg-slate-50 flex items-center justify-between gap-4">
              <div>
                <h3 className="text-sm font-bold text-slate-950">{expandedVisual.title}</h3>
                <p className="text-[11px] text-slate-600">{expandedVisual.reference}</p>
              </div>
              <button
                type="button"
                onClick={() => setExpandedVisual(null)}
                className="p-1.5 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-200/70 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-4 overflow-auto bg-white flex justify-center">
              <img
                src={expandedVisual.src}
                alt={expandedVisual.title}
                referrerPolicy="no-referrer"
                className="max-w-full max-h-[68vh] object-contain rounded-lg"
              />
            </div>
            <div className="px-5 py-3 border-t border-slate-200 bg-slate-50 flex items-center justify-between gap-3 text-xs">
              <span className="text-slate-600">{expandedVisual.caption}</span>
              <button
                type="button"
                onClick={() => {
                  onSendMessage(expandedVisual.samplePrompt, { queryMode: 'doubt' });
                  setExpandedVisual(null);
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
