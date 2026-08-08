import React from 'react';
import {
  Search,
  Dna,
  Layers,
  Box,
  Terminal,
  BookOpen,
  BrainCircuit,
  Zap,
  Crown,
  Activity,
  HardDrive,
  FileCode,
  ArrowRight,
  Database,
  CheckCircle2,
} from 'lucide-react';
import { User } from '../types';
import { MOCK_BLAST_JOBS, MOCK_GENES, MOCK_PDB_STRUCTURES } from '../data/mockBioData';

interface DashboardViewProps {
  user: User | null;
  onNavigate: (tab: string) => void;
  onOpenSubscriptionModal: () => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  user,
  onNavigate,
  onOpenSubscriptionModal,
}) => {
  const toolsList = [
    {
      id: 'ncbi',
      title: 'NCBI BLAST & Entrez',
      desc: 'Run blastn/blastp alignments against GenBank & RefSeq databases.',
      icon: Search,
      color: 'from-emerald-500 to-teal-600',
      tag: 'GenBank / RefSeq',
    },
    {
      id: 'genome',
      title: 'Genome Browser',
      desc: 'Pan, zoom & inspect genomic tracks, exons, variants, & GC content.',
      icon: Dna,
      color: 'from-cyan-500 to-indigo-600',
      tag: 'Multi-track',
    },
    {
      id: 'ebi',
      title: 'EBI UniProt & Ensembl',
      desc: 'Explore protein domains, subcellular localization, & ChEMBL targets.',
      icon: Layers,
      color: 'from-indigo-500 to-purple-600',
      tag: 'UniProt / Ensembl',
    },
    {
      id: '3d-pdb',
      title: '3D Molecular Viewer',
      desc: 'Interactive 3D structure rendering of PDB proteins and DNA complexes.',
      icon: Box,
      color: 'from-amber-500 to-orange-600',
      tag: '3D PDB Render',
    },
    {
      id: 'tools',
      title: 'Lab Tools & Alignments',
      desc: 'Pairwise Needleman-Wunsch, 6-frame translation, & PCR primer design.',
      icon: Box,
      color: 'from-rose-500 to-pink-600',
      tag: 'Algorithms',
    },
    {
      id: 'workflows',
      title: 'Galaxy Workflows & Sandbox',
      desc: 'Construct NGS pipelines & run BioPython / R scripts in live sandbox.',
      icon: Terminal,
      color: 'from-fuchsia-500 to-purple-700',
      tag: 'BioPython / R',
    },
    {
      id: 'literature',
      title: 'PubMed Literature Search',
      desc: 'Search 35M+ papers, generate BibTeX citations, & read abstracts.',
      icon: BookOpen,
      color: 'from-blue-600 to-indigo-700',
      tag: 'NCBI PubMed',
    },
    {
      id: 'bio-ai',
      title: 'BioAI Scholar Assistant',
      desc: 'Gemini 3.6 Flash powered AI assistant for mutation & sequence insights.',
      icon: BrainCircuit,
      color: 'from-teal-600 to-emerald-600',
      tag: 'Gemini 3.6 Flash',
    },
  ];

  return (
    <div className="mx-auto max-w-7xl px-6 py-8 text-slate-800 animate-fadeIn space-y-8">
      {/* Top Stats Grid from Sleek Interface Theme */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200/80">
          <p className="text-xs text-slate-400 font-bold uppercase mb-1">Active Jobs</p>
          <p className="text-2xl font-black text-slate-800">{user?.blastJobsRun || 12}</p>
          <div className="h-1.5 w-full bg-slate-100 rounded-full mt-3 overflow-hidden">
            <div className="bg-indigo-500 h-full w-[65%] rounded-full"></div>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200/80">
          <p className="text-xs text-slate-400 font-bold uppercase mb-1">Storage Use</p>
          <p className="text-2xl font-black text-slate-800">
            {(user?.storageUsedMb || 120) / 1000 < 1 ? `${user?.storageUsedMb || 120} MB` : `${((user?.storageUsedMb || 120) / 1000).toFixed(1)} TB`}{' '}
            <span className="text-xs text-slate-400 font-medium">/ {user?.maxStorageMb || 500} MB</span>
          </p>
          <div className="h-1.5 w-full bg-slate-100 rounded-full mt-3 overflow-hidden">
            <div className="bg-teal-500 h-full w-[42%] rounded-full"></div>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200/80">
          <p className="text-xs text-slate-400 font-bold uppercase mb-1">AI Quota Requests</p>
          <p className="text-2xl font-black text-slate-800">{user?.queriesUsed || 12} <span className="text-xs text-slate-400 font-medium">/ {user?.maxQueries || 50}</span></p>
          <div className="h-1.5 w-full bg-slate-100 rounded-full mt-3 overflow-hidden">
            <div className="bg-amber-400 h-full w-[80%] rounded-full"></div>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200/80">
          <p className="text-xs text-slate-400 font-bold uppercase mb-1">Saved Sequences</p>
          <p className="text-2xl font-black text-slate-800">{user?.savedSequencesCount || 24}</p>
          <div className="h-1.5 w-full bg-slate-100 rounded-full mt-3 overflow-hidden">
            <div className="bg-emerald-500 h-full w-[82%] rounded-full"></div>
          </div>
        </div>
      </div>

      {/* Hero Workspace Section & Membership Side Card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Active Workspace Banner / Genome Mini View */}
        <div className="lg:col-span-8 flex flex-col gap-6">
          <div className="bg-white rounded-3xl shadow-sm border border-slate-200/80 p-6 flex flex-col flex-1">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="font-extrabold text-slate-800 text-lg">Active Workspace: Chromosome 17 (TP53 Region)</h2>
                <p className="text-xs text-slate-400 mt-0.5">High-throughput sequence visualization & annotation track</p>
              </div>
              <div className="flex gap-2">
                <span className="px-2.5 py-1 bg-slate-100 text-slate-600 text-[10px] rounded-md font-bold border border-slate-200">GRCh38.p14</span>
                <span className="px-2.5 py-1 bg-teal-50 text-teal-600 text-[10px] rounded-md font-bold uppercase border border-teal-200">Live Data</span>
              </div>
            </div>

            <div className="flex-1 bg-slate-50/80 rounded-2xl border border-dashed border-slate-300 p-5 relative overflow-hidden min-h-[220px] flex flex-col justify-between">
              <div className="space-y-3">
                <div className="h-10 w-full bg-white rounded-xl border border-slate-200 flex items-center px-4 shadow-xs">
                  <div className="h-2.5 w-full bg-slate-100 rounded-full overflow-hidden flex gap-1">
                    <div className="w-2/12 bg-indigo-500 rounded-full"></div>
                    <div className="w-1/12 bg-slate-200 rounded-full"></div>
                    <div className="w-3/12 bg-emerald-500 rounded-full"></div>
                    <div className="w-2/12 bg-teal-400 rounded-full"></div>
                    <div className="w-1/12 bg-amber-400 rounded-full"></div>
                  </div>
                </div>

                <div className="h-10 w-full bg-white rounded-xl border border-slate-200 flex items-center px-4 shadow-xs">
                  <div className="h-2.5 w-full bg-slate-100 rounded-full overflow-hidden flex gap-1">
                    <div className="w-3/12 bg-amber-400 rounded-full"></div>
                    <div className="w-2/12 bg-slate-200 rounded-full"></div>
                    <div className="w-4/12 bg-teal-500 rounded-full"></div>
                    <div className="w-1/12 bg-indigo-400 rounded-full"></div>
                  </div>
                </div>
              </div>

              <div className="pt-6 text-center">
                <p className="text-xs font-mono text-slate-400 uppercase tracking-widest">[ Interactive Genome Browser Viewport Active ]</p>
                <button
                  onClick={() => onNavigate('genome')}
                  className="mt-3 inline-flex items-center gap-1.5 px-4 py-2 bg-slate-900 text-white font-bold text-xs rounded-xl hover:bg-slate-800 transition-all shadow-sm"
                >
                  <Dna className="w-3.5 h-3.5 text-teal-400" />
                  <span>Launch Full Genome Browser Track</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Upgrade Membership Side Panel */}
        <div className="lg:col-span-4 bg-white rounded-3xl shadow-xl border border-slate-200 p-6 flex flex-col justify-between gap-4">
          <div>
            <h2 className="text-lg font-extrabold text-slate-800 text-center mb-1">Upgrade Membership</h2>
            <p className="text-xs text-slate-400 text-center mb-4">Unlock high-performance compute & cloud storage</p>

            <div className="space-y-3">
              {/* Plan 1 */}
              <div
                onClick={onOpenSubscriptionModal}
                className="p-3.5 rounded-2xl border-2 border-slate-100 hover:border-indigo-200 cursor-pointer transition-all bg-slate-50/50"
              >
                <div className="flex justify-between items-center">
                  <div>
                    <p className="font-bold text-slate-800 text-sm">Trial Access</p>
                    <p className="text-[11px] text-slate-500">1 Month Free • Basic HPC</p>
                  </div>
                  <p className="text-lg font-black text-slate-900">$0</p>
                </div>
              </div>

              {/* Plan 2 Highlighted */}
              <div
                onClick={onOpenSubscriptionModal}
                className="p-3.5 rounded-2xl border-2 border-teal-500 bg-teal-50/60 cursor-pointer transition-all relative shadow-sm"
              >
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-teal-500 text-white text-[9px] px-3 py-0.5 rounded-full font-extrabold uppercase tracking-wider shadow-md">
                  POPULAR
                </div>
                <div className="flex justify-between items-center">
                  <div>
                    <p className="font-bold text-teal-950 text-sm">Pro Researcher</p>
                    <p className="text-[11px] text-teal-700 font-medium">4 Months Unlimited • 5GB Storage</p>
                  </div>
                  <p className="text-lg font-black text-teal-950">$25</p>
                </div>
              </div>

              {/* Plan 3 */}
              <div
                onClick={onOpenSubscriptionModal}
                className="p-3.5 rounded-2xl border-2 border-slate-100 hover:border-emerald-200 cursor-pointer transition-all bg-slate-50/50"
              >
                <div className="flex justify-between items-center">
                  <div>
                    <p className="font-bold text-slate-800 text-sm">Ultimate Lab</p>
                    <p className="text-[11px] text-slate-500">12 Months Premium • 50GB Cloud</p>
                  </div>
                  <p className="text-lg font-black text-slate-900">$70</p>
                </div>
              </div>
            </div>
          </div>

          <div>
            <button
              onClick={onOpenSubscriptionModal}
              className="w-full py-3 bg-slate-900 text-white font-bold rounded-2xl hover:bg-slate-800 transition-colors shadow-md text-xs tracking-wide uppercase"
            >
              CONTINUE WITH SELECTION
            </button>
            <div className="mt-3 flex items-center justify-center gap-2 p-2 bg-indigo-50/80 rounded-xl border border-indigo-100">
              <CheckCircle2 className="w-4 h-4 text-indigo-600" />
              <span className="text-[10px] font-semibold text-indigo-700">Synced with NCBI Entrez & EBI UniProt</span>
            </div>
          </div>
        </div>
      </div>

      {/* Tools & Modules Grid */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-extrabold text-slate-800 flex items-center gap-2">
            <Activity className="h-5 w-5 text-teal-600" />
            <span>Bioinformatics Workstation Modules</span>
          </h2>
          <span className="text-xs font-semibold text-slate-400">8 Integrated Suite Tools</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {toolsList.map((tool) => {
            const Icon = tool.icon;
            return (
              <div
                key={tool.id}
                onClick={() => onNavigate(tool.id)}
                className="group relative cursor-pointer rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition-all hover:-translate-y-1 hover:border-teal-300 hover:shadow-md flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div className={`flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${tool.color} text-white shadow-sm`}>
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[10px] font-bold text-slate-500 border border-slate-200">
                      {tool.tag}
                    </span>
                  </div>

                  <h3 className="text-sm font-bold text-slate-900 group-hover:text-teal-600 transition-colors">
                    {tool.title}
                  </h3>
                  <p className="mt-1.5 text-xs text-slate-500 leading-relaxed">
                    {tool.desc}
                  </p>
                </div>

                <div className="mt-4 flex items-center gap-1 text-xs font-bold text-teal-600 group-hover:translate-x-1 transition-transform pt-3 border-t border-slate-100">
                  <span>Open Tool</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom Reference Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Reference Genes Card */}
        <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-extrabold text-slate-800 flex items-center gap-2">
              <Dna className="h-5 w-5 text-emerald-600" />
              <span>Reference Genes & Targets</span>
            </h3>
            <button onClick={() => onNavigate('ncbi')} className="text-xs font-bold text-teal-600 hover:underline">
              View in NCBI
            </button>
          </div>

          <div className="space-y-3">
            {MOCK_GENES.map((gene) => (
              <div
                key={gene.id}
                onClick={() => onNavigate('ncbi')}
                className="flex items-center justify-between rounded-xl bg-slate-50 border border-slate-200 p-3 text-xs hover:border-teal-300 cursor-pointer transition-colors"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-slate-900 text-sm">{gene.symbol}</span>
                    <span className="text-slate-500 text-[11px]">{gene.name}</span>
                  </div>
                  <div className="text-[11px] text-slate-400 mt-0.5">
                    {gene.organism} • {gene.chr}:{gene.start.toLocaleString()}-{gene.end.toLocaleString()}
                  </div>
                </div>
                <span className="rounded bg-teal-50 border border-teal-200 px-2 py-1 font-mono text-[10px] text-teal-700 font-bold">
                  {gene.exonCount} Exons
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* 3D PDB Datasets Card */}
        <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-extrabold text-slate-800 flex items-center gap-2">
              <Box className="h-5 w-5 text-amber-500" />
              <span>RCSB 3D Molecule Datasets</span>
            </h3>
            <button onClick={() => onNavigate('3d-pdb')} className="text-xs font-bold text-teal-600 hover:underline">
              3D Render Engine
            </button>
          </div>

          <div className="space-y-3">
            {MOCK_PDB_STRUCTURES.map((pdb) => (
              <div
                key={pdb.pdbId}
                onClick={() => onNavigate('3d-pdb')}
                className="flex items-center justify-between rounded-xl bg-slate-50 border border-slate-200 p-3 text-xs hover:border-amber-300 cursor-pointer transition-colors"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="rounded bg-amber-50 px-2 py-0.5 font-bold text-amber-700 border border-amber-200">
                      PDB: {pdb.pdbId}
                    </span>
                    <span className="font-bold text-slate-900 max-w-[220px] truncate">{pdb.title}</span>
                  </div>
                  <div className="text-[11px] text-slate-500 mt-1">
                    {pdb.organism} • {pdb.method} ({pdb.resolution})
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 text-slate-400 shrink-0" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
