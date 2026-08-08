import {
  BioCodeSnippet,
  BlastJob,
  GeneEntry,
  LiteraturePaper,
  PdbStructure,
  ProteinEntry,
  PubMedArticle,
  SubscriptionPlan,
  User,
  WorkflowPipeline,
} from '../types';

export const SUBSCRIPTION_PLANS: SubscriptionPlan[] = [
  {
    id: 'free_trial',
    title: 'Starter Explorer',
    priceDisplay: '$0',
    billingPeriod: '1 month free trial',
    durationMonths: 1,
    badge: '1 MONTH FREE',
    description: 'Perfect for researchers and students exploring bioinformatics databases and basic sequence tools.',
    features: [
      'NCBI PubMed & Entrez Search',
      'Basic NCBI BLASTn / BLASTp',
      'UniProt & PDB Structure Viewer',
      '50 AI Scholar Queries / month',
      '500 MB Sequence Storage',
      'Standard Web Workflows',
    ],
  },
  {
    id: 'pro',
    title: 'Pro Researcher',
    priceDisplay: '$25',
    billingPeriod: 'for 4 months ($6.25/mo)',
    durationMonths: 4,
    popular: true,
    badge: 'MOST POPULAR',
    description: 'Designed for active scientists, lab researchers, and postdocs needing high-performance analysis tools.',
    features: [
      'High-throughput NCBI BLAST+',
      'Interactive Multi-track Genome Browser',
      'Full 3D PDB Molecular Render Engine',
      'Unlimited AI Scholar Assistant',
      '50 GB Cloud Storage & Pipelines',
      'Pairwise Needleman-Wunsch & Smith-Waterman',
      'BioPython & R Code Sandbox',
      'Custom Workflow Pipeline Builder',
    ],
  },
  {
    id: 'annual',
    title: 'Scholar Enterprise',
    priceDisplay: '$70',
    billingPeriod: 'for 12 months ($5.83/mo)',
    durationMonths: 12,
    badge: 'BEST VALUE',
    description: 'Complete multi-user suite for university labs, biotech teams, and enterprise genomic organizations.',
    features: [
      'Everything in Pro Plan',
      'Priority Cloud Execution Server',
      'Full Admin Panel & User Permissions',
      'Bulk SRA / GenBank Data Downloader',
      'REST API Keys & Direct Integration',
      '500 GB Storage & Priority GPU Clusters',
      'Dedicated Customer Support & Onboarding',
    ],
  },
];

export const MOCK_GENES: GeneEntry[] = [
  {
    id: 'NCBI-7157',
    symbol: 'TP53',
    name: 'Tumor Protein P53',
    organism: 'Homo sapiens (Human)',
    chr: 'chr17',
    start: 7668402,
    end: 7687550,
    strand: '-',
    locus: '17p13.1',
    summary: 'Acts as a tumor suppressor in many tumor types; induces growth arrest or apoptosis depending on physiological circumstances and cell type.',
    exonCount: 11,
    transcripts: [
      { id: 'NM_000546.6', name: 'p53 canonical transcript alpha', bpLength: 2586, proteinId: 'NP_000537.3' },
      { id: 'NM_001126112.2', name: 'p53 transcript variant beta', bpLength: 2410, proteinId: 'NP_001119584.1' },
      { id: 'NM_001126114.2', name: 'p53 transcript variant gamma', bpLength: 2320, proteinId: 'NP_001119586.1' },
    ],
    variantsCount: 3420,
  },
  {
    id: 'NCBI-672',
    symbol: 'BRCA1',
    name: 'BRCA1 DNA Repair Associated',
    organism: 'Homo sapiens (Human)',
    chr: 'chr17',
    start: 43044295,
    end: 43125483,
    strand: '-',
    locus: '17q21.31',
    summary: 'Plays a central role in DNA double-strand break repair via homologous recombination and chromatin remodeling.',
    exonCount: 23,
    transcripts: [
      { id: 'NM_007294.4', name: 'BRCA1 transcript variant 1', bpLength: 7088, proteinId: 'NP_009225.1' },
      { id: 'NM_007300.4', name: 'BRCA1 transcript variant 2', bpLength: 6820, proteinId: 'NP_009231.1' },
    ],
    variantsCount: 8940,
  },
  {
    id: 'NCBI-1956',
    symbol: 'EGFR',
    name: 'Epidermal Growth Factor Receptor',
    organism: 'Homo sapiens (Human)',
    chr: 'chr7',
    start: 55086725,
    end: 55275031,
    strand: '+',
    locus: '7p11.2',
    summary: 'Receptor tyrosine kinase binding ligands of the EGF family to activate cell proliferation, survival, and migration signaling pathways.',
    exonCount: 28,
    transcripts: [
      { id: 'NM_005228.5', name: 'EGFR transcript variant 1', bpLength: 5616, proteinId: 'NP_005219.2' },
    ],
    variantsCount: 1540,
  },
  {
    id: 'NCBI-43740568',
    symbol: 'S-Protein',
    name: 'SARS-CoV-2 Spike Glycoprotein',
    organism: 'Severe acute respiratory syndrome coronavirus 2',
    chr: 'Viral Genome',
    start: 21563,
    end: 25384,
    strand: '+',
    locus: 'Surface Glycoprotein',
    summary: 'Binds to host cell receptor ACE2 to mediate viral entry; primary target for neutralizing antibodies and vaccines.',
    exonCount: 1,
    transcripts: [
      { id: 'NC_045512.2_S', name: 'Spike mRNA CDS', bpLength: 3822, proteinId: 'YP_009724390.1' },
    ],
    variantsCount: 420,
  },
];

