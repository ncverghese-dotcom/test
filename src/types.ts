export type CandidateStatus = 'pending' | 'interested' | 'interview' | 'rejected';

export interface Candidate {
  id: string;
  name: string;
  email: string;
  roleApplied: string;
  notes: string;
  status: CandidateStatus;
  createdAt: string;
}

const STORAGE_KEY = 'recruiting_candidates';

export function getCandidates(): Candidate[] {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) return [];
  
  try {
    return JSON.parse(stored) as Candidate[];
  } catch {
    return [];
  }
}

export function saveCandidates(candidates: Candidate[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(candidates));
}

export function addCandidate(candidate: Omit<Candidate, 'id' | 'createdAt'>): Candidate {
  const candidates = getCandidates();
  const newCandidate: Candidate = {
    ...candidate,
    id: `candidate-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    createdAt: new Date().toISOString(),
  };
  candidates.push(newCandidate);
  saveCandidates(candidates);
  return newCandidate;
}

export function updateCandidateStatus(id: string, status: CandidateStatus): void {
  const candidates = getCandidates();
  const updated = candidates.map(c => 
    c.id === id ? { ...c, status } : c
  );
  saveCandidates(updated);
}

export function deleteCandidate(id: string): void {
  const candidates = getCandidates();
  const filtered = candidates.filter(c => c.id !== id);
  saveCandidates(filtered);
}