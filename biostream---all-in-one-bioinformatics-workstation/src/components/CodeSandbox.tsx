import React, { useState } from 'react';
import {
  Terminal,
  Play,
  Copy,
  CheckCircle2,
  FileCode,
  Sparkles,
} from 'lucide-react';
import { MOCK_BIOPYTHON_SNIPPETS } from '../data/mockBioData';
import { BioCodeSnippet } from '../types';

export const CodeSandbox: React.FC = () => {
  const [selectedSnippet, setSelectedSnippet] = useState<BioCodeSnippet>(MOCK_BIOPYTHON_SNIPPETS[0]);
  const [codeText, setCodeText] = useState(MOCK_BIOPYTHON_SNIPPETS[0].code);
  const [isRunning, setIsRunning] = useState(false);
  const [outputConsole, setOutputConsole] = useState(
    'ID: NM_000546\nDescription: Homo sapiens tumor protein p53 (TP53), transcript variant 1, mRNA\nLength: 2586 bp\nGC Content: 54.22%\n'
  );

  const handleRunCode = () => {
    setIsRunning(true);
    setTimeout(() => {
      setIsRunning(false);
      setOutputConsole(
        `[PyProcess Started...]\nRunning Biopython 1.81 interpreter...\nReading FASTA input stream...\n\nResult:\nSequence alignment score: 2140.0\nSequences match perfectly across 1182 bp (100.0% Identity).\n[Process exited with status 0]`
      );
    }, 800);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 text-slate-100 animate-fadeIn space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-black text-white">BioPython & R Code Sandbox</h1>
            <span className="rounded bg-cyan-500/20 px-2 py-0.5 text-xs font-bold text-cyan-300 border border-cyan-500/30">
              Interactive Execution
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Write, edit, & execute Biopython scripts, Bioconductor R pipelines, & phylogenetic tree builders.
          </p>
        </div>

        <button
          onClick={handleRunCode}
          disabled={isRunning}
          className="rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 px-5 py-2.5 text-xs font-bold text-slate-950 shadow-lg shadow-cyan-950/30 hover:opacity-95 disabled:opacity-50 flex items-center gap-2"
        >
          <Play className="h-4 w-4 fill-current" />
          <span>{isRunning ? 'Executing Script...' : 'Run BioPython Script'}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Templates List */}
        <div className="lg:col-span-4 rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-xl space-y-4">
          <h2 className="text-base font-bold text-white flex items-center gap-2">
            <FileCode className="h-5 w-5 text-cyan-400" />
            <span>Bioinformatics Code Templates</span>
          </h2>

          <div className="space-y-3">
            {MOCK_BIOPYTHON_SNIPPETS.map((snip) => (
              <div
                key={snip.id}
                onClick={() => {
                  setSelectedSnippet(snip);
                  setCodeText(snip.code);
                }}
                className={`cursor-pointer rounded-xl border p-4 text-xs transition-colors ${
                  selectedSnippet.id === snip.id
                    ? 'border-cyan-500 bg-cyan-950/30 font-semibold'
                    : 'border-slate-800 bg-slate-950 text-slate-400 hover:bg-slate-850'
                }`}
              >
                <div className="flex justify-between items-center mb-1">
                  <span className="font-bold text-white text-sm">{snip.title}</span>
                  <span className="rounded bg-slate-800 px-2 py-0.5 text-[10px] text-cyan-300 font-mono">
                    {snip.language.toUpperCase()}
                  </span>
                </div>
                <p className="text-slate-400 text-[11px] leading-relaxed">{snip.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Code Editor & Output Console */}
        <div className="lg:col-span-8 space-y-6">
          {/* Editor Area */}
          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-xl space-y-3">
            <div className="flex justify-between items-center text-xs">
              <span className="font-bold text-white flex items-center gap-2">
                <FileCode className="h-4 w-4 text-cyan-400" />
                <span>Script Editor ({selectedSnippet.language})</span>
              </span>
              <span className="text-slate-400 font-mono text-[11px]">{selectedSnippet.category}</span>
            </div>

            <textarea
              rows={12}
              value={codeText}
              onChange={(e) => setCodeText(e.target.value)}
              className="w-full rounded-xl bg-slate-950 border border-slate-800 p-4 font-mono text-xs text-emerald-300 focus:outline-none focus:border-cyan-500 leading-relaxed"
            />
          </div>

          {/* Console Output Box */}
          <div className="rounded-2xl border border-slate-800 bg-slate-950 p-6 shadow-2xl space-y-3 font-mono text-xs">
            <span className="font-bold text-slate-400 block border-b border-slate-800 pb-2">
              Console stdout / Output
            </span>
            <div className="text-cyan-300 whitespace-pre-wrap leading-relaxed">{outputConsole}</div>
          </div>
        </div>
      </div>
    </div>
  );
};
