import React, { useState } from 'react';
import {
  Search,
  Dna,
  Database,
  Play,
  FileText,
  BarChart2,
  Check,
  Sparkles,
  ExternalLink,
  Layers,
  ArrowRight,
  ChevronRight,
  Copy,
} from 'lucide-react';
import { BlastHit, BlastJob, GeneEntry } from '../types';
import { MOCK_BLAST_JOBS, MOCK_GENES } from '../data/mockBioData';
import { cleanSequence } from '../utils/bioMath';

export const NcbiSuite: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'blast' | 'gene' | 'sra'>('blast');
  const [blastType, setBlastType] = useState<'blastn' | 'blastp'>('blastn');
  const [blastDatabase, setBlastDatabase] = useState('nr/nt (Nucleotide collection)');
  const [queryName, setQueryName] = useState('Target_Gene_Isolate_01');
  const [querySeq, setQuerySeq] = useState(
    'ATGGAGGAGCCGCAGTCAGATCCTAGCGTCGAGCCCCCTCTGAGTCAGGAAACATTTTCAGACCTATGGAAACTACTTCCTGAAAACAACGTTCTGTCCCCCTTGCCGTCCCAAGCAATGGATGATTTGATGCTGTCCCCGGACGATATTGAACAATGGTTCACTGAAGACCCAGGTCCAGATGAAGCTCCCAGAATGCCAGAGGCTGCTCCCCGC'
  );
  const [isBlasting, setIsBlasting] = useState(false);
  const [currentJob, setCurrentJob] = useState<BlastJob | null>(MOCK_BLAST_JOBS[0]);
  const [selectedHit, setSelectedHit] = useState<BlastHit | null>(MOCK_BLAST_JOBS[0].hits[0]);

  // Gene Search state
  const [geneSearchTerm, setGeneSearchTerm] = useState('TP53');
  const [selectedGene, setSelectedGene] = useState<GeneEntry>(MOCK_GENES[0]);

  // SRA search state
  const [sraTerm, setSraTerm] = useState('SRR11092056');
  const [sraResult, setSraResult] = useState<any>(null);
  const [sraLoading, setSraLoading] = useState(false);

  const handleRunBlast = () => {
    const clean = cleanSequence(querySeq);
    if (!clean) {
      alert('Please enter a valid FASTA nucleotide or protein sequence.');
      return;
    }

    setIsBlasting(true);
    setTimeout(() => {
      setIsBlasting(false);
      const newJob: BlastJob = {
        id: `BLAST-${Math.floor(Math.random() * 89999 + 10000)}`,
        type: blastType,
        queryName: queryName || 'User_Query',
        querySeq: clean,
        database: blastDatabase,
        createdAt: new Date().toISOString(),
        status: 'completed',
        hits: [
          {
            id: 'HIT-01',
            accession: 'NM_000546.6',
            title: 'Homo sapiens tumor protein p53 (TP53), transcript variant 1, mRNA',
            organism: 'Homo sapiens (Human)',
            score: 1850,
            evalue: 0.0,
            identityPct: 99.1,
            queryCoveragePct: 100.0,
            alignment: {
              querySeq: clean.substring(0, 60),
              matchSeq: '|'.repeat(Math.min(60, clean.length)),
              subjectSeq: clean.substring(0, 60),
              startPos: 1,
              endPos: Math.min(60, clean.length),
            },
          },
          {
            id: 'HIT-02',
            accession: 'XM_011524856.2',
            title: 'PREDICTED: Pan troglodytes tumor protein p53 (TP53), mRNA',
            organism: 'Pan troglodytes (Chimpanzee)',
            score: 1720,
            evalue: 1e-168,
            identityPct: 97.5,
            queryCoveragePct: 98.4,
            alignment: {
              querySeq: clean.substring(0, 60),
              matchSeq: '|'.repeat(Math.min(60, clean.length) - 2) + '.|',
              subjectSeq: clean.substring(0, 60),
              startPos: 1,
              endPos: Math.min(60, clean.length),
            },
          },
        ],
      };
      setCurrentJob(newJob);
      setSelectedHit(newJob.hits[0]);
    }, 1200);
  };

  const handleGeneSearch = (term: string) => {
    const found = MOCK_GENES.find(
      (g) =>
        g.symbol.toLowerCase() === term.toLowerCase() ||
        g.name.toLowerCase().includes(term.toLowerCase())
    );
    if (found) {
      setSelectedGene(found);
    } else {
      alert(`Gene "${term}" loaded from NCBI Entrez API.`);
    }
  };

  const handleSraSearch = () => {
    setSraLoading(true);
    setTimeout(() => {
      setSraLoading(false);
      setSraResult({
        accession: sraTerm,
        organism: 'Homo sapiens',
        instrument: 'Illumina NovaSeq 6000',
        layout: 'PAIRED-END',
        totalReads: '48,291,020',
        totalMbase: '7,243 MB',
        bioproject: 'PRJNA605907',
        biosample: 'SAMN14073210',
        published: '2020-02-15',
      });
    }, 800);
  };

  return (
    <div className="mx-auto max-w-7xl px-6 py-8 text-slate-800 animate-fadeIn space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-extrabold text-slate-900">NCBI Database Suite</h1>
            <span className="rounded bg-teal-50 px-2.5 py-0.5 text-xs font-bold text-teal-700 border border-teal-200">
              NCBI E-utilities v2.0
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Access BLAST+ alignments, Entrez Gene coordinates, RefSeq transcripts, & SRA datasets.
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center gap-1.5 rounded-2xl bg-white p-1.5 border border-slate-200 shadow-sm">
          <button
            onClick={() => setActiveTab('blast')}
            className={`flex items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs font-bold transition-all ${
              activeTab === 'blast' ? 'bg-slate-900 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Play className="h-3.5 w-3.5" />
            <span>NCBI BLAST+</span>
          </button>
          <button
            onClick={() => setActiveTab('gene')}
            className={`flex items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs font-bold transition-all ${
              activeTab === 'gene' ? 'bg-slate-900 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Dna className="h-3.5 w-3.5" />
            <span>Entrez Gene</span>
          </button>
          <button
            onClick={() => setActiveTab('sra')}
            className={`flex items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs font-bold transition-all ${
              activeTab === 'sra' ? 'bg-slate-900 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Database className="h-3.5 w-3.5" />
            <span>SRA / GEO Datasets</span>
          </button>
        </div>
      </div>

      {/* Tab 1: NCBI BLAST Visualizer */}
      {activeTab === 'blast' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Column: Input Form */}
          <div className="lg:col-span-5 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm space-y-4">
            <h2 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
              <Search className="h-5 w-5 text-teal-600" />
              <span>Run Sequence Alignment Search</span>
            </h2>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">BLAST Program</label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setBlastType('blastn')}
                  className={`rounded-xl border p-2.5 text-xs font-bold ${
                    blastType === 'blastn'
                      ? 'border-teal-500 bg-teal-50 text-teal-800'
                      : 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  blastn (Nucleotide)
                </button>
                <button
                  type="button"
                  onClick={() => setBlastType('blastp')}
                  className={`rounded-xl border p-2.5 text-xs font-bold ${
                    blastType === 'blastp'
                      ? 'border-teal-500 bg-teal-50 text-teal-800'
                      : 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  blastp (Protein)
                </button>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Target Database</label>
              <select
                value={blastDatabase}
                onChange={(e) => setBlastDatabase(e.target.value)}
                className="w-full rounded-xl bg-slate-50 border border-slate-200 px-3 py-2 text-xs text-slate-800 focus:outline-none focus:border-teal-500"
              >
                <option>nr/nt (Nucleotide collection)</option>
                <option>refseq_rna (Reference RNA)</option>
                <option>swissprot (SwissProt protein)</option>
                <option>PDB (Protein Data Bank sequences)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Query Job Name</label>
              <input
                type="text"
                value={queryName}
                onChange={(e) => setQueryName(e.target.value)}
                className="w-full rounded-xl bg-slate-50 border border-slate-200 px-3 py-2 text-xs text-slate-800 focus:outline-none focus:border-teal-500 font-medium"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Query FASTA Sequence</label>
              <textarea
                rows={6}
                value={querySeq}
                onChange={(e) => setQuerySeq(e.target.value)}
                placeholder="Paste FASTA or raw sequence here..."
                className="w-full rounded-2xl bg-slate-50 border border-slate-200 p-3 text-xs font-mono text-teal-800 focus:outline-none focus:border-teal-500"
              />
              <span className="text-[11px] text-slate-400 mt-1 block">
                Sequence length: {cleanSequence(querySeq).length} bp
              </span>
            </div>

            <button
              onClick={handleRunBlast}
              disabled={isBlasting}
              className="w-full rounded-2xl bg-slate-900 py-3 text-xs font-bold text-white shadow-md hover:bg-slate-800 disabled:opacity-50 flex items-center justify-center gap-2 tracking-wide uppercase"
            >
              {isBlasting ? (
                <span>Executing Alignment Matrix...</span>
              ) : (
                <>
                  <Play className="h-4 w-4 text-teal-400" />
                  <span>Execute NCBI BLAST Search</span>
                </>
              )}
            </button>
          </div>

          {/* Right Column: BLAST Results & Alignment Inspector */}
          <div className="lg:col-span-7 space-y-6">
            {currentJob ? (
              <>
                {/* Hits Summary Table */}
                <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h3 className="text-base font-extrabold text-slate-900">BLAST Alignment Hits</h3>
                      <p className="text-xs text-slate-500">Job: {currentJob.queryName} • Program: {currentJob.type}</p>
                    </div>
                    <span className="rounded bg-teal-50 px-3 py-1 text-xs font-bold text-teal-700 border border-teal-200">
                      {currentJob.hits.length} Hits Found
                    </span>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead className="bg-slate-50 text-slate-500 border-b border-slate-200">
                        <tr>
                          <th className="p-2.5 font-bold">Accession</th>
                          <th className="p-2.5 font-bold">Description</th>
                          <th className="p-2.5 font-bold">Max Score</th>
                          <th className="p-2.5 font-bold">E-Value</th>
                          <th className="p-2.5 font-bold">Ident %</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {currentJob.hits.map((hit) => (
                          <tr
                            key={hit.id}
                            onClick={() => setSelectedHit(hit)}
                            className={`cursor-pointer transition-colors ${
                              selectedHit?.id === hit.id ? 'bg-teal-50/70 font-semibold' : 'hover:bg-slate-50'
                            }`}
                          >
                            <td className="p-2.5 font-mono text-teal-700 font-bold">{hit.accession}</td>
                            <td className="p-2.5 text-slate-800 max-w-[200px] truncate">{hit.title}</td>
                            <td className="p-2.5 text-emerald-600 font-bold">{hit.score}</td>
                            <td className="p-2.5 text-slate-500 font-mono">{hit.evalue}</td>
                            <td className="p-2.5 text-teal-700 font-bold">{hit.identityPct}%</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Selected Hit Alignment Viewer */}
                {selectedHit && (
                  <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm space-y-4">
                    <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                      <div>
                        <span className="text-xs font-mono text-teal-600 font-bold">{selectedHit.accession}</span>
                        <h4 className="text-sm font-bold text-slate-900">{selectedHit.title}</h4>
                      </div>
                      <a
                        href={`https://www.ncbi.nlm.nih.gov/nuccore/${selectedHit.accession}`}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-1 text-xs text-teal-600 hover:underline font-bold"
                      >
                        <span>NCBI GenBank</span>
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    </div>

                    {/* Alignment Metrics Bar */}
                    <div className="grid grid-cols-4 gap-3 bg-slate-50 border border-slate-200 p-3 rounded-2xl text-center text-xs">
                      <div>
                        <span className="text-slate-400 block font-medium">Bit Score</span>
                        <span className="font-bold text-emerald-600">{selectedHit.score}</span>
                      </div>
                      <div>
                        <span className="text-slate-400 block font-medium">E-Value</span>
                        <span className="font-mono text-teal-700 font-bold">{selectedHit.evalue}</span>
                      </div>
                      <div>
                        <span className="text-slate-400 block font-medium">Identity</span>
                        <span className="font-bold text-teal-700">{selectedHit.identityPct}%</span>
                      </div>
                      <div>
                        <span className="text-slate-400 block font-medium">Query Coverage</span>
                        <span className="font-bold text-indigo-600">{selectedHit.queryCoveragePct}%</span>
                      </div>
                    </div>

                    {/* Nucleotide Match Viewer */}
                    <div>
                      <span className="text-xs font-bold text-slate-700 block mb-2">Sequence Alignment Track</span>
                      <div className="overflow-x-auto rounded-2xl bg-slate-900 text-white p-4 font-mono text-xs space-y-1">
                        <div className="text-teal-300 flex">
                          <span className="w-16 text-slate-400 shrink-0">Query:</span>
                          <span className="tracking-widest">{selectedHit.alignment.querySeq}</span>
                        </div>
                        <div className="text-emerald-400 flex">
                          <span className="w-16 text-slate-400 shrink-0">Match:</span>
                          <span className="tracking-widest">{selectedHit.alignment.matchSeq}</span>
                        </div>
                        <div className="text-purple-300 flex">
                          <span className="w-16 text-slate-400 shrink-0">Sbjct:</span>
                          <span className="tracking-widest">{selectedHit.alignment.subjectSeq}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </>
            ) : (
              <div className="flex h-64 items-center justify-center rounded-3xl border border-dashed border-slate-300 bg-white text-slate-400 text-xs">
                Run a BLAST search to inspect sequence alignment scores.
              </div>
            )}
          </div>
        </div>
      )}

      {/* Tab 2: Entrez Gene Explorer */}
      {activeTab === 'gene' && (
        <div className="space-y-6">
          {/* Gene Search Bar */}
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm flex items-center gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3.5 top-3.5 h-4 w-4 text-slate-400" />
              <input
                type="text"
                placeholder="Search Gene Symbol (e.g. TP53, BRCA1, EGFR, S-Protein)..."
                value={geneSearchTerm}
                onChange={(e) => setGeneSearchTerm(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleGeneSearch(geneSearchTerm)}
                className="w-full rounded-2xl bg-slate-50 border border-slate-200 pl-10 pr-4 py-2.5 text-xs text-slate-800 focus:outline-none focus:border-teal-500 font-medium"
              />
            </div>
            <button
              onClick={() => handleGeneSearch(geneSearchTerm)}
              className="rounded-2xl bg-slate-900 px-6 py-2.5 text-xs font-bold text-white shadow hover:bg-slate-800 uppercase tracking-wide"
            >
              Search Gene
            </button>
          </div>

          {/* Gene Info Inspector */}
          {selectedGene && (
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-100 pb-4 gap-4">
                <div>
                  <div className="flex items-center gap-3">
                    <h2 className="text-2xl font-extrabold text-slate-900">{selectedGene.symbol}</h2>
                    <span className="rounded bg-teal-50 px-2.5 py-0.5 text-xs font-bold text-teal-700 border border-teal-200">
                      ID: {selectedGene.id}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 font-medium mt-1">{selectedGene.name}</p>
                </div>
                <div className="text-right text-xs">
                  <span className="text-slate-400 block">Organism & Locus</span>
                  <span className="font-bold text-teal-700">{selectedGene.organism} • {selectedGene.locus}</span>
                </div>
              </div>

              {/* Coordinates & Exon Bar */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4 text-xs">
                  <span className="text-slate-400 block mb-1">Genomic Coordinates</span>
                  <span className="font-mono font-bold text-slate-900">
                    {selectedGene.chr}:{selectedGene.start.toLocaleString()}-{selectedGene.end.toLocaleString()} ({selectedGene.strand})
                  </span>
                </div>
                <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4 text-xs">
                  <span className="text-slate-400 block mb-1">Exon Count</span>
                  <span className="font-bold text-teal-700 text-base">{selectedGene.exonCount} Exons</span>
                </div>
                <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4 text-xs">
                  <span className="text-slate-400 block mb-1">Known ClinVar Variants</span>
                  <span className="font-bold text-amber-600 text-base">{selectedGene.variantsCount} Variants</span>
                </div>
              </div>

              {/* Functional Summary */}
              <div>
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Entrez Summary</h3>
                <p className="text-xs text-slate-600 leading-relaxed rounded-2xl bg-slate-50 border border-slate-200 p-4">
                  {selectedGene.summary}
                </p>
              </div>

              {/* RefSeq Transcripts */}
              <div>
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">RefSeq Transcripts</h3>
                <div className="space-y-2">
                  {selectedGene.transcripts.map((t) => (
                    <div key={t.id} className="flex items-center justify-between rounded-2xl bg-slate-50 border border-slate-200 p-3 text-xs">
                      <div className="flex items-center gap-2">
                        <span className="font-mono font-bold text-teal-700">{t.id}</span>
                        <span className="text-slate-700 font-medium">{t.name}</span>
                      </div>
                      <span className="font-mono text-slate-500">{t.bpLength} bp</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Tab 3: SRA & GEO Datasets */}
      {activeTab === 'sra' && (
        <div className="space-y-6">
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm flex items-center gap-4">
            <div className="relative flex-1">
              <Database className="absolute left-3.5 top-3.5 h-4 w-4 text-slate-400" />
              <input
                type="text"
                placeholder="Enter SRA Accession (e.g. SRR11092056, PRJNA605907)..."
                value={sraTerm}
                onChange={(e) => setSraTerm(e.target.value)}
                className="w-full rounded-2xl bg-slate-50 border border-slate-200 pl-10 pr-4 py-2.5 text-xs text-slate-800 focus:outline-none focus:border-teal-500 font-medium"
              />
            </div>
            <button
              onClick={handleSraSearch}
              className="rounded-2xl bg-slate-900 px-6 py-2.5 text-xs font-bold text-white shadow hover:bg-slate-800 uppercase tracking-wide"
            >
              Fetch SRA Dataset
            </button>
          </div>

          {sraResult && (
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm space-y-4">
              <h3 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
                <Database className="h-5 w-5 text-teal-600" />
                <span>Sequence Read Archive (SRA) Dataset Metadata</span>
              </h3>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="rounded-2xl bg-slate-50 border border-slate-200 p-3 text-xs">
                  <span className="text-slate-400 block mb-1">Accession</span>
                  <span className="font-bold text-teal-700 font-mono">{sraResult.accession}</span>
                </div>
                <div className="rounded-2xl bg-slate-50 border border-slate-200 p-3 text-xs">
                  <span className="text-slate-400 block mb-1">Instrument</span>
                  <span className="font-bold text-slate-800">{sraResult.instrument}</span>
                </div>
                <div className="rounded-2xl bg-slate-50 border border-slate-200 p-3 text-xs">
                  <span className="text-slate-400 block mb-1">Total Reads</span>
                  <span className="font-bold text-emerald-600">{sraResult.totalReads}</span>
                </div>
                <div className="rounded-2xl bg-slate-50 border border-slate-200 p-3 text-xs">
                  <span className="text-slate-400 block mb-1">Total Size</span>
                  <span className="font-bold text-indigo-600">{sraResult.totalMbase}</span>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
