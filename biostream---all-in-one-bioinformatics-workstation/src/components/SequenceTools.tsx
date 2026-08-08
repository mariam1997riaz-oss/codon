import React, { useState } from 'react';
import {
  Box,
  Dna,
  Play,
  Scissors,
  CheckCircle2,
  Copy,
  BarChart2,
  Sliders,
  Sparkles,
} from 'lucide-react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import {
  calculateGcContent,
  cleanSequence,
  designPcrPrimers,
  findRestrictionSites,
  generateGcSlidingWindow,
  needlemanWunschAlignment,
  reverseComplement,
  smithWatermanAlignment,
  transcribeDnaToRna,
  translateDna,
} from '../utils/bioMath';
import { PairwiseAlignmentResult, PrimerPair, RestrictionSite } from '../types';

export const SequenceTools: React.FC = () => {
  const [activeTool, setActiveTool] = useState<'transcription' | 'alignment' | 'primers' | 'restriction' | 'gc'>('transcription');

  // Transcription state
  const [dnaSeq, setDnaSeq] = useState('ATGGAGGAGCCGCAGTCAGATCCTAGCGTCGAGCCCCCTCTGAGTCAGGAAACATTTTCAGACCTATGGAAACTACTTCCTGAAAACAACGTTCTGTCCCCCTTGCCGTCCCAAGCAATGGATGATTTGATGCTGTCCCCGGACGATATTGAACAATGGTTCACTGAAGACCCAGGTCCAGATGAAGCTCCCAGAATGCCAGAGGCTGCTCCCCGC');
  const [frame, setFrame] = useState(0);

  // Pairwise Alignment state
  const [alignMode, setAlignMode] = useState<'global' | 'local'>('global');
  const [seq1, setSeq1] = useState('ATGGAGGAGCCGCAGTCAGATCCTAGCGTCGAG');
  const [seq2, setSeq2] = useState('ATGGAGGAGCCGCAGTCAGATGGTAGCGTCGAG');
  const [matchScore, setMatchScore] = useState(2);
  const [mismatchPenalty, setMismatchPenalty] = useState(-1);
  const [gapPenalty, setGapPenalty] = useState(-2);
  const [alignResult, setAlignResult] = useState<PairwiseAlignmentResult | null>(null);

  // Primer design state
  const [primerDna, setPrimerDna] = useState('ATGGAGGAGCCGCAGTCAGATCCTAGCGTCGAGCCCCCTCTGAGTCAGGAAACATTTTCAGACCTATGGAAACTACTTCCTGAAAACAACGTTCTGTCCCCCTTGCCGTCCCAAGCAATGGATGATTTGATGCTGTCCCCGGACGATATTGAACAATGGTTCACTGAAGACCCAGGTCCAGATGAAGCTCCCAGAATGCCAGAGGCTGCTCCCCGC');
  const [primerLen, setPrimerLen] = useState(20);
  const [primerResult, setPrimerResult] = useState<PrimerPair | null>(null);

  // Restriction sites state
  const [restrictionDna, setRestrictionDna] = useState('GAATTCATGGAGGAGCCGCAGTCAGATCCTAGCGTCGAGGGATCCAAGCTTGGCGGCCGC');
  const [cutSites, setCutSites] = useState<RestrictionSite[]>([]);

  // GC Content Plot state
  const [gcDna, setGcDna] = useState('ATGGAGGAGCCGCAGTCAGATCCTAGCGTCGAGCCCCCTCTGAGTCAGGAAACATTTTCAGACCTATGGAAACTACTTCCTGAAAACAACGTTCTGTCCCCCTTGCCGTCCCAAGCAATGGATGATTTGATGCTGTCCCCGGACGATATTGAACAATGGTTCACTGAAGACCCAGGTCCAGATGAAGCTCCCAGAATGCCAGAGGCTGCTCCCCGC');

  const [isAligning, setIsAligning] = useState(false);
  const [isDesigningPrimers, setIsDesigningPrimers] = useState(false);

  const handleRunAlignment = async () => {
    setIsAligning(true);
    try {
      const res = await fetch('/api/sequence/blast', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          querySeq: seq1,
          subjectSeq: seq2,
          matchScore,
          mismatchPenalty,
          gapPenalty,
        }),
      });
      if (res.ok) {
        const data = await res.json();
        setAlignResult({
          score: data.matrixScore,
          identityPct: data.identityPct,
          gapsPct: data.gapsPct,
          alignedQuery: data.alignedQuery,
          matchLine: data.matchLine,
          alignedSubject: data.alignedSubject,
        });
      } else {
        const fallback = alignMode === 'global'
          ? needlemanWunschAlignment(seq1, seq2, matchScore, mismatchPenalty, gapPenalty)
          : smithWatermanAlignment(seq1, seq2, matchScore, mismatchPenalty, gapPenalty);
        setAlignResult(fallback);
      }
    } catch (err) {
      const fallback = alignMode === 'global'
        ? needlemanWunschAlignment(seq1, seq2, matchScore, mismatchPenalty, gapPenalty)
        : smithWatermanAlignment(seq1, seq2, matchScore, mismatchPenalty, gapPenalty);
      setAlignResult(fallback);
    } finally {
      setIsAligning(false);
    }
  };

  const handleDesignPrimers = async () => {
    setIsDesigningPrimers(true);
    try {
      const res = await fetch('/api/sequence/primers', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sequence: primerDna,
          primerLength: primerLen,
        }),
      });
      if (res.ok) {
        const data = await res.json();
        setPrimerResult({
          forward: {
            seq: data.forwardPrimer.sequence,
            tm: data.forwardPrimer.meltingTempC,
            gc: data.forwardPrimer.gcPercent,
          },
          reverse: {
            seq: data.reversePrimer.sequence,
            tm: data.reversePrimer.meltingTempC,
            gc: data.reversePrimer.gcPercent,
          },
        });
      } else {
        setPrimerResult(designPcrPrimers(primerDna, primerLen));
      }
    } catch (err) {
      setPrimerResult(designPcrPrimers(primerDna, primerLen));
    } finally {
      setIsDesigningPrimers(false);
    }
  };

  const handleScanRestriction = () => {
    const res = findRestrictionSites(restrictionDna);
    setCutSites(res);
  };

  const rnaSeq = transcribeDnaToRna(dnaSeq);
  const translation = translateDna(dnaSeq, frame);
  const revComp = reverseComplement(dnaSeq);
  const gcData = generateGcSlidingWindow(gcDna, 30, 5);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 text-slate-100 animate-fadeIn space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-black text-white">Bioinformatics Lab Tools</h1>
            <span className="rounded bg-rose-500/20 px-2 py-0.5 text-xs font-bold text-rose-300 border border-rose-500/30">
              Sequence Utilities
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Perform 6-frame translation, Needleman-Wunsch & Smith-Waterman alignments, primer design, & restriction mapping.
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex flex-wrap items-center gap-1.5 rounded-xl bg-slate-900 p-1 border border-slate-800">
          <button
            onClick={() => setActiveTool('transcription')}
            className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-all ${
              activeTool === 'transcription' ? 'bg-rose-600 text-white shadow' : 'text-slate-400 hover:text-white'
            }`}
          >
            Transcription / Translation
          </button>
          <button
            onClick={() => setActiveTool('alignment')}
            className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-all ${
              activeTool === 'alignment' ? 'bg-rose-600 text-white shadow' : 'text-slate-400 hover:text-white'
            }`}
          >
            Pairwise Alignment
          </button>
          <button
            onClick={() => setActiveTool('primers')}
            className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-all ${
              activeTool === 'primers' ? 'bg-rose-600 text-white shadow' : 'text-slate-400 hover:text-white'
            }`}
          >
            PCR Primer Designer
          </button>
          <button
            onClick={() => setActiveTool('restriction')}
            className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-all ${
              activeTool === 'restriction' ? 'bg-rose-600 text-white shadow' : 'text-slate-400 hover:text-white'
            }`}
          >
            Restriction Cut Sites
          </button>
          <button
            onClick={() => setActiveTool('gc')}
            className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-all ${
              activeTool === 'gc' ? 'bg-rose-600 text-white shadow' : 'text-slate-400 hover:text-white'
            }`}
          >
            GC Plotter
          </button>
        </div>
      </div>

      {/* Tool 1: Transcription & Translation */}
      {activeTool === 'transcription' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-xl space-y-4">
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <Dna className="h-5 w-5 text-rose-400" />
              <span>Input DNA Sequence</span>
            </h2>

            <textarea
              rows={6}
              value={dnaSeq}
              onChange={(e) => setDnaSeq(e.target.value)}
              className="w-full rounded-xl bg-slate-950 border border-slate-800 p-3 text-xs font-mono text-cyan-300 focus:outline-none focus:border-rose-500"
            />

            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1">Reading Frame</label>
              <div className="grid grid-cols-3 gap-2">
                {[0, 1, 2].map((f) => (
                  <button
                    key={f}
                    onClick={() => setFrame(f)}
                    className={`rounded-xl border p-2 text-xs font-bold ${
                      frame === f ? 'border-rose-500 bg-rose-950/40 text-rose-300' : 'border-slate-800 bg-slate-950 text-slate-400'
                    }`}
                  >
                    Frame +{f + 1}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-xl space-y-4">
            <h2 className="text-base font-bold text-white">Transcribed mRNA & Polypeptide Protein</h2>

            <div className="space-y-3">
              <div>
                <span className="text-xs font-semibold text-slate-400 block mb-1">mRNA Sequence (5' -&gt; 3')</span>
                <div className="rounded-xl bg-slate-950 border border-slate-800 p-3 font-mono text-xs text-cyan-300 break-all max-h-24 overflow-y-auto">
                  {rnaSeq}
                </div>
              </div>

              <div>
                <span className="text-xs font-semibold text-slate-400 block mb-1">Reverse Complement DNA</span>
                <div className="rounded-xl bg-slate-950 border border-slate-800 p-3 font-mono text-xs text-purple-300 break-all max-h-24 overflow-y-auto">
                  {revComp}
                </div>
              </div>

              <div>
                <span className="text-xs font-semibold text-slate-400 block mb-1">Translated Amino Acid Sequence</span>
                <div className="rounded-xl bg-slate-950 border border-slate-800 p-3 font-mono text-xs text-emerald-300 font-bold break-all max-h-28 overflow-y-auto">
                  {translation.protein}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tool 2: Pairwise Alignment */}
      {activeTool === 'alignment' && (
        <div className="space-y-6">
          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-xl space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-white">Pairwise Sequence Alignment Algorithm</h2>
              <div className="flex gap-2">
                <button
                  onClick={() => setAlignMode('global')}
                  className={`rounded-xl border px-3 py-1 text-xs font-bold ${
                    alignMode === 'global' ? 'border-rose-500 bg-rose-950/40 text-rose-300' : 'border-slate-800 bg-slate-950 text-slate-400'
                  }`}
                >
                  Needleman-Wunsch (Global)
                </button>
                <button
                  onClick={() => setAlignMode('local')}
                  className={`rounded-xl border px-3 py-1 text-xs font-bold ${
                    alignMode === 'local' ? 'border-rose-500 bg-rose-950/40 text-rose-300' : 'border-slate-800 bg-slate-950 text-slate-400'
                  }`}
                >
                  Smith-Waterman (Local)
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1">Sequence 1 (Query)</label>
                <input
                  type="text"
                  value={seq1}
                  onChange={(e) => setSeq1(e.target.value)}
                  className="w-full rounded-xl bg-slate-950 border border-slate-800 p-2.5 font-mono text-xs text-white focus:outline-none focus:border-rose-500"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1">Sequence 2 (Subject)</label>
                <input
                  type="text"
                  value={seq2}
                  onChange={(e) => setSeq2(e.target.value)}
                  className="w-full rounded-xl bg-slate-950 border border-slate-800 p-2.5 font-mono text-xs text-white focus:outline-none focus:border-rose-500"
                />
              </div>
            </div>

            <button
              onClick={handleRunAlignment}
              className="w-full rounded-xl bg-gradient-to-r from-rose-500 to-pink-600 py-2.5 text-xs font-bold text-white shadow hover:opacity-95"
            >
              Run Pairwise Alignment
            </button>
          </div>

          {alignResult && (
            <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-xl space-y-4">
              <h3 className="text-base font-bold text-white">Alignment Output</h3>

              <div className="grid grid-cols-3 gap-3 bg-slate-950 border border-slate-800 p-3 rounded-xl text-center text-xs">
                <div>
                  <span className="text-slate-500 block">Matrix Score</span>
                  <span className="font-bold text-emerald-400">{alignResult.score}</span>
                </div>
                <div>
                  <span className="text-slate-500 block">Identity %</span>
                  <span className="font-bold text-cyan-300">{alignResult.identityPct}%</span>
                </div>
                <div>
                  <span className="text-slate-500 block">Gaps %</span>
                  <span className="font-bold text-rose-400">{alignResult.gapsPct}%</span>
                </div>
              </div>

              <div className="rounded-xl bg-slate-950 border border-slate-800 p-4 font-mono text-xs space-y-1">
                <div className="text-cyan-400">{alignResult.alignedQuery}</div>
                <div className="text-emerald-400">{alignResult.matchLine}</div>
                <div className="text-purple-300">{alignResult.alignedSubject}</div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Tool 3: PCR Primer Designer */}
      {activeTool === 'primers' && (
        <div className="space-y-6">
          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-xl space-y-4">
            <h2 className="text-base font-bold text-white">PCR Primer Pair Generator</h2>
            <textarea
              rows={4}
              value={primerDna}
              onChange={(e) => setPrimerDna(e.target.value)}
              className="w-full rounded-xl bg-slate-950 border border-slate-800 p-3 text-xs font-mono text-cyan-300 focus:outline-none focus:border-rose-500"
            />
            <button
              onClick={handleDesignPrimers}
              className="w-full rounded-xl bg-rose-600 py-2.5 text-xs font-bold text-white shadow hover:bg-rose-500"
            >
              Generate PCR Primers
            </button>
          </div>

          {primerResult && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="rounded-2xl border border-slate-800 bg-slate-900 p-5 shadow-xl space-y-2 text-xs">
                <span className="font-bold text-emerald-400 text-sm">Forward Primer (5' -&gt; 3')</span>
                <div className="font-mono text-white bg-slate-950 p-3 rounded-xl border border-slate-800">
                  {primerResult.forward.seq}
                </div>
                <div className="flex justify-between text-slate-400 pt-1">
                  <span>Tm: <strong className="text-white">{primerResult.forward.tm}°C</strong></span>
                  <span>GC: <strong className="text-white">{primerResult.forward.gc}%</strong></span>
                </div>
              </div>

              <div className="rounded-2xl border border-slate-800 bg-slate-900 p-5 shadow-xl space-y-2 text-xs">
                <span className="font-bold text-cyan-400 text-sm">Reverse Primer (5' -&gt; 3')</span>
                <div className="font-mono text-white bg-slate-950 p-3 rounded-xl border border-slate-800">
                  {primerResult.reverse.seq}
                </div>
                <div className="flex justify-between text-slate-400 pt-1">
                  <span>Tm: <strong className="text-white">{primerResult.reverse.tm}°C</strong></span>
                  <span>GC: <strong className="text-white">{primerResult.reverse.gc}%</strong></span>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Tool 4: Restriction Cut Sites */}
      {activeTool === 'restriction' && (
        <div className="space-y-6">
          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-xl space-y-4">
            <h2 className="text-base font-bold text-white">Restriction Enzyme Site Scanner</h2>
            <textarea
              rows={4}
              value={restrictionDna}
              onChange={(e) => setRestrictionDna(e.target.value)}
              className="w-full rounded-xl bg-slate-950 border border-slate-800 p-3 text-xs font-mono text-cyan-300 focus:outline-none focus:border-rose-500"
            />
            <button
              onClick={handleScanRestriction}
              className="w-full rounded-xl bg-rose-600 py-2.5 text-xs font-bold text-white shadow hover:bg-rose-500"
            >
              Scan Plasmid Restriction Cut Sites
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {cutSites.map((site, idx) => (
              <div key={idx} className="rounded-xl bg-slate-950 border border-slate-800 p-4 text-xs space-y-2">
                <div className="flex justify-between">
                  <span className="font-bold text-amber-400 text-sm">{site.enzyme}</span>
                  <span className="font-mono text-slate-400">{site.positions.length} Cut Site(s)</span>
                </div>
                <div className="font-mono text-cyan-300">Recognition: {site.sequence}</div>
                <div className="text-[11px] text-slate-500">Cut Positions: {site.positions.join(', ')} bp</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tool 5: GC Plotter */}
      {activeTool === 'gc' && (
        <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-xl space-y-4">
          <h2 className="text-base font-bold text-white">GC Content Sliding Window Plot</h2>
          <textarea
            rows={3}
            value={gcDna}
            onChange={(e) => setGcDna(e.target.value)}
            className="w-full rounded-xl bg-slate-950 border border-slate-800 p-3 text-xs font-mono text-cyan-300 focus:outline-none focus:border-rose-500"
          />

          <div className="h-64 w-full pt-4">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={gcData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis dataKey="position" stroke="#94a3b8" fontSize={11} />
                <YAxis stroke="#94a3b8" fontSize={11} domain={[0, 100]} />
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', color: '#fff' }} />
                <Line type="monotone" dataKey="gcPercent" stroke="#10b981" strokeWidth={2} name="GC %" />
                <Line type="monotone" dataKey="atPercent" stroke="#f43f5e" strokeWidth={2} name="AT %" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}
    </div>
  );
};
