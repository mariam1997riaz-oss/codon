import { PairwiseAlignmentResult, PrimerPair, RestrictionSite } from '../types';

// Standard Genetic Codon Table
export const CODON_TABLE: Record<string, string> = {
  TTT: 'F', TTC: 'F', TTA: 'L', TTG: 'L',
  TCT: 'S', TCC: 'S', TCA: 'S', TCG: 'S',
  TAT: 'Y', TAC: 'Y', TAA: '*', TAG: '*',
  TGT: 'C', TGC: 'C', TGA: '*', TGG: 'W',
  CTT: 'L', CTC: 'L', CTA: 'L', CTG: 'L',
  CCT: 'P', CCC: 'P', CCA: 'P', CCG: 'P',
  CAT: 'H', CAC: 'H', CAA: 'Q', CAG: 'Q',
  CGT: 'R', CGC: 'R', CGA: 'R', CGG: 'R',
  ATT: 'I', ATC: 'I', ATA: 'I', ATG: 'M',
  ACT: 'T', ACC: 'T', ACA: 'T', ACG: 'T',
  AAT: 'N', AAC: 'N', AAA: 'K', AAG: 'K',
  AGT: 'S', AGC: 'S', AGA: 'R', AGG: 'R',
  GTT: 'V', GTC: 'V', GTA: 'V', GTG: 'V',
  GCT: 'A', GCC: 'A', GCA: 'A', GCG: 'A',
  GAT: 'D', GAC: 'D', GAA: 'E', GAG: 'E',
  GGT: 'G', GGC: 'G', GGA: 'G', GGG: 'G',
};

export const AMINO_ACID_NAMES: Record<string, string> = {
  A: 'Alanine', R: 'Arginine', N: 'Asparagine', D: 'Aspartate',
  C: 'Cysteine', Q: 'Glutamine', E: 'Glutamate', G: 'Glycine',
  H: 'Histidine', I: 'Isoleucine', L: 'Leucine', K: 'Lysine',
  M: 'Methionine (Start)', F: 'Phenylalanine', P: 'Proline',
  S: 'Serine', T: 'Threonine', W: 'Tryptophan', Y: 'Tyrosine',
  V: 'Valine', '*': 'STOP Codon'
};

export const COMMON_RESTRICTION_ENZYMES = [
  { name: 'EcoRI', seq: 'GAATTC', cut: 1, isOverhang5: true },
  { name: 'BamHI', seq: 'GGATCC', cut: 1, isOverhang5: true },
  { name: 'HindIII', seq: 'AAGCTT', cut: 1, isOverhang5: true },
  { name: 'XhoI', seq: 'CTCGAG', cut: 1, isOverhang5: true },
  { name: 'NotI', seq: 'GCGGCCGC', cut: 2, isOverhang5: true },
  { name: 'PstI', seq: 'CTGCAG', cut: 5, isOverhang5: false },
  { name: 'SalI', seq: 'GTCGAC', cut: 1, isOverhang5: true },
  { name: 'SacI', seq: 'GAGCTC', cut: 5, isOverhang5: false },
  { name: 'KpnI', seq: 'GGTACC', cut: 5, isOverhang5: false },
  { name: 'XbaI', seq: 'TCTAGA', cut: 1, isOverhang5: true },
];

/**
 * Cleans input sequence to uppercase nucleotide string (A, T, C, G, N)
 */
export function cleanSequence(raw: string): string {
  return raw.toUpperCase().replace(/[^ATCGN]/g, '');
}

/**
 * Reverse complement of a DNA sequence
 */
export function reverseComplement(seq: string): string {
  const comp: Record<string, string> = { A: 'T', T: 'A', C: 'G', G: 'C', N: 'N' };
  return seq
    .toUpperCase()
    .split('')
    .reverse()
    .map((b) => comp[b] || 'N')
    .join('');
}

/**
 * Transcribe DNA to RNA (T -> U)
 */
export function transcribeDnaToRna(dna: string): string {
  return dna.toUpperCase().replace(/T/g, 'U');
}

/**
 * Translate DNA sequence to Protein Amino Acids
 */
export function translateDna(dna: string, frame: number = 0): { protein: string; codons: string[] } {
  const clean = cleanSequence(dna);
  const startIdx = Math.max(0, Math.min(frame, clean.length - 1));
  let protein = '';
  const codons: string[] = [];

  for (let i = startIdx; i + 3 <= clean.length; i += 3) {
    const codon = clean.substring(i, i + 3);
    codons.push(codon);
    const aa = CODON_TABLE[codon] || 'X';
    protein += aa;
  }

  return { protein, codons };
}

/**
 * Calculate GC percentage
 */
