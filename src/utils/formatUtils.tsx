import React from 'react';
import { AlertTriangle, Award, BookOpen, Copy, Check } from 'lucide-react';
import { FlowchartCard } from '../components/FlowchartCard';

interface FormattedContentProps {
  content: string;
}

export const FormattedAcademicContent: React.FC<FormattedContentProps> = ({ content }) => {
  const [copiedIndex, setCopiedIndex] = React.useState<number | null>(null);

  const handleCopy = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  const lines = content.split('\n');
  const elements: React.ReactNode[] = [];

  let inCodeBlock = false;
  let codeBuffer: string[] = [];
  let codeLang = '';
  let inRubricBlock = false;
  let rubricBuffer: string[] = [];
  let inTrapBlock = false;
  let trapBuffer: string[] = [];
  let inRefBlock = false;
  let refBuffer: string[] = [];
  let tableBuffer: string[] = [];

  const flushTable = (idx: number) => {
    if (tableBuffer.length >= 2) {
      const parseRow = (row: string) =>
        row
          .trim()
          .replace(/^\|/, '')
          .replace(/\|$/, '')
          .split('|')
          .map((c) => c.trim());

      const headers = parseRow(tableBuffer[0]);
      const dataRows = tableBuffer
        .slice(1)
        .filter((r) => !/^[\s|:-]+$/.test(r))
        .map(parseRow);

      elements.push(
        <div key={`tbl-${idx}`} className="my-3 overflow-x-auto rounded-xl border border-slate-200 bg-white">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200">
                {headers.map((h, hIdx) => (
                  <th key={hIdx} className="px-3 py-2 font-semibold text-slate-900 whitespace-nowrap">
                    {renderFormattedInline(h)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 tabular-nums">
              {dataRows.map((row, rIdx) => (
                <tr key={rIdx} className="hover:bg-slate-50/70 transition-colors">
                  {row.map((cell, cIdx) => (
                    <td key={cIdx} className="px-3 py-2 text-slate-700">
                      {renderFormattedInline(cell)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    } else if (tableBuffer.length === 1) {
      elements.push(
        <p key={`tbl-p-${idx}`} className="text-xs sm:text-[13px] text-slate-700 leading-relaxed my-1">
          {renderFormattedInline(tableBuffer[0])}
        </p>
      );
    }
    tableBuffer = [];
  };

  const flushCode = (idx: number) => {
    if (codeBuffer.length > 0) {
      const codeText = codeBuffer.join('\n');
      const normalizedLang = codeLang.toLowerCase();
      if (normalizedLang === 'mermaid' || normalizedLang === 'flowchart') {
        elements.push(
          <FlowchartCard
            key={`flow-${idx}`}
            code={codeText}
            title="Interactive Process & Concept Flowchart"
          />
        );
        codeBuffer = [];
        codeLang = '';
        return;
      }

      elements.push(
        <div key={`code-${idx}`} className="my-3 rounded-xl overflow-hidden border border-slate-200 bg-slate-50 font-mono text-xs">
          <div className="flex items-center justify-between px-3.5 py-2 bg-slate-100 border-b border-slate-200 text-slate-600">
            <span className="text-[11px] font-semibold tracking-wide text-slate-700">
              {codeLang || 'Code / Trace'}
            </span>
            <button
              onClick={() => handleCopy(codeText, idx)}
              className="flex items-center gap-1 text-[11px] text-slate-600 hover:text-slate-900 transition-colors cursor-pointer"
            >
              {copiedIndex === idx ? (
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
          <pre className="p-3.5 overflow-x-auto text-slate-800 leading-relaxed font-mono">
            <code>{codeText}</code>
          </pre>
        </div>
      );
      codeBuffer = [];
      codeLang = '';
    }
  };

  const flushRubric = (idx: number) => {
    if (rubricBuffer.length > 0) {
      elements.push(
        <div key={`rubric-${idx}`} className="my-3 p-3.5 rounded-xl border border-amber-200 bg-amber-50/80 text-amber-950 text-xs">
          <div className="flex items-center gap-2 font-semibold text-amber-900 mb-1.5">
            <Award className="w-4 h-4 text-amber-600 shrink-0" />
            <span>VTU Valuation Marking Rubric</span>
          </div>
          <div className="space-y-1 font-mono text-[11.5px] leading-relaxed text-amber-900">
            {rubricBuffer.map((line, rIdx) => (
              <div key={rIdx}>{renderFormattedInline(line)}</div>
            ))}
          </div>
        </div>
      );
      rubricBuffer = [];
    }
  };

  const flushTrap = (idx: number) => {
    if (trapBuffer.length > 0) {
      elements.push(
        <div key={`trap-${idx}`} className="my-3 p-3.5 rounded-xl border border-rose-200 bg-rose-50/80 text-rose-950 text-xs">
          <div className="flex items-center gap-2 font-semibold text-rose-900 mb-1.5">
            <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0" />
            <span>VTU Examiner Trap Alert</span>
          </div>
          <div className="space-y-1 leading-relaxed text-rose-900">
            {trapBuffer.map((line, tIdx) => (
              <div key={tIdx}>{renderFormattedInline(line)}</div>
            ))}
          </div>
        </div>
      );
      trapBuffer = [];
    }
  };

  const flushRef = (idx: number) => {
    if (refBuffer.length > 0) {
      elements.push(
        <div key={`ref-${idx}`} className="my-3 p-3.5 rounded-xl border border-emerald-200 bg-emerald-50/80 text-emerald-950 text-xs">
          <div className="flex items-center gap-2 font-semibold text-emerald-900 mb-1.5">
            <BookOpen className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>Prescribed Textbook Reference</span>
          </div>
          <div className="space-y-1 leading-relaxed text-emerald-900">
            {refBuffer.map((line, rIdx) => (
              <div key={rIdx}>{renderFormattedInline(line)}</div>
            ))}
          </div>
        </div>
      );
      refBuffer = [];
    }
  };

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];

    // Detect code blocks
    if (line.trim().startsWith('```')) {
      flushTable(i);
      if (inCodeBlock) {
        flushCode(i);
        inCodeBlock = false;
      } else {
        inCodeBlock = true;
        codeLang = line.trim().replace(/^```/, '').trim();
      }
      continue;
    }

    if (inCodeBlock) {
      codeBuffer.push(line);
      continue;
    }

    // Detect markdown table lines
    if (line.trim().startsWith('|') && line.trim().includes('|', 1)) {
      if (inRefBlock) {
        flushRef(i);
        inRefBlock = false;
      }
      if (inRubricBlock) {
        flushRubric(i);
        inRubricBlock = false;
      }
      if (inTrapBlock) {
        flushTrap(i);
        inTrapBlock = false;
      }
      tableBuffer.push(line);
      continue;
    } else if (tableBuffer.length > 0) {
      flushTable(i);
    }

    // Detect Textbook Reference headers
    if (
      line.includes('[Textbook Reference') ||
      line.includes('[Textbook Citation') ||
      line.includes('[Prescribed Textbook Reference')
    ) {
      inRefBlock = true;
      const cleaned = line
        .replace(/\[|\]/g, '')
        .replace(/^(Prescribed\s+)?Textbook\s+(Reference|Citation)\s*:?\s*/i, '')
        .trim();
      if (cleaned) refBuffer.push(cleaned);
      continue;
    }

    if (inRefBlock) {
      if (line.trim() === '' || line.startsWith('#') || line.startsWith('---')) {
        flushRef(i);
        inRefBlock = false;
        if (line.trim() === '' || line.startsWith('---')) continue;
      } else {
        refBuffer.push(line);
        continue;
      }
    }

    // Detect Rubric headers
    if (
      line.includes('[VTU Valuation Scheme') ||
      line.includes('[VTU Marks Rubric') ||
      line.includes('[Valuation Scheme')
    ) {
      inRubricBlock = true;
      rubricBuffer.push(line.replace(/\[|\]/g, ''));
      continue;
    }

    if (inRubricBlock) {
      if (line.trim() === '' || line.startsWith('#') || line.includes('Examiner Trap') || line.includes('***')) {
        flushRubric(i);
        inRubricBlock = false;
      } else {
        rubricBuffer.push(line);
        continue;
      }
    }

    // Detect Examiner Trap headers
    if (
      line.toLowerCase().includes('examiner trap') ||
      line.toLowerCase().includes('common examiner trap') ||
      line.toLowerCase().includes('pitfall alert')
    ) {
      inTrapBlock = true;
      trapBuffer.push(line.replace(/^[#*\s-]+/, ''));
      continue;
    }

    if (inTrapBlock) {
      if (line.trim() === '' || line.startsWith('#') || line.includes('***')) {
        flushTrap(i);
        inTrapBlock = false;
      } else {
        trapBuffer.push(line);
        continue;
      }
    }

    // Horizontal rules
    if (line.trim() === '---' || line.trim() === '***') {
      elements.push(<hr key={`hr-${i}`} className="my-3 border-slate-200" />);
      continue;
    }

    // Headings
    if (line.startsWith('#### ')) {
      elements.push(
        <h5 key={`h5-${i}`} className="text-[13px] font-semibold text-slate-900 mt-3.5 mb-1">
          {renderFormattedInline(line.replace('#### ', ''))}
        </h5>
      );
    } else if (line.startsWith('### ')) {
      elements.push(
        <h4 key={`h4-${i}`} className="text-sm font-bold text-indigo-700 mt-4 mb-2">
          {renderFormattedInline(line.replace('### ', ''))}
        </h4>
      );
    } else if (line.startsWith('## ')) {
      elements.push(
        <h3 key={`h3-${i}`} className="text-base font-bold text-slate-900 mt-5 mb-2.5 pb-1.5 border-b border-slate-200">
          {renderFormattedInline(line.replace('## ', ''))}
        </h3>
      );
    } else if (line.startsWith('# ')) {
      elements.push(
        <h2 key={`h2-${i}`} className="text-lg font-extrabold text-slate-950 mt-6 mb-3">
          {renderFormattedInline(line.replace('# ', ''))}
        </h2>
      );
    } else if (line.trim().startsWith('- ') || line.trim().startsWith('• ') || line.trim().startsWith('* ')) {
      const bulletText = line.trim().replace(/^[-•*]\s*/, '');
      elements.push(
        <li key={`li-${i}`} className="ml-4 list-disc text-slate-700 text-xs sm:text-[13px] leading-relaxed my-1">
          {renderFormattedInline(bulletText)}
        </li>
      );
    } else if (/^\d+\.\s/.test(line.trim())) {
      const match = line.trim().match(/^(\d+)\.\s(.*)$/);
      if (match) {
        elements.push(
          <div key={`num-${i}`} className="flex items-start gap-2 text-xs sm:text-[13px] text-slate-700 leading-relaxed my-1.5">
            <span className="font-semibold text-indigo-700 tabular-nums shrink-0">{match[1]}.</span>
            <div>{renderFormattedInline(match[2])}</div>
          </div>
        );
      }
    } else if (line.trim() === '') {
      elements.push(<div key={`sp-${i}`} className="h-2" />);
    } else {
      elements.push(
        <p key={`p-${i}`} className="text-xs sm:text-[13px] text-slate-700 leading-relaxed my-1">
          {renderFormattedInline(line)}
        </p>
      );
    }
  }

  // Flush remaining buffers if any
  if (tableBuffer.length > 0) flushTable(lines.length);
  if (inCodeBlock) flushCode(lines.length);
  if (inRefBlock) flushRef(lines.length);
  if (inRubricBlock) flushRubric(lines.length);
  if (inTrapBlock) flushTrap(lines.length);

  return <div className="space-y-0.5">{elements}</div>;
};

// Render inline markdown like bold, code spans, formulas
function renderFormattedInline(text: string): React.ReactNode {
  const parts = text.split(/(\*\*.*?\*\*|`.*?`)/g);

  return parts.map((part, index) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={index} className="font-semibold text-slate-950">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith('`') && part.endsWith('`')) {
      return (
        <code key={index} className="px-1.5 py-0.5 rounded bg-slate-100 text-indigo-800 font-mono text-[11px] border border-slate-200">
          {part.slice(1, -1)}
        </code>
      );
    }
    return part;
  });
}
