export type UserRole = 'user' | 'admin';

export type PlanType = 'free_trial' | 'pro' | 'annual';

export interface User {
  id: string;
  name: string;
  email: string;
  avatarUrl: string;
  role: UserRole;
  plan: PlanType;
  planStartDate: string;
  planExpiryDate: string;
  queriesUsed: number;
  maxQueries: number;
  storageUsedMb: number;
  maxStorageMb: number;
  blastJobsRun: number;
  savedSequencesCount: number;
}

export interface SubscriptionPlan {
  id: PlanType;
  title: string;
  priceDisplay: string;
  billingPeriod: string;
  durationMonths: number;
  popular?: boolean;
  badge?: string;
  description: string;
  features: string[];
}

export interface BlastHit {
  id: string;
  accession: string;
  title: string;
  organism: string;
  score: number;
  evalue: number;
  identityPct: number;
  queryCoveragePct: number;
  alignment: {
    querySeq: string;
    matchSeq: string;
    subjectSeq: string;
    startPos: number;
    endPos: number;
  };
}

export interface BlastJob {
  id: string;
  type: 'blastn' | 'blastp';
  queryName: string;
  querySeq: string;
  database: string;
  createdAt: string;
  status: 'queued' | 'running' | 'completed' | 'failed';
  hits: BlastHit[];
}

export interface GeneEntry {
  id: string;
  symbol: string;
  name: string;
  organism: string;
  chr: string;
  start: number;
  end: number;
  strand: '+' | '-';
  locus: string;
  summary: string;
  exonCount: number;
  transcripts: {
    id: string;
    name: string;
    bpLength: number;
    proteinId?: string;
  }[];
  variantsCount: number;
}

export interface ProteinEntry {
  id: string;
  accession: string;
  name: string;
  organism: string;
  length: number;
  sequence: string;
  functionText: string;
  subcellularLocation: string;
  domains: {
    name: string;
    start: number;
    end: number;
    type: string;
    color: string;
  }[];
}

export interface PdbStructure {
  pdbId: string;
  title: string;
  organism: string;
  method: string;
  resolution: string;
  chainCount: number;
  residueCount: number;
  structureType: 'DNA' | 'Protein' | 'Complex' | 'RNA';
  description: string;
}

export interface LiteraturePaper {
  pmid: string;
  title: string;
  authors: string;
  source: string;
  pubdate: string;
  doi?: string;
  snippet: string;
  abstractText?: string;
}

export interface PubMedArticle {
  pmid: string;
  title: string;
  authors: string[];
  journal: string;
  year: string;
  doi: string;
  abstract: string;
  bibtex: string;
}

export interface WorkflowNode {
  id: string;
  toolName: string;
  category: 'QC' | 'Alignment' | 'Variant Calling' | 'Annotation' | 'Export';
  status: 'idle' | 'running' | 'completed' | 'failed';
  progressPct: number;
  params: Record<string, string>;
}

export interface WorkflowPipeline {
  id: string;
  name: string;
  description: string;
  lastRun?: string;
  status: 'draft' | 'running' | 'success' | 'failed';
  nodes: WorkflowNode[];
  executionLogs: string[];
}

export interface PrimerPair {
  forward: {
    seq: string;
    start: number;
    length: number;
    tm: number;
    gc: number;
  };
  reverse: {
    seq: string;
    start: number;
    length: number;
    tm: number;
    gc: number;
  };
  productSize: number;
}

export interface RestrictionSite {
  enzyme: string;
  sequence: string;
  cutPosition: number;
  positions: number[];
  isOverhang5: boolean;
}

export interface PairwiseAlignmentResult {
  score: number;
  identityPct: number;
  similarityPct: number;
  gapsPct: number;
  alignedQuery: string;
  matchLine: string;
  alignedSubject: string;
  alignmentLength: number;
}

export interface BioCodeSnippet {
  id: string;
  title: string;
  language: 'python' | 'r';
  category: 'Biopython' | 'Bioconductor' | 'Genomics' | 'Phylogenetics';
  code: string;
  description: string;
}
