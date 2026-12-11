import { LearnerProgressState, SessionProgress } from '../types/coding';

const STORAGE_KEY = 'codesprout_academy_v1';

export const DEFAULT_PROGRESS: LearnerProgressState = {
  learnerName: 'Young Coder',
  unlockAllPreview: false,
  currentSessionId: 1,
  sessions: {},
};

export function loadProgress(): LearnerProgressState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<LearnerProgressState>;
    return {
      learnerName:
        typeof parsed.learnerName === 'string' && parsed.learnerName.trim()
          ? parsed.learnerName
          : 'Young Coder',
      unlockAllPreview: Boolean(parsed.unlockAllPreview),
      currentSessionId:
        typeof parsed.currentSessionId === 'number' &&
        parsed.currentSessionId >= 1 &&
        parsed.currentSessionId <= 30
          ? parsed.currentSessionId
          : 1,
      sessions: parsed.sessions && typeof parsed.sessions === 'object' ? parsed.sessions : {},
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export function saveProgress(state: LearnerProgressState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function getSessionProgress(
  state: LearnerProgressState,
  sessionId: number
): SessionProgress {
  return (
    state.sessions[sessionId] ?? {
      lessonRead: false,
      exerciseCompleted: false,
      testCompleted: false,
      testMarks: null,
      testMaxMarks: 100,
      testGradeLabel: null,
      lastUpdatedAt: '',
    }
  );
}

export function isSessionUnlocked(state: LearnerProgressState, sessionId: number): boolean {
  if (state.unlockAllPreview || sessionId === 1) return true;
  const prev = state.sessions[sessionId - 1];
  return Boolean(prev?.testCompleted);
}
