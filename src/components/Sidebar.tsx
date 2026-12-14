import React from 'react';
import {
  Plus,
  MessageSquare,
  BookOpen,
  Layers,
  Sparkles,
  Target,
  Trophy,
  Trash2,
  GraduationCap,
  ChevronDown,
  FileText,
  FileQuestion,
  FileCheck,
  HelpCircle,
  LayoutDashboard,
  X
} from 'lucide-react';
import { VTU_SUBJECTS, VTUSubject } from '../data/vtuData';
import { ResourceTab } from './ResourceDrawer';
import { ChatSession, PrepMode, VTUScheme } from '../types';

interface SidebarProps {
  currentSubject: VTUSubject;
  onSelectSubject: (subject: VTUSubject) => void;
  selectedModule: number | 'all';
  onSelectModule: (mod: number | 'all') => void;
  prepMode: PrepMode;
  onSelectPrepMode: (mode: PrepMode) => void;
  scheme: VTUScheme;
  onSelectScheme: (scheme: VTUScheme) => void;
  sessions: ChatSession[];
  currentSessionId: string;
  onSelectSession: (id: string) => void;
  onNewChat: () => void;
  onDeleteSession: (id: string) => void;
  onOpenBlueprint: () => void;
  onOpenResources: (tab?: ResourceTab) => void;
  showDashboard: boolean;
  onShowDashboard: () => void;
  isOpenMobile: boolean;
  onToggleMobile: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  currentSubject,
  onSelectSubject,
  selectedModule,
  onSelectModule,
  prepMode,
  onSelectPrepMode,
  sessions,
  currentSessionId,
  onSelectSession,
  onNewChat,
  onDeleteSession,
  onOpenBlueprint,
  onOpenResources,
  showDashboard,
  onShowDashboard,
  isOpenMobile,
  onToggleMobile,
}) => {
  return (
    <>
      {/* Mobile Backdrop */}
      {isOpenMobile && (
        <div
          onClick={onToggleMobile}
          className="fixed inset-0 z-30 bg-slate-900/30 backdrop-blur-xs md:hidden"
        />
      )}

      {/* Main Sidebar Container */}
      <aside
        className={`fixed md:static inset-y-0 left-0 z-30 w-72 sm:w-80 bg-white border-r border-slate-200 flex flex-col transition-transform duration-300 ease-in-out ${
          isOpenMobile ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        }`}
      >
        {/* Brand Header */}
        <div className="p-4 border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-600 to-violet-600 flex items-center justify-center text-white shadow-xs">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-extrabold text-sm text-slate-950 tracking-tight">VTUGround</span>
              </div>
              <p className="text-[11px] text-slate-500 font-medium">VTU Academic Assistant</p>
            </div>
          </div>
          <button
            onClick={onToggleMobile}
            className="md:hidden p-1.5 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Primary Navigation Buttons */}
        <div className="p-3 space-y-2">
          <button
            onClick={() => {
              onNewChat();
              if (isOpenMobile) onToggleMobile();
            }}
            className="w-full py-2.5 px-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 active:scale-[0.99] text-white text-xs font-semibold flex items-center justify-between shadow-xs transition-all cursor-pointer"
          >
            <div className="flex items-center gap-2">
              <Plus className="w-4 h-4" />
              <span>New Academic Query</span>
            </div>
            <span className="text-[10px] font-mono bg-indigo-700/80 px-1.5 py-0.5 rounded text-indigo-100">
              Ctrl+K
            </span>
          </button>

          <button
            onClick={() => {
              onShowDashboard();
              if (isOpenMobile) onToggleMobile();
            }}
            className={`w-full py-2 px-3 rounded-xl border text-xs font-semibold flex items-center gap-2 transition-colors cursor-pointer ${
              showDashboard
                ? 'bg-indigo-50 border-indigo-200 text-indigo-800'
                : 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-700'
            }`}
          >
            <LayoutDashboard className={`w-4 h-4 ${showDashboard ? 'text-indigo-600' : 'text-slate-500'}`} />
            <span>Academic Dashboard</span>
          </button>
        </div>

        {/* Subject & Module Controls */}
        <div className="px-3 pb-3 space-y-2.5 border-b border-slate-200">
          <div>
            <label className="text-[11px] font-semibold text-slate-600 block mb-1">
              Active VTU Subject
            </label>
            <div className="relative">
              <select
                value={currentSubject.id}
                onChange={(e) => {
                  const sub = VTU_SUBJECTS.find((s) => s.id === e.target.value);
                  if (sub) onSelectSubject(sub);
                }}
                className="w-full appearance-none py-2 pl-3 pr-8 rounded-xl bg-slate-50 border border-slate-200 hover:border-slate-300 text-slate-900 text-xs font-medium focus:outline-none focus:border-indigo-500 cursor-pointer"
              >
                {VTU_SUBJECTS.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.code} - {s.name}
                  </option>
                ))}
              </select>
              <ChevronDown className="w-4 h-4 text-slate-500 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
          </div>

          {/* Module Selector Bar */}
          <div>
            <div className="flex justify-between items-center mb-1">
              <label className="text-[11px] font-semibold text-slate-600">
                Module Grounding
              </label>
              <span className="text-[11px] text-indigo-700 font-mono font-semibold">
                {selectedModule === 'all' ? 'All 5 Modules' : `Module ${selectedModule}`}
              </span>
            </div>
            <div className="grid grid-cols-6 gap-1 p-1 bg-slate-100 rounded-xl border border-slate-200 text-[11px] font-semibold">
              <button
                onClick={() => onSelectModule('all')}
                className={`py-1 rounded-lg text-center transition-all cursor-pointer ${
                  selectedModule === 'all'
                    ? 'bg-white text-indigo-700 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                All
              </button>
              {[1, 2, 3, 4, 5].map((m) => (
                <button
                  key={m}
                  onClick={() => onSelectModule(m)}
                  className={`py-1 rounded-lg text-center transition-all cursor-pointer ${
                    selectedModule === m
                      ? 'bg-white text-indigo-700 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  M{m}
                </button>
              ))}
            </div>
          </div>

          {/* Target Prep Mode Switcher */}
          <div>
            <label className="text-[11px] font-semibold text-slate-600 block mb-1">
              Target Mode
            </label>
            <div className="grid grid-cols-2 gap-1 p-1 bg-slate-100 rounded-xl border border-slate-200 text-[11px] font-medium">
              <button
                onClick={() => onSelectPrepMode('passing')}
                className={`py-1.5 px-2 rounded-lg flex items-center justify-center gap-1.5 transition-all cursor-pointer whitespace-nowrap ${
                  prepMode === 'passing'
                    ? 'bg-white border border-emerald-200 text-emerald-800 font-semibold shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Target className="w-3.5 h-3.5 text-emerald-600" />
                <span>Passing (35+)</span>
              </button>
              <button
                onClick={() => onSelectPrepMode('distinction')}
                className={`py-1.5 px-2 rounded-lg flex items-center justify-center gap-1.5 transition-all cursor-pointer whitespace-nowrap ${
                  prepMode === 'distinction'
                    ? 'bg-white border border-amber-200 text-amber-800 font-semibold shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Trophy className="w-3.5 h-3.5 text-amber-600" />
                <span>Distinction (85+)</span>
              </button>
            </div>
          </div>
        </div>

        {/* Quick VTU Power Tools */}
        <div className="p-3 border-b border-slate-200 space-y-0.5">
          <span className="text-[11px] font-semibold text-slate-500 block mb-1 px-1">
            Study Tools
          </span>
          <button
            onClick={() => onOpenResources('modules')}
            className="w-full py-1.5 px-2.5 rounded-lg text-slate-700 hover:text-slate-950 hover:bg-slate-100 text-xs font-medium flex items-center gap-2 transition-colors cursor-pointer text-left"
          >
            <BookOpen className="w-3.5 h-3.5 text-indigo-600 shrink-0" />
            <span className="truncate">5-Module Questions</span>
          </button>
          <button
            onClick={() => onOpenResources('textbooks')}
            className="w-full py-1.5 px-2.5 rounded-lg text-slate-700 hover:text-slate-950 hover:bg-slate-100 text-xs font-medium flex items-center justify-between gap-2 transition-colors cursor-pointer text-left"
          >
            <span className="flex items-center gap-2 truncate">
              <FileCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
              <span className="truncate">Textbooks (PDF)</span>
            </span>
            {currentSubject.code === 'BCS501' && (
              <span className="text-[10px] font-mono font-semibold text-emerald-700 shrink-0">5 PDFs</span>
            )}
          </button>
          <button
            onClick={() => onOpenResources('doubt')}
            className="w-full py-1.5 px-2.5 rounded-lg text-slate-700 hover:text-slate-950 hover:bg-slate-100 text-xs font-medium flex items-center justify-between gap-2 transition-colors cursor-pointer text-left"
          >
            <span className="flex items-center gap-2 truncate">
              <HelpCircle className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
              <span className="truncate">Ask a Doubt</span>
            </span>
            <span className="text-[10px] font-mono font-semibold text-emerald-700 shrink-0">Ref</span>
          </button>
          <button
            onClick={() => onOpenResources('pyq')}
            className="w-full py-1.5 px-2.5 rounded-lg text-slate-700 hover:text-slate-950 hover:bg-slate-100 text-xs font-medium flex items-center gap-2 transition-colors cursor-pointer text-left"
          >
            <FileText className="w-3.5 h-3.5 text-indigo-600 shrink-0" />
            <span className="truncate">Past Question Papers</span>
          </button>
          <button
            onClick={onOpenBlueprint}
            className="w-full py-1.5 px-2.5 rounded-lg text-slate-700 hover:text-slate-950 hover:bg-slate-100 text-xs font-medium flex items-center gap-2 transition-colors cursor-pointer text-left"
          >
            <Layers className="w-3.5 h-3.5 text-indigo-600 shrink-0" />
            <span className="truncate">Exam Blueprint</span>
          </button>
          <button
            onClick={() => onOpenResources('notes')}
            className="w-full py-1.5 px-2.5 rounded-lg text-slate-700 hover:text-slate-950 hover:bg-slate-100 text-xs font-medium flex items-center gap-2 transition-colors cursor-pointer text-left"
          >
            <Sparkles className="w-3.5 h-3.5 text-indigo-600 shrink-0" />
            <span className="truncate">Notes Helper</span>
          </button>
          <button
            onClick={() => onOpenResources('drill')}
            className="w-full py-1.5 px-2.5 rounded-lg text-slate-700 hover:text-slate-950 hover:bg-slate-100 text-xs font-medium flex items-center gap-2 transition-colors cursor-pointer text-left"
          >
            <FileQuestion className="w-3.5 h-3.5 text-indigo-600 shrink-0" />
            <span className="truncate">Practice Quiz</span>
          </button>
        </div>

        {/* Sessions / Chat History List */}
        <div className="flex-1 overflow-y-auto p-3 space-y-1">
          <span className="text-[11px] font-semibold text-slate-500 block mb-1 px-1">
            Recent Academic Queries
          </span>
          {sessions.length === 0 ? (
            <div className="p-3 text-center text-slate-500 text-xs">
              No previous queries. Click New Academic Query to begin.
            </div>
          ) : (
            sessions.map((session) => {
              const isActive = !showDashboard && session.id === currentSessionId;
              return (
                <div
                  key={session.id}
                  className={`group relative flex items-center justify-between rounded-xl px-2.5 py-2 text-xs transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-indigo-50 text-indigo-900 font-semibold border border-indigo-200'
                      : 'text-slate-700 hover:text-slate-950 hover:bg-slate-100/80 border border-transparent'
                  }`}
                  onClick={() => {
                    onSelectSession(session.id);
                    if (isOpenMobile) onToggleMobile();
                  }}
                >
                  <div className="flex items-center gap-2 truncate pr-6">
                    <MessageSquare className={`w-3.5 h-3.5 shrink-0 ${isActive ? 'text-indigo-600' : 'text-slate-400'}`} />
                    <span className="truncate">{session.title}</span>
                  </div>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onDeleteSession(session.id);
                    }}
                    className="opacity-0 group-hover:opacity-100 p-1 rounded hover:bg-slate-200 text-slate-500 hover:text-rose-600 transition-all cursor-pointer"
                    title="Delete session"
                  >
                    <Trash2 className="w-3 h-3" />
                  </button>
                </div>
              );
            })
          )}
        </div>

        {/* Footer: VTU Student Profile */}
        <div className="p-3 border-t border-slate-200 bg-slate-50 flex items-center justify-between text-xs">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-full bg-indigo-100 border border-indigo-200 flex items-center justify-center text-[10px] font-mono text-indigo-800 font-bold">
              USN
            </div>
            <div>
              <div className="text-[11px] font-bold text-slate-900 font-mono leading-none">
                1MS22CS042
              </div>
              <div className="text-[10px] text-slate-500 mt-0.5 leading-none">
                VTU 2022 Scheme · Sem 5
              </div>
            </div>
          </div>
          <span className="text-[10px] text-emerald-700 font-semibold">
            Grounded
          </span>
        </div>
      </aside>
    </>
  );
};
