import React, { useState } from 'react';
import {
  BookOpen,
  Search,
  ExternalLink,
  Copy,
  CheckCircle2,
  Bookmark,
  FileText,
} from 'lucide-react';
import { PubMedArticle } from '../types';
import { MOCK_PUBMED_ARTICLES } from '../data/mockBioData';

export const LiteratureSearch: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('TP53 mutation cancer driver');
  const [articles, setArticles] = useState<PubMedArticle[]>(MOCK_PUBMED_ARTICLES);
  const [copiedPmid, setCopiedPmid] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSearchPubMed = async () => {
    if (!searchTerm.trim()) return;
    setIsLoading(true);
    try {
      const res = await fetch(`/api/ncbi/pubmed?q=${encodeURIComponent(searchTerm)}&retmax=10`);
      if (!res.ok) {
        throw new Error('Failed to fetch articles from NCBI PubMed');
      }
      const data = await res.json();
      if (data.articles && data.articles.length > 0) {
        setArticles(data.articles);
      } else {
        alert(`No articles found for "${searchTerm}" on NCBI PubMed.`);
      }
    } catch (err: any) {
      console.error('PubMed fetch error:', err);
      alert('Could not connect to NCBI PubMed backend service.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopyBibtex = (pmid: string, bibtex: string) => {
    navigator.clipboard.writeText(bibtex);
    setCopiedPmid(pmid);
    setTimeout(() => setCopiedPmid(null), 2000);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 text-slate-100 animate-fadeIn space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-black text-white">NCBI PubMed Literature Search</h1>
            <span className="rounded bg-blue-500/20 px-2 py-0.5 text-xs font-bold text-blue-300 border border-blue-500/30">
              35 Million+ PubMed Citations
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Search peer-reviewed papers, view abstracts, export BibTeX/RIS citations, & access PubMed Central full texts.
          </p>
        </div>
      </div>

      {/* Search Bar */}
      <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-xl flex items-center gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3.5 top-3 h-4 w-4 text-slate-500" />
          <input
            type="text"
            placeholder="Search keywords, authors, PMID, or DOI (e.g. TP53, CRISPR-Cas9, SARS-CoV-2)..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSearchPubMed()}
            className="w-full rounded-xl bg-slate-950 border border-slate-800 pl-10 pr-4 py-2.5 text-xs text-white focus:outline-none focus:border-blue-500"
          />
        </div>
        <button
          onClick={handleSearchPubMed}
          disabled={isLoading}
          className="rounded-xl bg-blue-600 px-5 py-2.5 text-xs font-bold text-white shadow hover:bg-blue-500 disabled:opacity-50"
        >
          {isLoading ? 'Querying NCBI...' : 'Search PubMed'}
        </button>
      </div>

      {/* Articles Feed */}
      <div className="space-y-4">
        {articles.map((art) => (
          <div key={art.pmid} className="rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-xl space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <span className="rounded bg-blue-500/20 px-2 py-0.5 text-xs font-bold text-blue-300 border border-blue-500/30">
                  PMID: {art.pmid}
                </span>
                <span className="text-xs font-mono text-slate-400">{art.journal} ({art.year})</span>
              </div>
              <a
                href={`https://pubmed.ncbi.nlm.nih.gov/${art.pmid}/`}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1 text-xs text-cyan-400 hover:underline"
              >
                <span>Read on NCBI PubMed</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>

            <h3 className="text-base font-bold text-white leading-snug">{art.title}</h3>
            <div className="text-xs text-slate-400 font-medium">Authors: {art.authors.join(', ')}</div>

            <p className="text-xs text-slate-300 leading-relaxed rounded-xl bg-slate-950 border border-slate-800 p-4">
              {art.abstract}
            </p>

            <div className="flex items-center justify-between pt-2 text-xs">
              <span className="font-mono text-slate-500">DOI: {art.doi}</span>
              <button
                onClick={() => handleCopyBibtex(art.pmid, art.bibtex)}
                className="flex items-center gap-1.5 rounded-lg bg-slate-800 px-3 py-1.5 font-semibold text-slate-200 hover:bg-slate-700"
              >
                <Copy className="h-3.5 w-3.5" />
                <span>{copiedPmid === art.pmid ? 'BibTeX Copied!' : 'Copy BibTeX'}</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
