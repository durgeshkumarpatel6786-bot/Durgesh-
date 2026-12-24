import type { SessionRecord, ToolSlug } from '../types/speaker';

const HISTORY_KEY = 'fms_session_history_v1';
const THEME_KEY = 'fms_theme_v1';
const MAX_HISTORY = 12;

export function loadHistory(): SessionRecord[] {
  try {
    const raw = window.localStorage.getItem(HISTORY_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.slice(0, MAX_HISTORY) as SessionRecord[];
  } catch {
    return [];
  }
}

export function appendHistory(entry: {
  toolSlug: ToolSlug;
  toolName: string;
  detail: string;
  durationSec: number;
}): SessionRecord[] {
  const existing = loadHistory();
  const next: SessionRecord[] = [
    {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      ...entry,
      completedAt: new Date().toISOString(),
    },
    ...existing,
  ].slice(0, MAX_HISTORY);

  try {
    window.localStorage.setItem(HISTORY_KEY, JSON.stringify(next));
  } catch {
    // ignore storage quota errors
  }
  return next;
}

export function clearHistory(): void {
  try {
    window.localStorage.removeItem(HISTORY_KEY);
  } catch {
    // ignore
  }
}

export function loadTheme(): 'light' | 'dark' {
  try {
    const saved = window.localStorage.getItem(THEME_KEY);
    if (saved === 'dark' || saved === 'light') return saved;
  } catch {
    // ignore
  }
  return 'light';
}

export function saveTheme(theme: 'light' | 'dark'): void {
  try {
    window.localStorage.setItem(THEME_KEY, theme);
  } catch {
    // ignore
  }
}