export const MOCK_PROTEINS: ProteinEntry[] = [
  {
    id: 'P04637',
    accession: 'P04637',
    name: 'Cellular tumor antigen p53',
    organism: 'Homo sapiens (Human)',
    length: 393,
    sequence: 'MEEPQSDPSVEPPLSQETFSDLWKLLPENNVLSPLPSQAMDDLMLSPDDIEQWFTEDPGPDEAPRMPEAAPPVAPAPAAPTPAAPAPAPSWPLSSSVPSQKTYQGSYGFRLGFLHSGTAKSVTCTYSPALNKMFCQLAKTCPVQLWVDSTPPPGTRVRAMAIYKQSQHMTEVVRRCPHHERCSDSDGLAPPQHLIRVEGNLRVEYLDDRNTFRHSVVVPYEPPEVGSDCTTIHYNYMCNSSCMGGMNRRPILTIITLEDSSGNLLGRNSFEVRVCACPGRDRRTEEENLRKKGEPHHELPPGSTKRALPNNTSSSPQPKKKPLDGEYFTLQIRGRERFEMFRELNEALELKDAQAAGKEPGGSRAHSSHLKSKKGQSTSRHKKLMFKTEGPDSD',
    functionText: 'Acts as a tumor suppressor in many tumor types; induces growth arrest or apoptosis depending on physiological circumstances and cell type. Involved in cell cycle regulation as a trans-activator that acts to negatively regulate cell division by controlling a set of genes required for this process.',
    subcellularLocation: 'Cytoplasm, Nucleus, Mitochondrion',
    domains: [
      { name: 'TAD (Transactivation Domain)', start: 1, end: 61, type: 'Domain', color: '#10B981' },
      { name: 'Proline-rich Region', start: 63, end: 97, type: 'Region', color: '#3B82F6' },
      { name: 'DNA-binding Domain (DBD)', start: 102, end: 292, type: 'Domain', color: '#8B5CF6' },
      { name: 'Tetramerization Domain (TD)', start: 325, end: 356, type: 'Domain', color: '#F59E0B' },
      { name: 'C-terminal Regulatory Domain', start: 363, end: 393, type: 'Domain', color: '#EC4899' },
    ],
  },
  {
    id: 'P38398',
    accession: 'P38398',
    name: 'Breast cancer type 1 susceptibility protein (BRCA1)',
    organism: 'Homo sapiens (Human)',
    length: 1863,
    sequence: 'MDLSALRVEEVQNVINAMQKILECPICLELIKEPVSTKCDHIFCKFCMLKLLNQKKGPSQCPLCKNDITKRSLQESTRFSQLVEELLKIICAFQLDTGLEYANSYNFAKKENNSPEHLKDEVSIIQSMGYRNRAKRLLQSEPENPSLQETSLSVQLSNLGTVRTLRTKQRIQPQKTSVYIELGSDSSEDTVNKATYCSVGDQELLQITPQGTRDEISLDSACKKAACEFSETDVTNTEHHQPSNNDLNTTEKRAAHEPDNN',
    functionText: 'E3 ubiquitin-protein ligase that plays a central role in DNA repair by facilitating cellular response to DNA damage.',
    subcellularLocation: 'Nucleus, Chromosome',
    domains: [
      { name: 'RING Finger Domain', start: 1, end: 100, type: 'Domain', color: '#10B981' },
      { name: 'BRCT 1 Domain', start: 1650, end: 1750, type: 'Domain', color: '#F43F5E' },
      { name: 'BRCT 2 Domain', start: 1755, end: 1855, type: 'Domain', color: '#8B5CF6' },
    ],
  },
];

