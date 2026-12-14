import React, { useState, useEffect } from 'react';
import { VTU_SUBJECTS, VTUSubject } from './data/vtuData';
import { ChatMessage, ChatSession, PrepMode, QueryMode, VTUScheme } from './types';
import { Sidebar } from './components/Sidebar';
import { ChatArea } from './components/ChatArea';
import { AskQuestionOptions, ResourceDrawer, ResourceTab } from './components/ResourceDrawer';
import { BlueprintModal } from './components/BlueprintModal';

export default function App() {
  const defaultBCS501 = VTU_SUBJECTS.find((s) => s.id === 'bcs501') || VTU_SUBJECTS[0];
  const [currentSubject, setCurrentSubject] = useState<VTUSubject>(defaultBCS501);
  const [selectedModule, setSelectedModule] = useState<number | 'all'>('all');
  const [prepMode, setPrepMode] = useState<PrepMode>('passing');
  const [queryMode, setQueryMode] = useState<QueryMode>('exam');
  const [scheme, setScheme] = useState<VTUScheme>('2022 Scheme');
  const [customNotes, setCustomNotes] = useState<string>('');
  const [showDashboard, setShowDashboard] = useState<boolean>(true);

  // Chat sessions state
  const [sessions, setSessions] = useState<ChatSession[]>(() => {
    const saved = localStorage.getItem('vtuground_sessions_v5');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        // fallback
      }
    }
    const initialId = 'session-1';
    return [
      {
        id: initialId,
        title: 'BCS501 - Textbooks Grounded Q&A',
        subjectId: 'bcs501',
        moduleId: 'all',
        scheme: '2022 Scheme',
        prepMode: 'passing',
        messages: [],
        createdAt: Date.now(),
        updatedAt: Date.now(),
      },
    ];
  });

  const [currentSessionId, setCurrentSessionId] = useState<string>(
    sessions[0]?.id || 'session-1'
  );
  const [isLoading, setIsLoading] = useState(false);

  // Modals & Panels
  const [isBlueprintOpen, setIsBlueprintOpen] = useState(false);
  const [isResourcesOpen, setIsResourcesOpen] = useState(false);
  const [resourceDefaultTab, setResourceDefaultTab] = useState<ResourceTab>('modules');
  const [isSidebarOpenMobile, setIsSidebarOpenMobile] = useState(false);

  // Persist sessions
  useEffect(() => {
    localStorage.setItem('vtuground_sessions_v5', JSON.stringify(sessions));
  }, [sessions]);

  // Current session messages
  const activeSession = sessions.find((s) => s.id === currentSessionId) || sessions[0];
  const messages = activeSession ? activeSession.messages : [];

  // Keyboard shortcut Ctrl+K / Cmd+K for new chat
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        handleNewChat();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentSubject, selectedModule, scheme, prepMode]);

  const handleNewChat = () => {
    const newId = `session-${Date.now()}`;
    const newSession: ChatSession = {
      id: newId,
      title: `${currentSubject.code} ${selectedModule === 'all' ? 'All Modules' : `Mod ${selectedModule}`}`,
      subjectId: currentSubject.id,
      moduleId: selectedModule,
      scheme,
      prepMode,
      messages: [],
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };

    setSessions((prev) => [newSession, ...prev]);
    setCurrentSessionId(newId);
    setShowDashboard(true);
  };

  const handleDeleteSession = (id: string) => {
    setSessions((prev) => {
      const filtered = prev.filter((s) => s.id !== id);
      if (filtered.length === 0) {
        const fallbackId = `session-${Date.now()}`;
        return [
          {
            id: fallbackId,
            title: `${currentSubject.code} New Query`,
            subjectId: currentSubject.id,
            moduleId: selectedModule,
            scheme,
            prepMode,
            messages: [],
            createdAt: Date.now(),
            updatedAt: Date.now(),
          },
        ];
      }
      return filtered;
    });

    if (currentSessionId === id) {
      const remaining = sessions.filter((s) => s.id !== id);
      if (remaining.length > 0) {
        setCurrentSessionId(remaining[0].id);
      }
    }
  };

  const handleClearChat = () => {
    setSessions((prev) =>
      prev.map((s) => (s.id === currentSessionId ? { ...s, messages: [] } : s))
    );
    setShowDashboard(true);
  };

  const handleSendMessage = async (text: string, options?: AskQuestionOptions) => {
    if (!text.trim() || isLoading) return;

    const effectiveQueryMode: QueryMode = options?.queryMode || queryMode;
    const effectiveModule: number | 'all' =
      options?.moduleOverride !== undefined ? options.moduleOverride : selectedModule;
    const effectiveDoubtCategory = options?.doubtCategory;

    if (options?.queryMode) {
      setQueryMode(options.queryMode);
    }
    if (options?.moduleOverride !== undefined) {
      setSelectedModule(options.moduleOverride);
    }

    setShowDashboard(false);

    const userMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      sender: 'user',
      text,
      timestamp: Date.now(),
      subjectId: currentSubject.id,
      moduleId: effectiveModule,
      queryMode: effectiveQueryMode,
      doubtCategory: effectiveDoubtCategory,
    };

    const updatedMessages = [...messages, userMsg];
    let newTitle = activeSession.title;
    if (messages.length === 0) {
      newTitle = text.slice(0, 36) + (text.length > 36 ? '...' : '');
    }

    setSessions((prev) =>
      prev.map((s) =>
        s.id === currentSessionId
          ? {
              ...s,
              title: newTitle,
              messages: updatedMessages,
              updatedAt: Date.now(),
            }
          : s
      )
    );

    setIsLoading(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: updatedMessages,
          subjectId: currentSubject.code,
          subjectName: currentSubject.name,
          moduleId: effectiveModule,
          examScheme: scheme,
          targetMode: prepMode,
          queryMode: effectiveQueryMode,
          doubtCategory: effectiveDoubtCategory,
          customNotes,
        }),
      });

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.error || 'Server returned an error generating response.');
      }

      const data = await res.json();
      const assistantReply: ChatMessage = {
        id: `msg-${Date.now() + 1}`,
        sender: 'assistant',
        text: data.text,
        timestamp: Date.now(),
        subjectId: currentSubject.id,
        moduleId: effectiveModule,
        queryMode: effectiveQueryMode,
      };

      setSessions((prev) =>
        prev.map((s) =>
          s.id === currentSessionId
            ? {
                ...s,
                messages: [...s.messages, assistantReply],
                updatedAt: Date.now(),
              }
            : s
        )
      );
    } catch (error: any) {
      const errorMsg: ChatMessage = {
        id: `msg-err-${Date.now()}`,
        sender: 'assistant',
        text: `⚠️ **VTU Grounding Error**: ${error.message || 'Could not connect to the academic engine.'}\n\nPlease check your question or verify that the topic pertains to the VTU syllabus.`,
        timestamp: Date.now(),
      };

      setSessions((prev) =>
        prev.map((s) =>
          s.id === currentSessionId
            ? {
                ...s,
                messages: [...s.messages, errorMsg],
                updatedAt: Date.now(),
              }
            : s
        )
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleOpenResourcesTab = (tab?: ResourceTab) => {
    if (tab) setResourceDefaultTab(tab);
    setIsResourcesOpen(true);
  };

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-slate-50 font-sans text-slate-900">
      {/* Sidebar */}
      <Sidebar
        currentSubject={currentSubject}
        onSelectSubject={(sub) => {
          setCurrentSubject(sub);
          setSelectedModule('all');
        }}
        selectedModule={selectedModule}
        onSelectModule={setSelectedModule}
        prepMode={prepMode}
        onSelectPrepMode={setPrepMode}
        scheme={scheme}
        onSelectScheme={setScheme}
        sessions={sessions}
        currentSessionId={currentSessionId}
        onSelectSession={(id) => {
          setCurrentSessionId(id);
          const target = sessions.find((s) => s.id === id);
          setShowDashboard(!target || target.messages.length === 0);
        }}
        onNewChat={handleNewChat}
        onDeleteSession={handleDeleteSession}
        onOpenBlueprint={() => setIsBlueprintOpen(true)}
        onOpenResources={handleOpenResourcesTab}
        showDashboard={showDashboard || messages.length === 0}
        onShowDashboard={() => setShowDashboard(true)}
        isOpenMobile={isSidebarOpenMobile}
        onToggleMobile={() => setIsSidebarOpenMobile((prev) => !prev)}
      />

      {/* Main Chat & Dashboard Workstation */}
      <ChatArea
        currentSubject={currentSubject}
        onSelectSubject={(sub) => {
          setCurrentSubject(sub);
          setSelectedModule('all');
        }}
        selectedModule={selectedModule}
        onSelectModule={setSelectedModule}
        prepMode={prepMode}
        queryMode={queryMode}
        onSelectQueryMode={setQueryMode}
        scheme={scheme}
        messages={messages}
        sessionsCount={sessions.length}
        isLoading={isLoading}
        showDashboard={showDashboard}
        onSetShowDashboard={setShowDashboard}
        onSendMessage={handleSendMessage}
        onClearChat={handleClearChat}
        onOpenResources={handleOpenResourcesTab}
        onOpenBlueprint={() => setIsBlueprintOpen(true)}
        onToggleSidebarMobile={() => setIsSidebarOpenMobile(true)}
        customNotes={customNotes}
      />

      {/* Slide-over Resource Library Drawer */}
      <ResourceDrawer
        isOpen={isResourcesOpen}
        onClose={() => setIsResourcesOpen(false)}
        subject={currentSubject}
        selectedModule={selectedModule}
        onSelectModule={setSelectedModule}
        onAskQuestion={(prompt, options) => {
          handleSendMessage(prompt, options);
          setIsResourcesOpen(false);
        }}
        customNotes={customNotes}
        setCustomNotes={setCustomNotes}
        activeTabDefault={resourceDefaultTab}
      />

      {/* Blueprint & 100-Mark Choice Mapping Modal */}
      <BlueprintModal
        isOpen={isBlueprintOpen}
        onClose={() => setIsBlueprintOpen(false)}
        currentSubject={currentSubject}
        onSelectPrompt={(prompt) => {
          handleSendMessage(prompt);
          setIsBlueprintOpen(false);
        }}
      />
    </div>
  );
}
