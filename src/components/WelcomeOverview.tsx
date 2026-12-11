import { useState } from 'react';
import { ArrowRight, Award, BookOpen, CheckCircle2, Code2 } from 'lucide-react';
import { CERTIFICATES } from '../data/certificates';
import { CURRICULUM } from '../data/curriculum';
import { LearnerProgressState } from '../types/coding';
import { getSessionProgress } from '../utils/storage';

interface WelcomeOverviewProps {
  progressState: LearnerProgressState;
  onStartSession: (sessionId: number) => void;
  onOpenCurriculum: () => void;
  onOpenCertificates: () => void;
  onUpdateName: (name: string) => void;
}

const HERO_IMAGE_PATH = '/src/assets/images/hero_codesprout_mascot_1797002428123.jpg';

export function WelcomeOverview({
  progressState,
  onStartSession,
  onOpenCurriculum,
  onOpenCertificates,
  onUpdateName,
}: WelcomeOverviewProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const [editingName, setEditingName] = useState(false);
  const [nameDraft, setNameDraft] = useState(progressState.learnerName);

  const completedTests = CURRICULUM.filter(
    (s) => getSessionProgress(progressState, s.id).testCompleted
  ).length;

  const earnedCertificates = CERTIFICATES.filter((cert) =>
    cert.requiredSessions.every((id) => getSessionProgress(progressState, id).testCompleted)
  ).length;

  const totalMarks = CURRICULUM.reduce(
    (acc, s) => acc + (getSessionProgress(progressState, s.id).testMarks ?? 0),
    0
  );

  const currentSession =
    CURRICULUM.find((s) => s.id === progressState.currentSessionId) ?? CURRICULUM[0];

  const handleSaveName = (e: React.FormEvent) => {
    e.preventDefault();
    if (nameDraft.trim()) {
      onUpdateName(nameDraft.trim());
    }
    setEditingName(false);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 py-8 lg:py-12">
      {/* 2-Column Hero Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-6 flex flex-col justify-center">
          <div className="text-xs font-semibold text-sky-700">
            Friendly Block Coding Academy · 30 Interactive Sessions
          </div>
          <h1 className="mt-2 text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 text-balance leading-[1.12]">
            Learn real coding by snapping colorful blocks together.
          </h1>
          <p className="mt-4 text-base sm:text-lg leading-relaxed text-slate-600 max-w-xl">
            Guide Pip the Explorer through 30 step-by-step sessions—from your very first move to
            loops, smart logic, variables, and functions. Finish each session with a graded coding
            test to earn marks and unlock certificates.
          </p>

          {/* Friendly Name Greeting */}
          <div className="mt-5 flex flex-wrap items-center gap-3 text-sm text-slate-600">
            {editingName ? (
              <form onSubmit={handleSaveName} className="flex items-center gap-2">
                <input
                  type="text"
                  maxLength={40}
                  value={nameDraft}
                  onChange={(e) => setNameDraft(e.target.value)}
                  aria-label="Your name"
                  className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm font-medium text-slate-900"
                />
                <button
                  type="submit"
                  className="rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white"
                >
                  Save
                </button>
              </form>
            ) : (
              <>
                <span>
                  Explorer: <strong className="text-slate-900">{progressState.learnerName}</strong>
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setNameDraft(progressState.learnerName);
                    setEditingName(true);
                  }}
                  className="text-xs font-semibold text-sky-700 underline hover:text-sky-900"
                >
                  Change Name
                </button>
              </>
            )}
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onStartSession(currentSession.id)}
              className="inline-flex items-center gap-2 rounded-lg bg-sky-600 px-5 py-3 text-sm font-semibold text-white hover:bg-sky-700 transition-colors"
            >
              <span>
                {completedTests === 0
                  ? 'Start Session 1: Hello, Pip!'
                  : `Continue Session ${currentSession.id}: ${currentSession.title}`}
              </span>
              <ArrowRight className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={onOpenCurriculum}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
            >
              <span>Browse All 30 Sessions</span>
            </button>
          </div>
        </div>

        {/* Hero Visual */}
        <div className="lg:col-span-6">
          <div className="h-full overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
            {!imgFailed ? (
              <img
                src={HERO_IMAGE_PATH}
                alt="Pip the friendly explorer robot arranging colorful coding blocks in a sunny studio"
                referrerPolicy="no-referrer"
                onError={() => setImgFailed(true)}
                className="h-full min-h-[280px] w-full object-cover"
              />
            ) : (
              <div className="flex h-full min-h-[280px] flex-col items-center justify-center bg-gradient-to-br from-sky-50 to-amber-50 p-8 text-center">
                <Code2 className="h-14 w-14 text-sky-600" />
                <p className="mt-3 text-base font-bold text-slate-900">CodeSprout Explorer Studio</p>
                <p className="mt-1 text-xs text-slate-600">
                  30 Interactive Coding Sessions & Certificates
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* 4-Column Progress Summary Row */}
      <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
          <div className="text-xs font-medium text-slate-500">Current Session</div>
          <div className="mt-1 text-xl font-extrabold text-slate-900 font-mono tabular-nums">
            {currentSession.id} / 30
          </div>
          <div className="mt-1 text-xs text-slate-500 truncate">{currentSession.title}</div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
          <div className="text-xs font-medium text-slate-500">Coding Tests Passed</div>
          <div className="mt-1 text-xl font-extrabold text-emerald-700 font-mono tabular-nums">
            {completedTests} / 30
          </div>
          <div className="mt-1 text-xs text-slate-500">100 marks per test</div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
          <div className="text-xs font-medium text-slate-500">Total Marks Earned</div>
          <div className="mt-1 text-xl font-extrabold text-indigo-700 font-mono tabular-nums">
            {totalMarks} / 3000
          </div>
          <div className="mt-1 text-xs text-slate-500">Cumulative academy score</div>
        </div>

        <button
          type="button"
          onClick={onOpenCertificates}
          className="text-left rounded-xl border border-slate-200 bg-white p-5 shadow-xs hover:border-amber-400 transition-colors"
        >
          <div className="text-xs font-medium text-slate-500">Certificates Awarded</div>
          <div className="mt-1 text-xl font-extrabold text-amber-700 font-mono tabular-nums">
            {earnedCertificates} / {CERTIFICATES.length}
          </div>
          <div className="mt-1 text-xs font-semibold text-sky-700">View awards →</div>
        </button>
      </div>

      {/* 3-Step Learning Loop Explanation */}
      <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 border-t border-slate-200 pt-10">
        <div>
          <BookOpen className="h-6 w-6 text-sky-600" />
          <h2 className="mt-3 text-lg font-bold text-slate-900">01. Learn & Practice</h2>
          <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
            Each session starts with a quick visual lesson and an interactive exercise where you
            snap blocks together and watch Pip run them step by step.
          </p>
        </div>

        <div>
          <CheckCircle2 className="h-6 w-6 text-indigo-600" />
          <h2 className="mt-3 text-lg font-bold text-slate-900">02. Take Graded Coding Tests</h2>
          <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
            Right after finishing Session 1—and every session after—you solve a themed coding
            challenge graded out of 100 marks with a full rubric breakdown.
          </p>
        </div>

        <div>
          <Award className="h-6 w-6 text-amber-600" />
          <h2 className="mt-3 text-lg font-bold text-slate-900">03. Earn Certificates</h2>
          <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
            Unlock your First Code Explorer certificate after Session 1, collect all 5 Chapter
            certificates, and graduate with honors after Session 30.
          </p>
        </div>
      </div>
    </div>
  );
}