export function calculateGcContent(seq: string): number {
  const clean = cleanSequence(seq);
  if (clean.length === 0) return 0;
  let gcCount = 0;
  for (let i = 0; i < clean.length; i++) {
    if (clean[i] === 'G' || clean[i] === 'C') gcCount++;
  }
  return Number(((gcCount / clean.length) * 100).toFixed(2));
}

/**
 * Generate GC Content Sliding Window for plots
 */
export function generateGcSlidingWindow(seq: string, windowSize: number = 50, step: number = 10) {
  const clean = cleanSequence(seq);
  const points = [];
  for (let i = 0; i <= clean.length - windowSize; i += step) {
    const sub = clean.substring(i, i + windowSize);
    const gc = calculateGcContent(sub);
    points.push({
      position: i + Math.floor(windowSize / 2),
      gcPercent: gc,
      atPercent: 100 - gc,
    });
  }
  return points;
}

/**
 * Estimate Melting Temperature (Tm)
 */
export function calculateMeltingTemperature(seq: string): number {
  const clean = cleanSequence(seq);
  if (clean.length === 0) return 0;
  let a = 0, t = 0, g = 0, c = 0;
  for (let char of clean) {
    if (char === 'A') a++;
    else if (char === 'T') t++;
    else if (char === 'G') g++;
    else if (char === 'C') c++;
  }
  
  if (clean.length < 14) {
    return (a + t) * 2 + (g + c) * 4;
  }
  // Wallace rule / nearest neighbor approximation for oligonucleotides
  return Number((64.9 + 41 * (g + c - 16.4) / (a + t + g + c)).toFixed(1));
}

/**
 * Scan sequence for restriction enzyme cut sites
 */
export function findRestrictionSites(dna: string): RestrictionSite[] {
  const clean = cleanSequence(dna);
  const results: RestrictionSite[] = [];

  for (let e of COMMON_RESTRICTION_ENZYMES) {
    const positions: number[] = [];
    let idx = clean.indexOf(e.seq);
    while (idx !== -1) {
      positions.push(idx + 1); // 1-based index
      idx = clean.indexOf(e.seq, idx + 1);
    }
    if (positions.length > 0) {
      results.push({
        enzyme: e.name,
        sequence: e.seq,
        cutPosition: e.cut,
        positions,
        isOverhang5: e.isOverhang5,
      });
    }
  }

  return results;
}

/**
 * Design Forward & Reverse PCR Primers for target sequence
 */
export function designPcrPrimers(
  dna: string,
  targetLen: number = 20,
  minTm: number = 55,
  maxTm: number = 65
): PrimerPair | null {
  const clean = cleanSequence(dna);
  if (clean.length < 100) return null;

  // Forward primer from 5' start
  const fwdSeq = clean.substring(0, targetLen);
  const fwdTm = calculateMeltingTemperature(fwdSeq);
  const fwdGc = calculateGcContent(fwdSeq);

  // Reverse primer from 3' end (reverse complement)
  const revRaw = clean.substring(clean.length - targetLen);
  const revSeq = reverseComplement(revRaw);
  const revTm = calculateMeltingTemperature(revSeq);
  const revGc = calculateGcContent(revSeq);

  return {
    forward: {
      seq: fwdSeq,
      start: 1,
      length: fwdSeq.length,
      tm: fwdTm,
      gc: fwdGc,
    },
    reverse: {
      seq: revSeq,
      start: clean.length - targetLen + 1,
      length: revSeq.length,
      tm: revTm,
      gc: revGc,
    },
    productSize: clean.length,
  };
}

/**
 * Needleman-Wunsch Global Sequence Alignment Dynamic Programming Algorithm
 */
