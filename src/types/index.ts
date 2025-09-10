// Core Type Definitions for Sparksphere

export interface Athlete {
  id: string;
  name: string;
  dob: string;
  gender: 'M' | 'F' | 'Other';
  height_cm: number;
  weight_kg: number;
  sport: string;
  category: 'Under-14' | 'Under-17' | 'Open';
  region: {
    state: string;
    district: string;
  };
  avatar?: string;
  phone?: string;
  email?: string;
  verificationStatus?: 'pending' | 'verified' | 'rejected';
  performanceLevel?: 'Bronze' | 'Silver' | 'Gold';
  badges?: Badge[];
}

export interface TestType {
  id: string;
  name: string;
  description: string;
  estimatedTime: string;
  icon: string;
  unit: string;
  instructions: string[];
  benchmarks?: {
    bronze: number;
    silver: number;
    gold: number;
  };
}

export interface TestResult {
  id: string;
  athleteId: string;
  testType: string;
  score: number;
  units: string;
  date: string;
  videoPath?: string;
  aiFlags: {
    cheatRisk: boolean;
    notes: string;
    issues?: string[];
  };
  verificationStatus: 'pending' | 'verified' | 'rejected' | 'queued';
  percentile?: number;
  benchmark?: 'bronze' | 'silver' | 'gold';
}

export interface LeaderboardItem {
  rank: number;
  athleteName: string;
  athleteId: string;
  avatar?: string;
  score: number;
  region: string;
  medal?: 'bronze' | 'silver' | 'gold';
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  earnedDate?: string;
  progress?: number;
}

export interface Submission {
  id: string;
  athleteId: string;
  athleteName: string;
  testType: string;
  score: number;
  date: string;
  videoUrl?: string;
  aiFindings?: string[];
  status: 'pending' | 'approved' | 'rejected';
  reviewerNotes?: string;
}

export interface User {
  id: string;
  role: 'athlete' | 'coach' | 'official';
  profile?: Athlete;
  isGuest?: boolean;
}

export interface AppState {
  user: User | null;
  isOnline: boolean;
  language: 'en' | 'hi' | 'mr';
  pendingUploads: TestResult[];
}