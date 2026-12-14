import React, { useEffect, useId, useState } from 'react';
import mermaid from 'mermaid';
import { Code2, Download, GitBranch, Maximize2, X } from 'lucide-react';

let mermaidInitialized = false;

function ensureMermaidInit() {
  if (mermaidInitialized) return;
  mermaid.initialize({
    startOnLoad: false,
    securityLevel: 'loose',
    theme: 'base',
    themeVariables: {
      background: '#ffffff',
      primaryColor: '#EEF2FF',
      primaryTextColor: '#0F172A',
      primaryBorderColor: '#4F46E5',
      lineColor: '#475569',
      secondaryColor: '#ECFDF5',
      secondaryBorderColor: '#059669',
      secondaryTextColor: '#064E3B',
      tertiaryColor: '#F8FAFC',
      tertiaryBorderColor: '#CBD5E1',
      fontFamily: 'Plus Jakarta Sans, system-ui, sans-serif',
      fontSize: '13px',
    },
    flowchart: {
      useMaxWidth: true,
      htmlLabels: true,
      curve: 'basis',
    },
  });
  mermaidInitialized = true;
}

function detectDiagramTitle(code: string, fallbackTitle: string): string {
  const head = code.trim().split('\n')[0]?.toLowerCase() || '';
  if (head.startsWith('sequencediagram')) return 'Topic Sequence Diagram';
  if (head.startsWith('statediagram')) return 'State Transition Diagram';
  if (head.startsWith('classdiagram')) return 'Structure / Class Diagram';
  if (head.startsWith('xychart')) return 'Quantitative Topic Chart';
  if (head.startsWith('mindmap')) return 'Concept Map Diagram';
  if (head.startsWith('flowchart') || head.startsWith('graph')) return 'Topic Flowchart & Diagram';
  return fallbackTitle;
}

