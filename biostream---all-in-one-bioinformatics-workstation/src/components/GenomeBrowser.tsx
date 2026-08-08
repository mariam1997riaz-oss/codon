import React, { useState } from 'react';
import {
  Dna,
  ZoomIn,
  ZoomOut,
  ChevronLeft,
  ChevronRight,
  Search,
  Sliders,
  Layers,
  Sparkles,
} from 'lucide-react';

export const GenomeBrowser: React.FC = () => {
  const [chr, setChr] = useState('chr17');
  const [startPos, setStartPos] = useState(7668402);
  const [endPos, setEndPos] = useState(7687550);
  const [zoomLevel, setZoomLevel] = useState<number>(1); // 1 = gene view, 100 = base-pair sequence view
  const [locationInput, setLocationInput] = useState('chr17:7,668,402-7,687,550');

  // Nucleotide base pair palette
  const BASE_COLORS: Record<string, { bg: string; text: string; label: string }> = {
    A: { bg: 'bg-emerald-500/20 border-emerald-500/40', text: 'text-emerald-400', label: 'Adenine (A)' },
    T: { bg: 'bg-rose-500/20 border-rose-500/40', text: 'text-rose-400', label: 'Thymine (T)' },
    C: { bg: 'bg-cyan-500/20 border-cyan-500/40', text: 'text-cyan-400', label: 'Cytosine (C)' },
    G: { bg: 'bg-amber-500/20 border-amber-500/40', text: 'text-amber-400', label: 'Guanine (G)' },
  };

  // Sample sequence string for sequence-level zoom
  const sampleSequence = 'ATGGAGGAGCCGCAGTCAGATCCTAGCGTCGAGCCCCCTCTGAGTCAGGAAACATTTTCAGACCTATGGAAACTACTTCCTGAAAACAACGTTCTGTCCCCCTTGCCGTCCCAAGCAATGGATGATTTGATGCTGTCCCCGGACGATATTGAACAATGGTTCACTGAAGACCCAGGTCCAGATGAAGCTCCCAGAATGCCAGAGGCTGCTCCCCGC';

  const handleJump = () => {
    const parts = locationInput.replace(/,/g, '').split(':');
    if (parts.length === 2) {
      setChr(parts[0]);
      const range = parts[1].split('-');
      if (range.length === 2) {
        setStartPos(parseInt(range[0], 10) || 7668402);
        setEndPos(parseInt(range[1], 10) || 7687550);
      }
    }
  };

  const handlePanLeft = () => {
    const span = endPos - startPos;
    const shift = Math.floor(span * 0.2);
    setStartPos((prev) => Math.max(1, prev - shift));
    setEndPos((prev) => Math.max(1 + span, prev - shift));
    setLocationInput(`${chr}:${(startPos - shift).toLocaleString()}-${(endPos - shift).toLocaleString()}`);
  };

  const handlePanRight = () => {
    const span = endPos - startPos;
    const shift = Math.floor(span * 0.2);
    setStartPos((prev) => prev + shift);
    setEndPos((prev) => prev + shift);
    setLocationInput(`${chr}:${(startPos + shift).toLocaleString()}-${(endPos + shift).toLocaleString()}`);
  };

  const handleZoomIn = () => {
    setZoomLevel((prev) => Math.min(100, prev * 2));
  };

  const handleZoomOut = () => {
    setZoomLevel((prev) => Math.max(1, prev / 2));
  };

  return (
    <div className="mx-auto max-w-7xl px-6 py-8 text-slate-800 animate-fadeIn space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-extrabold text-slate-900">Interactive Genome Browser</h1>
            <span className="rounded bg-teal-50 px-2.5 py-0.5 text-xs font-bold text-teal-700 border border-teal-200">
              GRCh38 / hg38
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Multi-track visualization of genes, transcripts, ClinVar variants, GC content, & sequence-level bases.
          </p>
        </div>

        {/* Location Input & Controls */}
        <div className="flex flex-wrap items-center gap-2">
          <div className="relative w-64">
            <input
              type="text"
              value={locationInput}
              onChange={(e) => setLocationInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleJump()}
              placeholder="chr17:7,668,402-7,687,550"
              className="w-full rounded-2xl bg-white border border-slate-200 px-3 py-1.5 text-xs font-mono text-teal-800 font-bold focus:outline-none focus:border-teal-500 shadow-xs"
            />
          </div>
          <button
            onClick={handleJump}
            className="rounded-2xl bg-slate-900 px-4 py-1.5 text-xs font-bold text-white shadow hover:bg-slate-800 uppercase tracking-wide"
          >
            Jump
          </button>
          <div className="flex items-center gap-1 bg-white p-1 rounded-2xl border border-slate-200 shadow-xs">
            <button
              onClick={handlePanLeft}
              className="rounded-xl p-1 text-slate-500 hover:bg-slate-100 hover:text-slate-900"
              title="Pan Left"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              onClick={handlePanRight}
              className="rounded-xl p-1 text-slate-500 hover:bg-slate-100 hover:text-slate-900"
              title="Pan Right"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
            <button
              onClick={handleZoomIn}
              className="rounded-xl p-1 text-slate-500 hover:bg-slate-100 hover:text-slate-900"
              title="Zoom In"
            >
              <ZoomIn className="h-4 w-4" />
            </button>
            <button
              onClick={handleZoomOut}
              className="rounded-xl p-1 text-slate-500 hover:bg-slate-100 hover:text-slate-900"
              title="Zoom Out"
            >
              <ZoomOut className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Genome Browser Tracks Canvas */}
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm space-y-6">
        {/* Chromosome Ruler Bar */}
        <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4">
          <div className="flex items-center justify-between text-xs font-mono text-slate-500 mb-2">
            <span>{chr}:{startPos.toLocaleString()} bp</span>
            <span className="font-bold text-teal-700">Span: {((endPos - startPos) / 1000).toFixed(1)} kb</span>
            <span>{chr}:{endPos.toLocaleString()} bp</span>
          </div>
          <div className="relative h-3 w-full rounded-full bg-slate-200 overflow-hidden">
            <div className="absolute top-0 bottom-0 bg-slate-800" style={{ left: '30%', right: '40%' }} />
          </div>
        </div>

        {/* Track 1: Gene & Exon Structure */}
        <div className="space-y-2">
          <div className="flex justify-between items-center text-xs text-slate-500">
            <span className="font-bold text-slate-900 flex items-center gap-1.5">
              <Dna className="h-4 w-4 text-teal-600" /> Track 1: RefSeq Gene & Exons (TP53)
            </span>
            <span className="text-[11px] text-teal-700 font-bold">11 Exons</span>
          </div>

          <div className="relative h-12 w-full rounded-2xl bg-slate-50 border border-slate-200 p-3 flex items-center">
            {/* Intron Line */}
            <div className="absolute left-4 right-4 h-0.5 bg-slate-300" />
            {/* Exon Blocks */}
            {[5, 18, 32, 45, 58, 70, 84, 92].map((pos, idx) => (
              <div
                key={idx}
                className="absolute top-2 bottom-2 w-6 rounded-md bg-teal-600 border border-teal-700 shadow-xs"
                style={{ left: `${pos}%` }}
                title={`Exon ${idx + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Track 2: ClinVar Variants / SNPs */}
        <div className="space-y-2">
          <div className="flex justify-between items-center text-xs text-slate-500">
            <span className="font-bold text-slate-900 flex items-center gap-1.5">
              <Sliders className="h-4 w-4 text-amber-600" /> Track 2: ClinVar Pathogenic Variants
            </span>
            <span className="text-[11px] text-amber-600 font-bold">High Impact SNPs</span>
          </div>

          <div className="relative h-10 w-full rounded-2xl bg-slate-50 border border-slate-200 p-2 flex items-center">
            {[10, 22, 38, 52, 65, 80].map((pos, idx) => (
              <div
                key={idx}
                className="absolute h-4 w-2 rounded-full bg-amber-500 border border-amber-600 animate-pulse"
                style={{ left: `${pos}%` }}
                title={`SNP variant at position ${pos}%`}
              />
            ))}
          </div>
        </div>

        {/* Track 3: Sequence Level Nucleotide Base Pairs (Visible when zoomLevel > 10) */}
        {zoomLevel >= 10 && (
          <div className="space-y-2 border-t border-slate-100 pt-4">
            <div className="flex justify-between items-center text-xs text-slate-500">
              <span className="font-bold text-slate-900 flex items-center gap-1.5">
                <Sparkles className="h-4 w-4 text-teal-600" /> Track 3: High-Resolution Nucleotide Sequence
              </span>
              <span className="text-[11px] text-teal-700 font-bold">Base-Pair Level</span>
            </div>

            <div className="flex overflow-x-auto gap-1 rounded-2xl bg-slate-900 text-white p-3 scrollbar-none">
              {sampleSequence.split('').map((base, idx) => {
                const conf = BASE_COLORS[base] || BASE_COLORS['A'];
                return (
                  <div
                    key={idx}
                    className={`flex h-8 w-7 shrink-0 items-center justify-center rounded border font-mono text-xs font-black ${conf.bg} ${conf.text}`}
                    title={`${conf.label} - Position ${startPos + idx}`}
                  >
                    {base}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Color Legend */}
        <div className="flex flex-wrap items-center gap-4 pt-3 border-t border-slate-100 text-xs">
          <span className="text-slate-500 font-bold">Nucleotide Palette:</span>
          {Object.entries(BASE_COLORS).map(([base, info]) => (
            <div key={base} className="flex items-center gap-1.5">
              <span className={`h-3 w-3 rounded border ${info.bg}`} />
              <span className={`font-mono font-bold ${info.text}`}>{base}</span>
              <span className="text-slate-500 text-[11px]">({info.label})</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
