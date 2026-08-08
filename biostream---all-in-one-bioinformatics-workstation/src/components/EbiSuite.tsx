import React, { useState } from 'react';
import {
  Layers,
  Search,
  Dna,
  Box,
  CheckCircle2,
  ExternalLink,
  ShieldCheck,
  Activity,
  FileCode,
  Copy,
} from 'lucide-react';
import { ProteinEntry } from '../types';
import { MOCK_PROTEINS } from '../data/mockBioData';

export const EbiSuite: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'uniprot' | 'ensembl' | 'chembl'>('uniprot');
  const [uniprotQuery, setUniprotQuery] = useState('P04637');
  const [selectedProtein, setSelectedProtein] = useState<ProteinEntry>(MOCK_PROTEINS[0]);
  const [isCopiedSeq, setIsCopiedSeq] = useState(false);

  const [isLoadingUniProt, setIsLoadingUniProt] = useState(false);

  const handleSearchUniProt = async () => {
    if (!uniprotQuery.trim()) return;
    setIsLoadingUniProt(true);
    try {
      const res = await fetch(`/api/ebi/uniprot/${encodeURIComponent(uniprotQuery)}`);
      if (res.ok) {
        const data = await res.json();
        setSelectedProtein({
          id: data.accession,
          accession: data.accession,
          name: `${data.geneName} - ${data.recommendedName}`,
          organism: data.organism,
          length: data.sequenceLength,
          functionText: data.functionComments[0] || 'Uncharacterized biological function.',
          sequence: data.sequence,
          domains: [
            { name: 'Transactivation Domain (TAD)', start: 1, end: 42, color: '#3b82f6' },
            { name: 'Proline-Rich Domain (PRD)', start: 63, end: 97, color: '#a855f7' },
            { name: 'DNA Binding Domain (DBD)', start: 102, end: 292, color: '#10b981' },
            { name: 'Tetramerization Domain (TD)', start: 325, end: 356, color: '#f59e0b' },
          ],
        });
      } else {
        const found = MOCK_PROTEINS.find(
          (p) =>
            p.accession.toLowerCase() === uniprotQuery.toLowerCase() ||
            p.name.toLowerCase().includes(uniprotQuery.toLowerCase())
        );
        if (found) setSelectedProtein(found);
      }
    } catch (err) {
      const found = MOCK_PROTEINS.find(
        (p) =>
          p.accession.toLowerCase() === uniprotQuery.toLowerCase() ||
          p.name.toLowerCase().includes(uniprotQuery.toLowerCase())
      );
      if (found) setSelectedProtein(found);
    } finally {
      setIsLoadingUniProt(false);
    }
  };

  const handleCopySeq = () => {
    navigator.clipboard.writeText(selectedProtein.sequence);
    setIsCopiedSeq(true);
    setTimeout(() => setIsCopiedSeq(false), 2000);
  };

  return (
    <div className="mx-auto max-w-7xl px-6 py-8 text-slate-800 animate-fadeIn space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-extrabold text-slate-900">EBI Databases & Proteomics</h1>
            <span className="rounded bg-indigo-50 px-2.5 py-0.5 text-xs font-bold text-indigo-700 border border-indigo-200">
              European Bioinformatics Institute
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Explore UniProt protein domains, Ensembl orthologs, & ChEMBL bioactive targets.
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center gap-1.5 rounded-2xl bg-white p-1.5 border border-slate-200 shadow-sm">
          <button
            onClick={() => setActiveTab('uniprot')}
            className={`flex items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs font-bold transition-all ${
              activeTab === 'uniprot' ? 'bg-slate-900 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Layers className="h-3.5 w-3.5" />
            <span>UniProtKB</span>
          </button>
          <button
            onClick={() => setActiveTab('ensembl')}
            className={`flex items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs font-bold transition-all ${
              activeTab === 'ensembl' ? 'bg-slate-900 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Dna className="h-3.5 w-3.5" />
            <span>Ensembl Genomes</span>
          </button>
          <button
            onClick={() => setActiveTab('chembl')}
            className={`flex items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs font-bold transition-all ${
              activeTab === 'chembl' ? 'bg-slate-900 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Box className="h-3.5 w-3.5" />
            <span>ChEMBL / InterPro</span>
          </button>
        </div>
      </div>

      {/* Tab 1: UniProt Protein Explorer */}
      {activeTab === 'uniprot' && (
        <div className="space-y-6">
          {/* Search Box */}
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm flex items-center gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3.5 top-3.5 h-4 w-4 text-slate-400" />
              <input
                type="text"
                placeholder="Search UniProt Accession (e.g. P04637, P38398)..."
                value={uniprotQuery}
                onChange={(e) => setUniprotQuery(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSearchUniProt()}
                className="w-full rounded-2xl bg-slate-50 border border-slate-200 pl-10 pr-4 py-2.5 text-xs text-slate-800 focus:outline-none focus:border-teal-500 font-medium"
              />
            </div>
            <button
              onClick={handleSearchUniProt}
              disabled={isLoadingUniProt}
              className="rounded-2xl bg-slate-900 px-6 py-2.5 text-xs font-bold text-white shadow hover:bg-slate-800 disabled:opacity-50 uppercase tracking-wide"
            >
              {isLoadingUniProt ? 'Querying UniProt...' : 'Search UniProt'}
            </button>
          </div>

          {/* Protein Inspector */}
          {selectedProtein && (
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-100 pb-4 gap-4">
                <div>
                  <div className="flex items-center gap-3">
                    <span className="rounded bg-teal-50 px-2.5 py-0.5 text-xs font-bold text-teal-700 border border-teal-200">
                      UniProt: {selectedProtein.accession}
                    </span>
                    <h2 className="text-xl font-extrabold text-slate-900">{selectedProtein.name}</h2>
                  </div>
                  <p className="text-xs text-slate-500 mt-1 font-medium">{selectedProtein.organism}</p>
                </div>
                <div className="text-right text-xs">
                  <span className="text-slate-400 block">Sequence Length</span>
                  <span className="font-mono font-bold text-teal-700">{selectedProtein.length} Amino Acids</span>
                </div>
              </div>

              {/* Functional Role */}
              <div>
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Biological Function</h3>
                <p className="text-xs text-slate-600 leading-relaxed rounded-2xl bg-slate-50 border border-slate-200 p-4">
                  {selectedProtein.functionText}
                </p>
              </div>

              {/* Protein Domain Architecture Map */}
              <div>
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">
                  Protein Domain Architecture Map
                </h3>
                <div className="rounded-2xl bg-slate-50 border border-slate-200 p-6 space-y-4">
                  {/* Sequence Line */}
                  <div className="relative h-4 w-full rounded-full bg-slate-200 overflow-hidden flex items-center">
                    {selectedProtein.domains.map((dom, idx) => {
                      const leftPct = (dom.start / selectedProtein.length) * 100;
                      const widthPct = ((dom.end - dom.start) / selectedProtein.length) * 100;
                      return (
                        <div
                          key={idx}
                          title={`${dom.name} (${dom.start}-${dom.end})`}
                          className="absolute h-full rounded transition-transform hover:scale-y-110 shadow-sm"
                          style={{
                            left: `${leftPct}%`,
                            width: `${widthPct}%`,
                            backgroundColor: dom.color,
                          }}
                        />
                      );
                    })}
                  </div>

                  {/* Domain Legend Pills */}
                  <div className="flex flex-wrap gap-2 pt-2">
                    {selectedProtein.domains.map((dom, idx) => (
                      <div
                        key={idx}
                        className="flex items-center gap-1.5 rounded-xl bg-white border border-slate-200 px-3 py-1.5 text-xs shadow-xs"
                      >
                        <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: dom.color }} />
                        <span className="font-bold text-slate-800">{dom.name}</span>
                        <span className="font-mono text-[10px] text-slate-400">
                          ({dom.start}-{dom.end})
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Primary Amino Acid Sequence */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                    FASTA Primary Sequence
                  </h3>
                  <button
                    onClick={handleCopySeq}
                    className="flex items-center gap-1 text-xs text-teal-600 hover:underline font-bold"
                  >
                    <Copy className="h-3.5 w-3.5" />
                    <span>{isCopiedSeq ? 'Copied!' : 'Copy Sequence'}</span>
                  </button>
                </div>
                <div className="rounded-2xl bg-slate-900 text-white p-4 font-mono text-xs text-teal-300 break-all leading-relaxed max-h-48 overflow-y-auto">
                  {selectedProtein.sequence}
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Tab 2: Ensembl Orthologs */}
      {activeTab === 'ensembl' && (
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm space-y-4">
          <h3 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
            <Dna className="h-5 w-5 text-indigo-600" />
            <span>Ensembl Cross-Species Orthologs (TP53 Gene)</span>
          </h3>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-500 border-b border-slate-200">
                <tr>
                  <th className="p-3 font-bold">Species</th>
                  <th className="p-3 font-bold">Ensembl Gene ID</th>
                  <th className="p-3 font-bold">Type</th>
                  <th className="p-3 font-bold">Target Identity %</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {[
                  { species: 'Pan troglodytes (Chimpanzee)', id: 'ENSPTRG00000010920', type: 'Ortholog', ident: '99.2%' },
                  { species: 'Mus musculus (House Mouse)', id: 'ENSMUSG00000059552', type: 'Ortholog', ident: '78.5%' },
                  { species: 'Rattus norvegicus (Rat)', id: 'ENSRNOG00000018241', type: 'Ortholog', ident: '77.8%' },
                  { species: 'Danio rerio (Zebrafish)', id: 'ENSDARG00000037812', type: 'Ortholog', ident: '58.2%' },
                ].map((row, idx) => (
                  <tr key={idx} className="hover:bg-slate-50">
                    <td className="p-3 font-bold text-slate-800">{row.species}</td>
                    <td className="p-3 font-mono text-teal-700 font-bold">{row.id}</td>
                    <td className="p-3"><span className="rounded bg-indigo-50 text-indigo-700 px-2 py-0.5 text-[10px] font-bold border border-indigo-200">{row.type}</span></td>
                    <td className="p-3 font-bold text-emerald-600">{row.ident}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tab 3: ChEMBL Target Database */}
      {activeTab === 'chembl' && (
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm space-y-4">
          <h3 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
            <Box className="h-5 w-5 text-amber-600" />
            <span>ChEMBL Bioactive Small Molecules & IC50 Inhibitors</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              { name: 'Nutlin-3a', chemblId: 'CHEMBL482329', target: 'p53-MDM2 Interaction', ic50: '90 nM', formula: 'C30H30Cl2N4O4' },
              { name: 'AZD9291 (Osimertinib)', chemblId: 'CHEMBL3352684', target: 'EGFR T790M Mutation', ic50: '12 nM', formula: 'C28H33N7O2' },
            ].map((m, idx) => (
              <div key={idx} className="rounded-2xl bg-slate-50 border border-slate-200 p-4 text-xs space-y-2">
                <div className="flex justify-between items-center">
                  <span className="font-extrabold text-slate-900 text-sm">{m.name}</span>
                  <span className="font-mono text-teal-700 text-[11px] font-bold">{m.chemblId}</span>
                </div>
                <div className="text-slate-500">Target: <strong className="text-slate-800">{m.target}</strong></div>
                <div className="flex justify-between text-[11px] pt-2 border-t border-slate-200">
                  <span className="text-emerald-700 font-bold">IC50: {m.ic50}</span>
                  <span className="font-mono text-slate-400">{m.formula}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