export const MOCK_PDB_STRUCTURES: PdbStructure[] = [
  {
    pdbId: '1TUP',
    title: 'Tumor Suppressor p53 DNA-Binding Domain Complexed with DNA',
    organism: 'Homo sapiens',
    method: 'X-Ray Diffraction',
    resolution: '2.20 Å',
    chainCount: 3,
    residueCount: 600,
    structureType: 'Complex',
    description: 'Structure of the p53 core domain bound to a consensus DNA binding site showing zinc coordination and arginine contact sites.',
  },
  {
    pdbId: '6VXX',
    title: 'SARS-CoV-2 Spike Glycoprotein (Closed State)',
    organism: 'SARS-CoV-2',
    method: 'Cryo-EM',
    resolution: '2.80 Å',
    chainCount: 3,
    residueCount: 3800,
    structureType: 'Protein',
    description: 'Trimeric spike protein structure in pre-fusion conformation with down RBD domains.',
  },
  {
    pdbId: '1GFL',
    title: 'Green Fluorescent Protein (GFP) from Aequorea victoria',
    organism: 'Aequorea victoria',
    method: 'X-Ray Diffraction',
    resolution: '1.90 Å',
    chainCount: 1,
    residueCount: 238,
    structureType: 'Protein',
    description: 'Classic beta-barrel chromophore fluorophore protein widely used as a genomic reporter tag.',
  },
  {
    pdbId: '4INS',
    title: 'Structure of 2-Zinc Pig Insulin at 1.5 Angstroms',
    organism: 'Sus scrofa',
    method: 'X-Ray Diffraction',
    resolution: '1.50 Å',
    chainCount: 2,
    residueCount: 110,
    structureType: 'Protein',
    description: 'Classic peptide hormone structure with disulfide linkages mediating glucose metabolism regulation.',
  },
];