function sanitizeMermaidCode(raw: string): string {
  const trimmed = raw.trim();
  return trimmed
    .split('\n')
    .map((line) => {
      const stripped = line.replace(/\*\*/g, '');
      const trimmedLine = stripped.trim();

      if (
        trimmedLine.startsWith('sequenceDiagram') ||
        trimmedLine.startsWith('stateDiagram') ||
        trimmedLine.startsWith('classDef') ||
        trimmedLine.startsWith('style ')
      ) {
        return stripped;
      }

      // Quote square bracket labels: A[Text (Note)] -> A["Text (Note)"]
      let normalized = stripped.replace(/(\w+)\[([^\]"]+)\]/g, (_m, id, label) => {
        const cleanLabel = label.replace(/"/g, "'").trim();
        return `${id}["${cleanLabel}"]`;
      });

      // Quote diamond decision labels: D{Check? (Y/N)} -> D{"Check? (Y/N)"}
      normalized = normalized.replace(/(\w+)\{([^}"]+)\}/g, (_m, id, label) => {
        const cleanLabel = label.replace(/"/g, "'").trim();
        return `${id}{"${cleanLabel}"}`;
      });

      return normalized;
    })
    .join('\n');
}

function parseFallbackSteps(code: string): string[] {
  const lines = code
    .split('\n')
    .map((l) => l.trim())
    .filter(
      (l) =>
        l &&
        !l.startsWith('flowchart') &&
        !l.startsWith('graph') &&
        !l.startsWith('sequenceDiagram') &&
        !l.startsWith('stateDiagram') &&
        !l.startsWith('subgraph') &&
        l !== 'end'
    );

  const steps: string[] = [];
  for (const line of lines) {
    // Handle sequenceDiagram / stateDiagram arrows too
    if (line.includes('->>') || line.includes('-->') || line.includes(':')) {
      const cleaned = line
        .replace(/\["?([^\]"]+)"?\]/g, ' ($1)')
        .replace(/\{"?([^}"]+)"?\}/g, ' {$1}')
        .replace(/["`]/g, '')
        .trim();
      if (cleaned && !steps.includes(cleaned)) {
        steps.push(cleaned);
        continue;
      }
    }
    const labelMatches = [...line.matchAll(/\["?([^\]"]+)"?\]|\("?([^)"]+)"?\)|\{([^}]+)\}/g)];
    for (const m of labelMatches) {
      const txt = (m[1] || m[2] || m[3] || '').trim();
      if (txt && !steps.includes(txt)) {
        steps.push(txt);
      }
    }
  }
  return steps.slice(0, 12);
}

interface FlowchartCardProps {
  code: string;
  title?: string;
}

export const FlowchartCard: React.FC<FlowchartCardProps> = ({
  code,
  title = 'Topic Flowchart & Diagram',
}) => {
  const uniqueId = useId().replace(/:/g, '');
  const [svgMarkup, setSvgMarkup] = useState<string>('');
  const [renderFailed, setRenderFailed] = useState(false);
  const [showCode, setShowCode] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);

  const resolvedTitle = detectDiagramTitle(code, title);

  useEffect(() => {
    let active = true;
    const renderDiagram = async () => {
      try {
        ensureMermaidInit();
        const cleaned = sanitizeMermaidCode(code);
        const { svg } = await mermaid.render(`vtu-flow-${uniqueId}-${Date.now()}`, cleaned);
        if (active) {
          setSvgMarkup(svg);
          setRenderFailed(false);
        }
      } catch {
        if (active) {
          setRenderFailed(true);
        }
      }
    };
    renderDiagram();
    return () => {
      active = false;
    };
  }, [code, uniqueId]);

  const handleDownloadSvg = () => {
    if (!svgMarkup) return;
    const blob = new Blob([svgMarkup], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'vtu-topic-diagram.svg';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const fallbackSteps = renderFailed ? parseFallbackSteps(code) : [];

  return (
    <>
      <div className="my-3.5 rounded-xl border border-indigo-200 bg-white overflow-hidden shadow-xs">
        <div className="flex items-center justify-between px-3.5 py-2 bg-indigo-50/70 border-b border-indigo-100">
          <div className="flex items-center gap-2 text-xs font-bold text-indigo-950">
            <GitBranch className="w-4 h-4 text-indigo-600 shrink-0" />
            <span>{resolvedTitle}</span>
          </div>
          <div className="flex items-center gap-1.5">
            {svgMarkup && !renderFailed && (
              <>
                <button
                  type="button"
                  onClick={() => setIsExpanded(true)}
                  className="px-2 py-1 rounded-md bg-white hover:bg-indigo-50 border border-indigo-200 text-indigo-800 text-[11px] font-semibold flex items-center gap-1 transition-colors cursor-pointer"
                  title="Expand diagram"
                >
                  <Maximize2 className="w-3 h-3" />
                  <span className="hidden sm:inline">Zoom</span>
                </button>
                <button
                  type="button"
                  onClick={handleDownloadSvg}
                  className="px-2 py-1 rounded-md bg-white hover:bg-indigo-50 border border-indigo-200 text-indigo-800 text-[11px] font-semibold flex items-center gap-1 transition-colors cursor-pointer"
                  title="Download diagram as SVG"
                >
                  <Download className="w-3 h-3" />
                  <span className="hidden sm:inline">Save SVG</span>
                </button>
              </>
            )}
            <button
              type="button"
              onClick={() => setShowCode((prev) => !prev)}
              className="px-2 py-1 rounded-md bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 text-[11px] font-semibold flex items-center gap-1 transition-colors cursor-pointer"
            >
              <Code2 className="w-3 h-3" />
              <span>{showCode ? 'Diagram' : 'Code'}</span>
            </button>
          </div>
        </div>

        {showCode ? (
          <pre className="p-3.5 bg-slate-50 text-slate-800 font-mono text-[11px] overflow-x-auto leading-relaxed">
            <code>{code}</code>
          </pre>
        ) : !renderFailed && svgMarkup ? (
          <div
            className="p-4 bg-white overflow-x-auto flex justify-center [&_svg]:max-w-full [&_svg]:h-auto"
            dangerouslySetInnerHTML={{ __html: svgMarkup }}
          />
        ) : fallbackSteps.length > 0 ? (
          <div className="p-4 bg-slate-50/70 flex flex-col items-center gap-2">
            {fallbackSteps.map((step, i) => (
              <React.Fragment key={i}>
                <div className="w-full max-w-md px-3.5 py-2 rounded-xl bg-white border border-indigo-200 text-center text-xs font-semibold text-slate-900 shadow-xs">
                  {step}
                </div>
                {i < fallbackSteps.length - 1 && (
                  <div className="text-indigo-600 text-xs font-bold">↓</div>
                )}
              </React.Fragment>
            ))}
          </div>
        ) : (
          <pre className="p-3.5 bg-slate-50 text-slate-800 font-mono text-[11px] overflow-x-auto">
            <code>{code}</code>
          </pre>
        )}
      </div>

      {/* Expanded Flowchart Lightbox */}
      {isExpanded && svgMarkup && (
        <div
          onClick={() => setIsExpanded(false)}
          className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl max-h-[88vh] bg-white rounded-2xl border border-slate-200 shadow-2xl flex flex-col overflow-hidden"
          >
            <div className="px-5 py-3.5 border-b border-slate-200 bg-slate-50 flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm font-bold text-slate-950">
                <GitBranch className="w-4 h-4 text-indigo-600" />
                <span>{resolvedTitle}</span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleDownloadSvg}
                  className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download SVG</span>
                </button>
                <button
                  type="button"
                  onClick={() => setIsExpanded(false)}
                  className="p-1.5 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-200/70 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>
            <div
              className="p-6 overflow-auto bg-white flex justify-center items-center [&_svg]:max-w-full [&_svg]:h-auto"
              dangerouslySetInnerHTML={{ __html: svgMarkup }}
            />
          </div>
        </div>
      )}
    </>
  );
};