export function needlemanWunschAlignment(
  seq1: string,
  seq2: string,
  matchScore: number = 2,
  mismatchPenalty: number = -1,
  gapPenalty: number = -2
): PairwiseAlignmentResult {
  const s1 = cleanSequence(seq1);
  const s2 = cleanSequence(seq2);
  const n = s1.length;
  const m = s2.length;

  // Matrix init
  const matrix: number[][] = Array.from({ length: n + 1 }, () => Array(m + 1).fill(0));

  for (let i = 0; i <= n; i++) matrix[i][0] = i * gapPenalty;
  for (let j = 0; j <= m; j++) matrix[0][j] = j * gapPenalty;

  // Fill matrix
  for (let i = 1; i <= n; i++) {
    for (let j = 1; j <= m; j++) {
      const match = matrix[i - 1][j - 1] + (s1[i - 1] === s2[j - 1] ? matchScore : mismatchPenalty);
      const deleteGap = matrix[i - 1][j] + gapPenalty;
      const insertGap = matrix[i][j - 1] + gapPenalty;
      matrix[i][j] = Math.max(match, deleteGap, insertGap);
    }
  }

  // Traceback
  let align1 = '';
  let matchLine = '';
  let align2 = '';
  let i = n;
  let j = m;

  let matches = 0;
  let mismatches = 0;
  let gaps = 0;

  while (i > 0 || j > 0) {
    if (
      i > 0 &&
      j > 0 &&
      matrix[i][j] === matrix[i - 1][j - 1] + (s1[i - 1] === s2[j - 1] ? matchScore : mismatchPenalty)
    ) {
      align1 = s1[i - 1] + align1;
      align2 = s2[j - 1] + align2;
      if (s1[i - 1] === s2[j - 1]) {
        matchLine = '|' + matchLine;
        matches++;
      } else {
        matchLine = '.' + matchLine;
        mismatches++;
      }
      i--;
      j--;
    } else if (i > 0 && matrix[i][j] === matrix[i - 1][j] + gapPenalty) {
      align1 = s1[i - 1] + align1;
      align2 = '-' + align2;
      matchLine = ' ' + matchLine;
      gaps++;
      i--;
    } else {
      align1 = '-' + align1;
      align2 = s2[j - 1] + align2;
      matchLine = ' ' + matchLine;
      gaps++;
      j--;
    }
  }

  const alignLen = align1.length;
  const score = matrix[n][m];

  return {
    score,
    identityPct: alignLen > 0 ? Number(((matches / alignLen) * 100).toFixed(1)) : 0,
    similarityPct: alignLen > 0 ? Number((((matches + mismatches) / alignLen) * 100).toFixed(1)) : 0,
    gapsPct: alignLen > 0 ? Number(((gaps / alignLen) * 100).toFixed(1)) : 0,
    alignedQuery: align1,
    matchLine,
    alignedSubject: align2,
    alignmentLength: alignLen,
  };
}

/**
 * Smith-Waterman Local Sequence Alignment Algorithm
 */
export function smithWatermanAlignment(
  seq1: string,
  seq2: string,
  matchScore: number = 3,
  mismatchPenalty: number = -3,
  gapPenalty: number = -2
): PairwiseAlignmentResult {
  const s1 = cleanSequence(seq1);
  const s2 = cleanSequence(seq2);
  const n = s1.length;
  const m = s2.length;

  const matrix: number[][] = Array.from({ length: n + 1 }, () => Array(m + 1).fill(0));

  let maxScore = 0;
  let maxI = 0;
  let maxJ = 0;

  for (let i = 1; i <= n; i++) {
    for (let j = 1; j <= m; j++) {
      const match = matrix[i - 1][j - 1] + (s1[i - 1] === s2[j - 1] ? matchScore : mismatchPenalty);
      const deleteGap = matrix[i - 1][j] + gapPenalty;
      const insertGap = matrix[i][j - 1] + gapPenalty;
      const val = Math.max(0, match, deleteGap, insertGap);
      matrix[i][j] = val;
      if (val > maxScore) {
        maxScore = val;
        maxI = i;
        maxJ = j;
      }
    }
  }

  // Traceback from max score cell
  let align1 = '';
  let matchLine = '';
  let align2 = '';
  let i = maxI;
  let j = maxJ;

  let matches = 0;
  let mismatches = 0;
  let gaps = 0;

  while (i > 0 && j > 0 && matrix[i][j] > 0) {
    if (matrix[i][j] === matrix[i - 1][j - 1] + (s1[i - 1] === s2[j - 1] ? matchScore : mismatchPenalty)) {
      align1 = s1[i - 1] + align1;
      align2 = s2[j - 1] + align2;
      if (s1[i - 1] === s2[j - 1]) {
        matchLine = '|' + matchLine;
        matches++;
      } else {
        matchLine = '.' + matchLine;
        mismatches++;
      }
      i--;
      j--;
    } else if (matrix[i][j] === matrix[i - 1][j] + gapPenalty) {
      align1 = s1[i - 1] + align1;
      align2 = '-' + align2;
      matchLine = ' ' + matchLine;
      gaps++;
      i--;
    } else {
      align1 = '-' + align1;
      align2 = s2[j - 1] + align2;
      matchLine = ' ' + matchLine;
      gaps++;
      j--;
    }
  }

  const alignLen = align1.length;

  return {
    score: maxScore,
    identityPct: alignLen > 0 ? Number(((matches / alignLen) * 100).toFixed(1)) : 0,
    similarityPct: alignLen > 0 ? Number((((matches + mismatches) / alignLen) * 100).toFixed(1)) : 0,
    gapsPct: alignLen > 0 ? Number(((gaps / alignLen) * 100).toFixed(1)) : 0,
    alignedQuery: align1,
    matchLine,
    alignedSubject: align2,
    alignmentLength: alignLen,
  };
}