export const MOCK_BLAST_JOBS: BlastJob[] = [
  {
    id: 'BLAST-88321',
    type: 'blastn',
    queryName: 'Unknown_Oncogene_Isolate_A1',
    querySeq: 'ATGGAGGAGCCGCAGTCAGATCCTAGCGTCGAGCCCCCTCTGAGTCAGGAAACATTTTCAGACCTATGGAAACTACTTCCTGAAAACAACGTTCTGTCCCCCTTGCCGTCCCAAGCAATGGATGATTTGATGCTGTCCCCGGACGATATTGAACAATGGTTCACTGAAGACCCAGGTCCAGATGAAGCTCCCAGAATGCCAGAGGCTGCTCCCCGCGTGGCCCCTGCACCAGCAGCTCCTACACCGGCGGCCCCTGCACCAGCCCCCTCCTGGCCCCTGTCATCTTCTGTCCCTTCCCAGAAAACCTACCAGGGCAGCTACGGTTTCCGTCTGGGCTTCTTGCATTCTGGGACAGCCAAGTCTGTGACTTGCACGTACTCCCCTGCCCTCAACAAGATGTTTTGCCAACTGGCCAAGACCTGCCCTGTGCAGCTGTGGGTTGATTCCACACCCCCGCCCGGCACCCGCGTCCGCGCCATGGCCATCTACAAGCAGTCACAGCACATGACGGAGGTTGTGAGGCGCTGCCCCCACCATGAGCGCTGCTCAGATAGCGATGGTCTGGCCCCTCCTCAGCATCTTATCCGAGTGGAAGGAAATTTGCGTGTGGAGTATTTGGATGACAGAAACACTTTTCGACATAGTGTGGTGGTGCCCTATGAGCCACCTGAGGTTGGCTCTGACTGTACCACCATCCACTACAACTACATGTGTAACAGTTCCTGCATGGGCGGCATGAACCGGAGGCCCATCCTCACCATCATCACACTGGAAGACTCCAGTGGTAATCTACTGGGACGGAACAGCTTTGAGGTGCGTGTTTGTGCCTGTCCTGGGAGAGACCGGCGCACAGAGGAAGAGAATCTCCGCAAGAAAGGGGAGCCTCACCACGAGCTGCCCCCAGGGAGCACTAAGCGAGCACTGCCCAACAACACCAGCTCCTCTCCCCAGCCAAAGAAGAAACCACTGGATGGAGAATATTTCACCCTTCAGATCCGTGGGCGTGAGCGCTTCGAGATGTTCCGAGAGCTGAATGAGGCCTTGGAACTCAAGGATGCCCAGGCTGGGAAGGAGCCAGGGGGGAGCAGGGCTCACTCCAGCCACCTGAAGTCCAAAAAGGGTCAGTCTACCTCCCGCCATAAAAAACTCATGTTCAAGACAGAAGGGCCTGACTCAGACTGA',
    database: 'nr/nt (Nucleotide collection)',
    createdAt: new Date(Date.now() - 3600000 * 4).toISOString(),
    status: 'completed',
    hits: [
      {
        id: 'HIT-01',
        accession: 'NM_000546.6',
        title: 'Homo sapiens tumor protein p53 (TP53), transcript variant 1, mRNA',
        organism: 'Homo sapiens',
        score: 2140,
        evalue: 0.0,
        identityPct: 100.0,
        queryCoveragePct: 100.0,
        alignment: {
          querySeq: 'ATGGAGGAGCCGCAGTCAGATCCTAGCGTCGAGCCCCCTCTGAGTCAGGAAACATTTTCAGACCTATGG',
          matchSeq: '|||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||',
          subjectSeq: 'ATGGAGGAGCCGCAGTCAGATCCTAGCGTCGAGCCCCCTCTGAGTCAGGAAACATTTTCAGACCTATGG',
          startPos: 1,
          endPos: 1182,
        },
      },
      {
        id: 'HIT-02',
        accession: 'XM_011524856.2',
        title: 'PREDICTED: Pan troglodytes tumor protein p53 (TP53), mRNA',
        organism: 'Pan troglodytes (Chimpanzee)',
        score: 2098,
        evalue: 0.0,
        identityPct: 99.2,
        queryCoveragePct: 100.0,
        alignment: {
          querySeq: 'ATGGAGGAGCCGCAGTCAGATCCTAGCGTCGAGCCCCCTCTGAGTCAGGAAACATTTTCAGACCTATGG',
          matchSeq: '|||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||.|||||||',
          subjectSeq: 'ATGGAGGAGCCGCAGTCAGATCCTAGCGTCGAGCCCCCTCTGAGTCAGGAAACATTTTCAGTCCTATGG',
          startPos: 1,
          endPos: 1182,
        },
      },
    ],
  },
];

export const MOCK_PAPERS: LiteraturePaper[] = [
  {
    pmid: '32015508',
    title: 'A new coronavirus associated with human respiratory disease in China',
    authors: 'Wu F, Zhao S, Yu B, Chen YM, Wang W, Song ZG, Hu Y, Tao ZW, Tian JH, Pei YY, Yuan ML, Zhang YL, Dai FH, Liu Y, Wang QM, Zheng JJ, Xu L, Holmes EC, Zhang YZ',
    source: 'Nature 579, 265–269 (2020)',
    pubdate: '2020 Feb',
    doi: '10.1038/s41586-020-2008-3',
    snippet: 'Identification and complete genomic sequencing of SARS-CoV-2 from patients presenting with severe acute respiratory infection in Wuhan, China.',
    abstractText: 'Emerging infectious diseases, such as severe acute respiratory syndrome (SARS) and Zika virus, present major threats to public health. Here we report on a 41-year-old worker who presented to Central Hospital of Wuhan with severe respiratory disease. Whole-genome sequencing revealed a novel betacoronavirus designated WH-Human 1 coronavirus (now SARS-CoV-2) with 89.1% nucleotide similarity to bat SL-CoVZC45.',
  },
  {
    pmid: '32142651',
    title: 'Cryo-EM structure of the 2019-nCoV spike in the prefusion conformation',
    authors: 'Wrapp D, Wang N, Corbett KS, Goldsmith JA, Hsieh CL, Abiona O, Graham BS, McLellan JS',
    source: 'Science 367, 1260–1263 (2020)',
    pubdate: '2020 Mar',
    doi: '10.1126/science.abb2507',
    snippet: 'High-resolution atomic structure of the viral spike glycoprotein determined by cryo-electron microscopy.',
    abstractText: 'The outbreak of a novel coronavirus (2019-nCoV) has caused a global health emergency. We determined a 3.5-angstrom-resolution cryo-EM structure of the 2019-nCoV spike trimer in the prefusion conformation. The predominant state of the trimer has one of the three receptor-binding domains (RBDs) rotated up in a receptor-accessible conformation.',
  },
  {
    pmid: '23847222',
    title: 'Multiplex genome engineering using CRISPR/Cas systems',
    authors: 'Cong L, Ran FA, Cox D, Lin S, Barretto R, Koob N, Zhang F',
    source: 'Science 339, 819–823 (2013)',
    pubdate: '2013 Feb',
    doi: '10.1126/science.1231143',
    snippet: 'Pioneering study demonstrating targeted bacterial Type II CRISPR system application for human genome editing.',
    abstractText: 'Functional nucleic acid systems can be engineered to target human disease loci with high efficiency and specificity.',
  },
];

