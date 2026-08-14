'use client';

import React from 'react';
import { Info, Beaker } from 'lucide-react';

interface MarkdownRendererProps {
  content: string;
  fontSize?: 'sm' | 'base' | 'lg';
}

export default function MarkdownRenderer({ content, fontSize = 'base' }: MarkdownRendererProps) {
  if (!content) return null;

  const lines = content.split('\n');
  const elements: React.ReactNode[] = [];

  let i = 0;
  let inTable = false;
  let tableRows: string[][] = [];
  let tableHeader: string[] = [];

  const flushTable = () => {
    if (tableRows.length > 0 || tableHeader.length > 0) {
      elements.push(
        <div key={`table-${i}`} className="my-6 overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs">
          <table className="w-full text-left text-xs sm:text-sm">
            {tableHeader.length > 0 && (
              <thead className="bg-slate-100 dark:bg-slate-800/90 text-slate-900 dark:text-white font-bold border-b border-slate-200 dark:border-slate-700">
                <tr>
                  {tableHeader.map((th, idx) => (
                    <th key={idx} className="px-4 py-3 border-r last:border-r-0 border-slate-200 dark:border-slate-700">
                      {parseFormattedText(th)}
                    </th>
                  ))}
                </tr>
              </thead>
            )}
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800 bg-white/70 dark:bg-slate-900/70">
              {tableRows.map((row, rIdx) => (
                <tr key={rIdx} className="hover:bg-slate-50/80 dark:hover:bg-slate-800/50 transition-colors">
                  {row.map((cell, cIdx) => (
                    <td key={cIdx} className="px-4 py-3 border-r last:border-r-0 border-slate-200/60 dark:border-slate-800 text-slate-700 dark:text-slate-200">
                      {parseFormattedText(cell)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
      tableRows = [];
      tableHeader = [];
      inTable = false;
    }
  };

  while (i < lines.length) {
    const rawLine = lines[i];
    const line = rawLine.trim();

    // Table Handling
    if (line.startsWith('|') && line.endsWith('|')) {
      const cells = line
        .slice(1, -1)
        .split('|')
        .map((c) => c.trim());

      if (cells.every((c) => /^:?-+:?$/.test(c))) {
        i++;
        continue;
      }

      if (!inTable) {
        inTable = true;
        tableHeader = cells;
      } else {
        tableRows.push(cells);
      }
      i++;
      continue;
    } else if (inTable) {
      flushTable();
    }

    if (!line) {
      i++;
      continue;
    }

    // Headings
    if (line.startsWith('#### ')) {
      elements.push(
        <h4 key={i} className="text-base sm:text-lg font-bold text-slate-900 dark:text-white mt-6 mb-2">
          {parseFormattedText(line.replace('#### ', ''))}
        </h4>
      );
    } else if (line.startsWith('### ')) {
      elements.push(
        <h3 key={i} className="text-lg sm:text-xl font-bold text-emerald-800 dark:text-emerald-300 mt-8 mb-3 flex items-center gap-2">
          <Beaker className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
          {parseFormattedText(line.replace('### ', ''))}
        </h3>
      );
    } else if (line.startsWith('## ')) {
      elements.push(
        <div key={i} className="mt-10 mb-4 pb-2 border-b border-slate-200 dark:border-slate-800">
          <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight">
            {parseFormattedText(line.replace('## ', ''))}
          </h2>
        </div>
      );
    } else if (line.startsWith('# ')) {
      elements.push(
        <h1 key={i} className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white mt-4 mb-4 tracking-tight">
          {parseFormattedText(line.replace('# ', ''))}
        </h1>
      );
    }
    // Blockquote / Callouts
    else if (line.startsWith('> ')) {
      const quoteText = line.replace('> ', '');
      elements.push(
        <div key={i} className="my-5 p-4 rounded-2xl bg-emerald-50/80 dark:bg-emerald-950/40 border-l-4 border-emerald-600 dark:border-emerald-500 shadow-xs flex items-start gap-3">
          <Info className="w-5 h-5 text-emerald-700 dark:text-emerald-400 shrink-0 mt-0.5" />
          <div className="text-xs sm:text-sm text-slate-800 dark:text-slate-200 leading-relaxed font-medium">
            {parseFormattedText(quoteText)}
          </div>
        </div>
      );
    }
    // Bullet list
    else if (line.startsWith('- ') || line.startsWith('* ')) {
      const listText = line.substring(2);
      elements.push(
        <div key={i} className="flex items-start gap-2.5 my-2 pl-2">
          <div className="w-1.5 h-1.5 rounded-full bg-emerald-600 dark:bg-emerald-400 mt-2 shrink-0" />
          <span className="text-slate-700 dark:text-slate-200 leading-relaxed text-xs sm:text-sm">
            {parseFormattedText(listText)}
          </span>
        </div>
      );
    }
    // Numbered list
    else if (/^\d+\.\s/.test(line)) {
      const numMatch = line.match(/^(\d+)\.\s(.*)$/);
      if (numMatch) {
        const [, num, itemText] = numMatch;
        elements.push(
          <div key={i} className="flex items-start gap-2.5 my-2.5 pl-1">
            <span className="w-5 h-5 rounded-md bg-emerald-100 dark:bg-emerald-900/60 text-emerald-800 dark:text-emerald-300 text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5">
              {num}
            </span>
            <span className="text-slate-700 dark:text-slate-200 leading-relaxed text-xs sm:text-sm">
              {parseFormattedText(itemText)}
            </span>
          </div>
        );
      }
    }
    // Horizontal rule
    else if (line === '---' || line === '***' || line === '___') {
      elements.push(<hr key={i} className="my-8 border-slate-200 dark:border-slate-800" />);
    }
    // Standard Paragraph
    else {
      elements.push(
        <p key={i} className="my-3 text-slate-700 dark:text-slate-200 leading-relaxed text-xs sm:text-sm">
          {parseFormattedText(line)}
        </p>
      );
    }

    i++;
  }

  if (inTable) {
    flushTable();
  }

  const fontClass =
    fontSize === 'sm' ? 'text-xs sm:text-sm' : fontSize === 'lg' ? 'text-base sm:text-lg' : 'text-sm sm:text-base';

  return <div className={`space-y-1 ${fontClass}`}>{elements}</div>;
}

/**
 * Parses markdown inline formatting + Chemical LaTeX notations ($...$)
 */
function parseFormattedText(text: string): React.ReactNode {
  if (!text) return '';

  const parts: React.ReactNode[] = [];
  let remaining = text;
  let keyIndex = 0;

  while (remaining.length > 0) {
    // 1. Math / Chemical formula: $formula$
    const mathMatch = remaining.match(/\$([^$]+)\$/);
    // 2. Bold: **text**
    const boldMatch = remaining.match(/\*\*(.*?)\*\*/);
    // 3. Code: `text`
    const codeMatch = remaining.match(/`([^`]+)`/);

    type MatchType = { type: 'math' | 'bold' | 'code'; match: RegExpMatchArray; index: number };
    let firstMatch: MatchType | null = null;

    if (mathMatch && mathMatch.index !== undefined) {
      firstMatch = { type: 'math', match: mathMatch, index: mathMatch.index };
    }

    if (boldMatch && boldMatch.index !== undefined) {
      if (!firstMatch || boldMatch.index < firstMatch.index) {
        firstMatch = { type: 'bold', match: boldMatch, index: boldMatch.index };
      }
    }

    if (codeMatch && codeMatch.index !== undefined) {
      if (!firstMatch || codeMatch.index < firstMatch.index) {
        firstMatch = { type: 'code', match: codeMatch, index: codeMatch.index };
      }
    }

    if (!firstMatch) {
      parts.push(remaining);
      break;
    }

    // Push preceding text
    if (firstMatch.index > 0) {
      parts.push(remaining.substring(0, firstMatch.index));
    }

    // Format match
    if (firstMatch.type === 'math') {
      const formulaRaw = firstMatch.match[1];
      parts.push(
        <span key={keyIndex++} className="font-semibold text-emerald-800 dark:text-emerald-300 tracking-tight">
          {renderChemicalFormula(formulaRaw)}
        </span>
      );
    } else if (firstMatch.type === 'bold') {
      parts.push(
        <strong key={keyIndex++} className="font-bold text-slate-900 dark:text-white">
          {parseFormattedText(firstMatch.match[1])}
        </strong>
      );
    } else if (firstMatch.type === 'code') {
      parts.push(
        <code
          key={keyIndex++}
          className="px-1.5 py-0.5 rounded-md bg-emerald-50 dark:bg-emerald-950/80 text-emerald-800 dark:text-emerald-300 font-mono text-[90%] border border-emerald-200 dark:border-emerald-800 font-bold"
        >
          {firstMatch.match[1]}
        </code>
      );
    }

    remaining = remaining.substring(firstMatch.index + firstMatch.match[0].length);
  }

  return parts.length === 1 ? parts[0] : <>{parts}</>;
}

/**
 * Transforms LaTeX/Chemistry notations like:
 * "CH_3COOH" -> "CH₃COOH"
 * "H^+" -> "H⁺"
 * "OH^-" -> "OH⁻"
 * "alpha approx 1" -> "α ≈ 1"
 * "10^{-14}" -> "10⁻¹⁴"
 */
function renderChemicalFormula(raw: string): React.ReactNode {
  // Replace Greek letters and math operators
  let s = raw
    .replace(/\\alpha|alpha/g, 'α')
    .replace(/\\beta|beta/g, 'β')
    .replace(/\\gamma|gamma/g, 'γ')
    .replace(/\\approx|approx/g, '≈')
    .replace(/\\times|times/g, '×')
    .replace(/\\cdot|cdot/g, '·')
    .replace(/\\le|le|<=/g, '≤')
    .replace(/\\ge|ge|>=/g, '≥')
    .replace(/\\neq|neq/g, '≠')
    .replace(/\\rightarrow|->/g, ' → ')
    .replace(/\\rightleftharpoons|<=>/g, ' ⇌ ');

  // Parse superscripts and subscripts
  const nodeParts: React.ReactNode[] = [];
  let buffer = '';
  let idx = 0;

  for (let c = 0; c < s.length; c++) {
    const char = s[c];

    if (char === '_') {
      // Subscript
      if (buffer) {
        nodeParts.push(buffer);
        buffer = '';
      }
      let subContent = '';
      if (s[c + 1] === '{') {
        const end = s.indexOf('}', c + 2);
        if (end !== -1) {
          subContent = s.substring(c + 2, end);
          c = end;
        } else {
          subContent = s[++c] || '';
        }
      } else {
        subContent = s[++c] || '';
      }
      nodeParts.push(<sub key={`sub-${idx++}`}>{subContent}</sub>);
    } else if (char === '^') {
      // Superscript
      if (buffer) {
        nodeParts.push(buffer);
        buffer = '';
      }
      let supContent = '';
      if (s[c + 1] === '{') {
        const end = s.indexOf('}', c + 2);
        if (end !== -1) {
          supContent = s.substring(c + 2, end);
          c = end;
        } else {
          supContent = s[++c] || '';
        }
      } else {
        supContent = s[++c] || '';
      }
      nodeParts.push(<sup key={`sup-${idx++}`}>{supContent}</sup>);
    } else {
      buffer += char;
    }
  }

  if (buffer) {
    nodeParts.push(buffer);
  }

  return <>{nodeParts}</>;
}
