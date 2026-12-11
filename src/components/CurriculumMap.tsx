import { CheckCircle2, Lock, Play, Unlock } from 'lucide-react';
import { CURRICULUM } from '../data/curriculum';
import { LearnerProgressState } from '../types/coding';
import { getSessionProgress, isSessionUnlocked } from '../utils/storage';

interface CurriculumMapProps {
  progressState: LearnerProgressState;
  onSelectSession: (sessionId: number) => void;
  onToggleUnlockAll: () => void;
}

const CHAPTERS = [
  { id: 1, title: 'First Steps & Sequences', sessions: 'Sessions 1–6' },
  { id: 2, title: 'Loops & Patterns', sessions: 'Sessions 7–12' },
  { id: 3, title: 'Conditions & Smart Sensing', sessions: 'Sessions 13–18' },
  { id: 4, title: 'Variables & Counting', sessions: 'Sessions 19–24' },
  { id: 5, title: 'Functions & Master Projects', sessions: 'Sessions 25–30' },
];

export function CurriculumMap({
  progressState,
  onSelectSession,
  onToggleUnlockAll,
}: CurriculumMapProps) {
  const completedCount = CURRICULUM.filter(
    (s) => getSessionProgress(progressState, s.id).testCompleted
  ).length;

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 py-8">
      <div className="mb-8 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <p className="text-xs font-semibold text-sky-700">
            30-Session Learning Path · {completedCount} of 30 Completed
          </p>
          <h1 className="mt-1 text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            Curriculum Map
          </h1>
          <p className="mt-1.5 max-w-2xl text-sm text-slate-600">
            Complete each session’s lesson, practice exercise, and 100-mark coding test to unlock
            the next session and earn chapter certificates.
          </p>
        </div>

        <button
          type="button"
          onClick={onToggleUnlockAll}
          className={`inline-flex items-center gap-2 rounded-lg border px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
            progressState.unlockAllPreview
              ? 'border-sky-600 bg-sky-50 text-sky-900'
              : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
          }`}
        >
          {progressState.unlockAllPreview ? (
            <Unlock className="h-3.5 w-3.5 text-sky-700" />
          ) : (
            <Lock className="h-3.5 w-3.5 text-slate-500" />
          )}
          <span>
            {progressState.unlockAllPreview
              ? 'Explorer Mode: All 30 Unlocked'
              : 'Unlock All 30 Sessions'}
          </span>
        </button>
      </div>

      <div className="space-y-10">
        {CHAPTERS.map((chapter) => {
          const items = CURRICULUM.filter((s) => s.chapter === chapter.id);
          const chapterDone = items.filter(
            (s) => getSessionProgress(progressState, s.id).testCompleted
          ).length;

          return (
            <section key={chapter.id}>
              <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
                <h2 className="text-lg font-bold text-slate-900">
                  0{chapter.id}. {chapter.title}
                </h2>
                <span className="text-xs font-medium text-slate-500 tabular-nums">
                  {chapter.sessions} · {chapterDone}/{items.length} tests passed
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {items.map((session) => {
                  const unlocked = isSessionUnlocked(progressState, session.id);
                  const sp = getSessionProgress(progressState, session.id);
                  const isCurrent = progressState.currentSessionId === session.id;

                  return (
                    <button
                      key={session.id}
                      type="button"
                      disabled={!unlocked}
                      onClick={() => onSelectSession(session.id)}
                      className={`group text-left rounded-xl border p-5 transition-all ${
                        !unlocked
                          ? 'border-slate-200 bg-slate-100/70 text-slate-400 cursor-not-allowed'
                          : isCurrent
                          ? 'border-sky-500 bg-white shadow-sm ring-1 ring-sky-500/20 hover:border-sky-600'
                          : 'border-slate-200 bg-white shadow-xs hover:border-slate-300 hover:-translate-y-0.5'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                        <span className="font-mono font-semibold tabular-nums">
                          Session {session.id} · {session.estimatedMinutes} min
                        </span>
                        {sp.testCompleted ? (
                          <span className="inline-flex items-center gap-1 font-semibold text-emerald-700">
                            <CheckCircle2 className="h-3.5 w-3.5" />
                            <span className="font-mono tabular-nums">
                              {sp.testMarks ?? 0}/100
                            </span>
                          </span>
                        ) : unlocked ? (
                          <span className="inline-flex items-center gap-1 font-semibold text-sky-700">
                            <Play className="h-3 w-3 fill-current" />
                            <span>{isCurrent ? 'Current' : 'Open'}</span>
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-slate-400">
                            <Lock className="h-3.5 w-3.5" />
                            <span>Locked</span>
                          </span>
                        )}
                      </div>

                      <h3
                        className={`mt-2 text-base font-bold ${
                          unlocked ? 'text-slate-900 group-hover:text-sky-700' : 'text-slate-500'
                        }`}
                      >
                        {session.title}
                      </h3>
                      <p className="mt-1 text-xs text-slate-500 line-clamp-2">
                        {session.concept} · {session.test.title}
                      </p>
                    </button>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