export const MOCK_PIPELINES: WorkflowPipeline[] = [
  {
    id: 'PIPE-RNA-SEQ-01',
    name: 'Bulk RNA-Seq Expression Profiling',
    description: 'Standard pipeline: Quality control -> Trim adapters -> Alignment to Reference Genome (STAR) -> Read Quantification (FeatureCounts) -> DESeq2 differential analysis.',
    lastRun: '2 hours ago',
    status: 'success',
    nodes: [
      { id: 'n1', toolName: 'FastQC v0.11.9', category: 'QC', status: 'completed', progressPct: 100, params: { threads: '8', phred: '33' } },
      { id: 'n2', toolName: 'Trimmomatic v0.39', category: 'QC', status: 'completed', progressPct: 100, params: { minLen: '36', leading: '3' } },
      { id: 'n3', toolName: 'STAR Aligner v2.7.9a', category: 'Alignment', status: 'completed', progressPct: 100, params: { genomeDir: 'GRCh38.p13' } },
      { id: 'n4', toolName: 'FeatureCounts v2.0.1', category: 'Annotation', status: 'completed', progressPct: 100, params: { gtf: 'gencode.v38.annotation.gtf' } },
      { id: 'n5', toolName: 'DESeq2 R-Package', category: 'Export', status: 'completed', progressPct: 100, params: { fdr: '0.05', log2FC: '1.5' } },
    ],
    executionLogs: [
      '[10:00:01] Initializing RNA-Seq Pipeline executor...',
      '[10:00:05] FastQC completed: 42,891,020 paired-end reads analyzed.',
      '[10:01:12] Trimmomatic adapter removal completed. 98.4% reads retained.',
      '[10:05:40] STAR Aligner: 91.2% uniquely mapped reads to GRCh38.',
      '[10:07:22] Differential expression DESeq2 matrix generated: 1,420 significantly up-regulated genes.',
      '[10:07:25] Pipeline finished successfully in 7m 24s.',
    ],
  },
  {
    id: 'PIPE-VAR-CALL-02',
    name: 'Germline Variant Calling (GATK4 Best Practices)',
    description: 'GATK4 pipeline: BWA-MEM alignment -> MarkDuplicates -> HaplotypeCaller -> VCF annotation.',
    lastRun: 'Yesterday',
    status: 'draft',
    nodes: [
      { id: 'n1', toolName: 'BWA-MEM v0.7.17', category: 'Alignment', status: 'idle', progressPct: 0, params: { ref: 'hg38.fasta' } },
      { id: 'n2', toolName: 'GATK MarkDuplicates', category: 'QC', status: 'idle', progressPct: 0, params: { removeDup: 'true' } },
      { id: 'n3', toolName: 'GATK HaplotypeCaller', category: 'Variant Calling', status: 'idle', progressPct: 0, params: { emitRefConfidence: 'GVCF' } },
      { id: 'n4', toolName: 'snpEff Variant Annotator', category: 'Annotation', status: 'idle', progressPct: 0, params: { db: 'GRCh38.105' } },
    ],
    executionLogs: ['[Idle] Pipeline ready for execution.'],
  },
];

