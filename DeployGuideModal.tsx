import { UserSettings, StampRecord, Mission } from '../types';

const SETTINGS_KEY = 'kids_morning_mission_settings_v1';
const STAMPS_KEY = 'kids_morning_mission_stamps_v1';
const TODAY_MISSION_KEY = 'kids_morning_mission_today_v1';

export const DEFAULT_SETTINGS: UserSettings = {
  mascotId: 'chick',
  gradeLevel: 'low',
  apiKey: '',
  googleSheetUrl: '',
  soundEnabled: true,
  userName: '멋진 어린이',
  customMascotName: '',
};

export function getTodayString(): string {
  const d = new Date();
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function loadSettings(): UserSettings {
  try {
    const raw = localStorage.getItem(SETTINGS_KEY);
    if (!raw) return DEFAULT_SETTINGS;
    return { ...DEFAULT_SETTINGS, ...JSON.parse(raw) };
  } catch (e) {
    return DEFAULT_SETTINGS;
  }
}

export function saveSettings(settings: UserSettings): void {
  try {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  } catch (e) {
    console.error('Failed to save settings to localStorage', e);
  }
}

export function loadStamps(): StampRecord[] {
  try {
    const raw = localStorage.getItem(STAMPS_KEY);
    if (!raw) return [];
    return JSON.parse(raw);
  } catch (e) {
    return [];
  }
}

export function saveStamps(stamps: StampRecord[]): void {
  try {
    localStorage.setItem(STAMPS_KEY, JSON.stringify(stamps));
  } catch (e) {
    console.error('Failed to save stamps to localStorage', e);
  }
}

export function addStampRecord(mission: Mission, note?: string, mood?: string): { stamps: StampRecord[]; streak: number } {
  const stamps = loadStamps();
  const today = getTodayString();

  // Check if already completed today
  const existingIdx = stamps.findIndex((s) => s.date === today);
  const newRecord: StampRecord = {
    id: `stamp_${Date.now()}`,
    date: today,
    missionTitle: mission.title,
    category: mission.category,
    emoji: mission.emoji,
    note,
    mood: mood || '🌟',
    timestamp: Date.now(),
  };

  if (existingIdx >= 0) {
    stamps[existingIdx] = newRecord;
  } else {
    stamps.unshift(newRecord);
  }

  saveStamps(stamps);
  const streak = calculateStreak(stamps);
  return { stamps, streak };
}

export function calculateStreak(stamps: StampRecord[]): number {
  if (!stamps || stamps.length === 0) return 0;

  // Sort unique dates descending
  const uniqueDates = Array.from(new Set(stamps.map((s) => s.date))).sort().reverse();
  const today = getTodayString();

  let streak = 0;
  let checkDate = new Date();

  // Check if today is completed
  const hasToday = uniqueDates.includes(today);

  if (!hasToday) {
    // If not completed today yet, check yesterday to keep streak alive
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const yStr = `${yesterday.getFullYear()}-${String(yesterday.getMonth() + 1).padStart(2, '0')}-${String(yesterday.getDate()).padStart(2, '0')}`;
    if (!uniqueDates.includes(yStr)) {
      return 0; // Streak broken if yesterday was missed too
    }
    checkDate = yesterday;
  }

  // Count consecutive days going backwards
  while (true) {
    const year = checkDate.getFullYear();
    const month = String(checkDate.getMonth() + 1).padStart(2, '0');
    const day = String(checkDate.getDate()).padStart(2, '0');
    const dateStr = `${year}-${month}-${day}`;

    if (uniqueDates.includes(dateStr)) {
      streak++;
      checkDate.setDate(checkDate.getDate() - 1);
    } else {
      break;
    }
  }

  return streak;
}

export function loadTodayMissionCache(): { mission: Mission | null; date: string } | null {
  try {
    const raw = localStorage.getItem(TODAY_MISSION_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch (e) {
    return null;
  }
}

export function saveTodayMissionCache(mission: Mission): void {
  try {
    localStorage.setItem(
      TODAY_MISSION_KEY,
      JSON.stringify({
        mission,
        date: getTodayString(),
      })
    );
  } catch (e) {
    console.error('Failed to save today mission cache', e);
  }
}

export async function sendStampToGoogleSheet(record: StampRecord, settings: UserSettings): Promise<boolean> {
  if (!settings.googleSheetUrl || !settings.googleSheetUrl.trim()) {
    return false;
  }

  try {
    const payload = {
      date: record.date,
      userName: settings.userName || '멋진 어린이',
      missionTitle: record.missionTitle,
      category: record.category,
      mood: record.mood || '🌟',
      note: record.note || '',
      timestamp: new Date(record.timestamp).toLocaleString('ko-KR'),
    };

    // Google Apps Script requires mode no-cors for simple webhooks
    await fetch(settings.googleSheetUrl.trim(), {
      method: 'POST',
      mode: 'no-cors',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });
    return true;
  } catch (err) {
    console.error('Failed to send record to Google Sheet:', err);
    return false;
  }
}

