import { ArrowRight } from 'lucide-react';
import { CURRICULUM } from '../data/curriculum';
import { LearnerProgressState } from '../types/coding';
import { getSessionProgress, isSessionUnlocked } from '../utils/storage';

interface MarksOverviewProps {
  progressState: LearnerProgressState;
  onOpenSession: (sessionId: number) => void;
}

export function MarksOverview({ progressState, onOpenSession }: MarksOverviewProps) {
  const rows = CURRICULUM.map((s) => {
    const sp = getSessionProgress(progressState, s.id);
    const unlocked = isSessionUnlocked(progressState, s.id);
    return { session: s, progress: sp, unlocked };
  });

  const attempted = rows.filter((r) => r.progress.testMarks !== null);
  const passed = rows.filter((r) => r.progress.testCompleted);
  const totalMarks = attempted.reduce((acc, r) => acc + (r.progress.testMarks ?? 0), 0);
  const maxPossible = CURRICULUM.length * 100;
  const averageScore =
    attempted.length > 0 ? Math.round(totalMarks / attempted.length) : 0;

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-8">
      <div className="mb-8 border-b border-slate-200 pb-6">
        <p className="text-xs font-semibold text-indigo-700">
          Student Assessment Record · {progressState.learnerName}
        </p>
        <h1 className="mt-1 text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
          Coding Test Marks
        </h1>
        <p className="mt-1.5 text-sm text-slate-600">
          Every session ends with a hands-on coding test graded out of 100 marks. Pass all 30 tests
          to graduate!
        </p>
      </div>

      {/* Summary KPI Row */}
      <div className="mb-8 grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
          <div className="text-xs font-medium text-slate-500">Tests Passed</div>
          <div className="mt-1 text-2xl font-extrabold text-slate-900 font-mono tabular-nums">
            {passed.length} / 30
          </div>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
          <div className="text-xs font-medium text-slate-500">Total Marks Earned</div>
          <div className="mt-1 text-2xl font-extrabold text-slate-900 font-mono tabular-nums">
            {totalMarks} / {maxPossible}
          </div>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
          <div className="text-xs font-medium text-slate-500">Average Test Score</div>
          <div className="mt-1 text-2xl font-extrabold text-indigo-700 font-mono tabular-nums">
            {attempted.length > 0 ? `${averageScore}%` : '—'}
          </div>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
          <div className="text-xs font-medium text-slate-500">Exercises Finished</div>
          <div className="mt-1 text-2xl font-extrabold text-emerald-700 font-mono tabular-nums">
            {rows.filter((r) => r.progress.exerciseCompleted).length} / 30
          </div>
        </div>
      </div>

      {/* Gradebook Table */}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                <th className="py-3 px-4">Session</th>
                <th className="py-3 px-4">Coding Test</th>
                <th className="py-3 px-4">Exercise</th>
                <th className="py-3 px-4">Marks</th>
                <th className="py-3 px-4">Grade</th>
                <th className="py-3 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {rows.map(({ session, progress, unlocked }) => (
                <tr key={session.id} className="hover:bg-slate-50/70">
                  <td className="py-3 px-4 font-mono text-xs text-slate-600 tabular-nums whitespace-nowrap">
                    Session {session.id}
                  </td>
                  <td className="py-3 px-4">
                    <div className="font-semibold text-slate-900">{session.test.title}</div>
                    <div className="text-xs text-slate-500">
                      Chapter {session.chapter} · {session.concept}
                    </div>
                  </td>
                  <td className="py-3 px-4 text-xs">
                    {progress.exerciseCompleted ? (
                      <span className="font-semibold text-emerald-700">Completed</span>
                    ) : (
                      <span className="text-slate-400">Pending</span>
                    )}
                  </td>
                  <td className="py-3 px-4 font-mono text-xs font-bold tabular-nums">
                    {progress.testMarks !== null ? (
                      <span
                        className={
                          progress.testCompleted ? 'text-emerald-700' : 'text-amber-700'
                        }
                      >
                        {progress.testMarks} / 100
                      </span>
                    ) : (
                      <span className="text-slate-400">—</span>
                    )}
                  </td>
                  <td className="py-3 px-4 text-xs text-slate-700">
                    {progress.testGradeLabel ?? 'Not Taken'}
                  </td>
                  <td className="py-3 px-4 text-right">
                    {unlocked ? (
                      <button
                        type="button"
                        onClick={() => onOpenSession(session.id)}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-sky-700 hover:text-sky-900"
                      >
                        <span>{progress.testCompleted ? 'Retake' : 'Open'}</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    ) : (
                      <span className="text-xs text-slate-400">Locked</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