export const MOCK_BIOPYTHON_SNIPPETS: BioCodeSnippet[] = [
  {
    id: 'SNIP-1',
    title: 'Fetch & Parse Entrez GenBank Sequence',
    language: 'python',
    category: 'Biopython',
    description: 'Connects to NCBI Entrez via Bio.Entrez, downloads record in FASTA format, and computes GC percentage.',
    code: `from Bio import Entrez, SeqIO
import numpy as np

Entrez.email = "researcher@biogenomix.io"
handle = Entrez.efetch(db="nucleotide", id="NM_000546", rettype="fasta", retmode="text")
record = SeqIO.read(handle, "fasta")
handle.close()

seq = record.seq
gc_content = (seq.count('G') + seq.count('C')) / len(seq) * 100

print(f"ID: {record.id}")
print(f"Description: {record.description}")
print(f"Length: {len(seq)} bp")
print(f"GC Content: {gc_content:.2f}%")
`,
  },
  {
    id: 'SNIP-2',
    title: 'Pairwise Alignment (Needleman-Wunsch)',
    language: 'python',
    category: 'Biopython',
    description: 'Calculates global alignment between two DNA sequences using Bio.Align.PairwiseAligner.',
    code: `from Bio import Align

aligner = Align.PairwiseAligner()
aligner.mode = 'global'
aligner.match_score = 2
aligner.mismatch_score = -1
aligner.open_gap_score = -2

seq1 = "ATGGAGGAGCCGCAGTCAGATCCTAGCGTCGAG"
seq2 = "ATGGAGGAGCCGCAGTCAGATGGTAGCGTCGAG"

alignments = aligner.align(seq1, seq2)
top_align = alignments[0]

print(f"Alignment Score: {top_align.score}")
print(top_align)
`,
  },
  {
    id: 'SNIP-3',
    title: 'Phylogenetic Tree Construction in R (APE)',
    language: 'r',
    category: 'Bioconductor',
    description: 'Generates a Neighbor-Joining phylogenetic tree from a sequence distance matrix in R.',
    code: `library(ape)
library(msa)

# Simulate sequence alignment distance matrix
dna_seqs <- c("ATGCGTACG", "ATGCGTACC", "ATGCTTACC", "CTGCGTACG")
dist_matrix <- dist.gene(as.matrix(dna_seqs))

# Neighbor-Joining Tree
nj_tree <- nj(dist_matrix)
plot(nj_tree, main="Phylogenetic Relationship Tree")
axisPhylo()
`,
  },
];

export const MOCK_USER: User = {
  id: 'U-98421',
  name: 'Mariam Riaz',
  email: 'mariam.riaz@biostream.ai',
  avatarUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200',
  role: 'user',
  plan: 'free_trial',
  planStartDate: '2026-08-01',
  planExpiryDate: '2026-09-01',
  queriesUsed: 12,
  maxQueries: 50,
  storageUsedMb: 120,
  maxStorageMb: 500,
  blastJobsRun: 8,
  savedSequencesCount: 24,
};

export const MOCK_PUBMED_ARTICLES: PubMedArticle[] = [
  {
    pmid: '31978945',
    title: 'Integrated genomic profiling of p53 tumor suppressor mutations in human cell lines and primary cancers.',
    authors: ['Lin, S.', 'Vance, M.', 'Chen, D. K.', 'Rivera, A.'],
    journal: 'Nature Genetics',
    year: '2024',
    doi: '10.1038/s41588-024-01021-x',
    abstract: 'Tumor suppressor TP53 is mutated in over 50% of human cancers. Here we perform high-throughput CRISPR-Cas9 mutagenesis and long-read PacBio sequencing across 1,200 tumor isolates to map domain-specific mis-folding and DNA binding loss.',
    bibtex: `@article{lin2024p53,
  title={Integrated genomic profiling of p53 tumor suppressor mutations in human cell lines and primary cancers},
  author={Lin, S. and Vance, M. and Chen, D. K. and Rivera, A.},
  journal={Nature Genetics},
  volume={56},
  pages={412--425},
  year={2024}
}`,
  },
  {
    pmid: '32015508',
    title: 'Structure of the SARS-CoV-2 spike glycoprotein in the prefusion conformation.',
    authors: ['Wrapp, D.', 'Wang, N.', 'Corbett, K. S.', 'Goldsmith, J. A.'],
    journal: 'Science',
    year: '2020',
    doi: '10.1126/science.abb2507',
    abstract: 'The outbreak of a novel coronavirus (SARS-CoV-2) represents a global health crisis. We determined a 3.5-angstrom-resolution cryo-EM structure of the SARS-CoV-2 S trimeric ectodomain in the prefusion state.',
    bibtex: `@article{wrapp2020structure,
  title={Structure of the SARS-CoV-2 spike glycoprotein in the prefusion conformation},
  author={Wrapp, D. and Wang, N. and Corbett, K. S. and Goldsmith, J. A.},
  journal={Science},
  volume={367},
  number={6483},
  pages={1260--1263},
  year={2020}
}`,
  },
];
