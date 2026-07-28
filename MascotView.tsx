export type GradeLevel = 'low' | 'high';

export type MissionCategory = 'all' | 'self' | 'school' | 'family' | 'habit' | 'creative';

export interface Mission {
  id: string;
  title: string;
  description: string;
  category: string;
  emoji: string;
  isAiGenerated?: boolean;
}

export type MascotId = 'chick' | 'kitten' | 'bear' | 'bunny';

export interface MascotLevel {
  level: number;
  requiredStreak: number;
  title: string;
  description: string;
  badgeEmoji: string;
  quote: string;
}

export interface MascotInfo {
  id: MascotId;
  name: string;
  species: string;
  emoji: string;
  accentColor: string;
  bgGradient: string;
  levels: MascotLevel[];
}

export interface StampRecord {
  id: string;
  date: string; // YYYY-MM-DD
  missionTitle: string;
  category: string;
  emoji: string;
  note?: string;
  mood?: string; // 😊, 🌟, 🥰, 🚀, 🎉
  timestamp: number;
}

export interface PraiseResult {
  praiseMessage: string;
  luckyFortune: string;
  badgeTitle: string;
}

export interface UserSettings {
  mascotId: MascotId;
  gradeLevel: GradeLevel;
  apiKey: string;
  googleSheetUrl?: string;
  soundEnabled: boolean;
  userName: string;
  customMascotName: string;
}
