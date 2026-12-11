/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { CertificatesView } from './components/CertificatesView';
import { CurriculumMap } from './components/CurriculumMap';
import { MarksOverview } from './components/MarksOverview';
import { SessionRunner } from './components/SessionRunner';
import { WelcomeOverview } from './components/WelcomeOverview';
import { CERTIFICATES } from './data/certificates';
import { CURRICULUM } from './data/curriculum';
import {
  BlockNode,
  CertificateDefinition,
  GradeReport,
  LearnerProgressState,
} from './types/coding';
import { getSessionProgress, loadProgress, saveProgress } from './utils/storage';

type AppView = 'home' | 'session' | 'curriculum' | 'marks' | 'certificates';

export default function App() {
  const [progress, setProgress] = useState<LearnerProgressState>(() => loadProgress());
  const [view, setView] = useState<AppView>('home');

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  const activeSession =
    CURRICULUM.find((s) => s.id === progress.currentSessionId) ?? CURRICULUM[0];

  const openSession = (sessionId: number) => {
    setProgress((prev) => ({
      ...prev,
      currentSessionId: sessionId,
    }));
    setView('session');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleMarkLessonRead = (sessionId: number) => {
    setProgress((prev) => {
      const cur = getSessionProgress(prev, sessionId);
      if (cur.lessonRead) return prev;
      return {
        ...prev,
        sessions: {
          ...prev.sessions,
          [sessionId]: {
            ...cur,
            lessonRead: true,
            lastUpdatedAt: new Date().toISOString(),
          },
        },
      };
    });
  };

  const handleCompleteExercise = (
    sessionId: number,
    blocks: BlockNode[],
    helperBlocks: BlockNode[]
  ) => {
    setProgress((prev) => {
      const cur = getSessionProgress(prev, sessionId);
      return {
        ...prev,
        sessions: {
          ...prev.sessions,
          [sessionId]: {
            ...cur,
            exerciseCompleted: true,
            exerciseBlocks: blocks,
            exerciseHelperBlocks: helperBlocks,
            lastUpdatedAt: new Date().toISOString(),
          },
        },
      };
    });
  };

  const handleCompleteTest = (
    sessionId: number,
    report: GradeReport,
    blocks: BlockNode[],
    helperBlocks: BlockNode[]
  ): CertificateDefinition[] => {
    const previouslyEarnedIds = new Set(
      CERTIFICATES.filter((cert) =>
        cert.requiredSessions.every(
          (id) => getSessionProgress(progress, id).testCompleted
        )
      ).map((c) => c.id)
    );

    const cur = getSessionProgress(progress, sessionId);
    const bestMarks =
      cur.testMarks !== null ? Math.max(cur.testMarks, report.totalMarks) : report.totalMarks;
    const isNowPassed = cur.testCompleted || report.passed;

    const nextState: LearnerProgressState = {
      ...progress,
      currentSessionId:
        report.passed && sessionId < CURRICULUM.length
          ? Math.max(progress.currentSessionId, sessionId)
          : progress.currentSessionId,
      sessions: {
        ...progress.sessions,
        [sessionId]: {
          ...cur,
          testCompleted: isNowPassed,
          testMarks: bestMarks,
          testMaxMarks: report.maxMarks,
          testGradeLabel:
            bestMarks === report.totalMarks
              ? report.gradeLabel
              : cur.testGradeLabel ?? report.gradeLabel,
          testBlocks: blocks,
          testHelperBlocks: helperBlocks,
          lastUpdatedAt: new Date().toISOString(),
        },
      },
    };

    setProgress(nextState);

    if (!report.passed) return [];

    return CERTIFICATES.filter(
      (cert) =>
        !previouslyEarnedIds.has(cert.id) &&
        cert.requiredSessions.every(
          (id) => getSessionProgress(nextState, id).testCompleted
        )
    );
  };

  const handleToggleUnlockAll = () => {
    setProgress((prev) => ({
      ...prev,
      unlockAllPreview: !prev.unlockAllPreview,
    }));
  };

  const handleUpdateName = (name: string) => {
    setProgress((prev) => ({
      ...prev,
      learnerName: name,
    }));
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      {/* Strict 3-Zone Top Navigation Bar */}
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-xs">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 py-3.5">
          {/* Zone 1: Single text element wordmark */}
          <button
            type="button"
            onClick={() => setView('home')}
            className="font-display text-xl font-extrabold tracking-tight text-slate-900 whitespace-nowrap shrink-0"
          >
            CodeSprout
          </button>

          {/* Zone 2: Clean single-line text navigation links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600"
          >
            <button
              type="button"
              onClick={() => setView('home')}
              className={`hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 ${
                view === 'home' ? 'text-slate-900 font-semibold underline' : ''
              }`}
            >
              Overview
            </button>
            <button
              type="button"
              onClick={() => setView('curriculum')}
              className={`hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 ${
                view === 'curriculum' ? 'text-slate-900 font-semibold underline' : ''
              }`}
            >
              Curriculum
            </button>
            <button
              type="button"
              onClick={() => setView('marks')}
              className={`hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 ${
                view === 'marks' ? 'text-slate-900 font-semibold underline' : ''
              }`}
            >
              My Marks
            </button>
            <button
              type="button"
              onClick={() => setView('certificates')}
              className={`hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 ${
                view === 'certificates' ? 'text-slate-900 font-semibold underline' : ''
              }`}
            >
              Certificates
            </button>
          </nav>

          {/* Zone 3: 1 Primary Action */}
          <div className="shrink-0">
            <button
              type="button"
              onClick={() => openSession(progress.currentSessionId)}
              className="rounded-lg bg-sky-600 px-4 py-2 text-xs font-semibold text-white hover:bg-sky-700 transition-colors whitespace-nowrap shrink-0"
            >
              {view === 'session'
                ? `Session ${activeSession.id} of 30`
                : `Open Session ${progress.currentSessionId}`}
            </button>
          </div>
        </div>

        {/* Mobile Secondary Quick Nav (only visible on small screens) */}
        <div className="flex md:hidden items-center justify-around border-t border-slate-100 px-2 py-2 text-xs font-medium text-slate-600">
          <button
            type="button"
            onClick={() => setView('home')}
            className={view === 'home' ? 'text-sky-700 font-semibold' : ''}
          >
            Overview
          </button>
          <button
            type="button"
            onClick={() => setView('curriculum')}
            className={view === 'curriculum' ? 'text-sky-700 font-semibold' : ''}
          >
            Curriculum
          </button>
          <button
            type="button"
            onClick={() => setView('marks')}
            className={view === 'marks' ? 'text-sky-700 font-semibold' : ''}
          >
            Marks
          </button>
          <button
            type="button"
            onClick={() => setView('certificates')}
            className={view === 'certificates' ? 'text-sky-700 font-semibold' : ''}
          >
            Certificates
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {view === 'home' && (
          <WelcomeOverview
            progressState={progress}
            onStartSession={openSession}
            onOpenCurriculum={() => setView('curriculum')}
            onOpenCertificates={() => setView('certificates')}
            onUpdateName={handleUpdateName}
          />
        )}

        {view === 'session' && (
          <SessionRunner
            session={activeSession}
            progress={getSessionProgress(progress, activeSession.id)}
            totalSessions={CURRICULUM.length}
            hasNextSession={activeSession.id < CURRICULUM.length}
            onMarkLessonRead={handleMarkLessonRead}
            onCompleteExercise={handleCompleteExercise}
            onCompleteTest={handleCompleteTest}
            onGoToSession={openSession}
            onOpenCertificates={() => setView('certificates')}
          />
        )}

        {view === 'curriculum' && (
          <CurriculumMap
            progressState={progress}
            onSelectSession={openSession}
            onToggleUnlockAll={handleToggleUnlockAll}
          />
        )}

        {view === 'marks' && (
          <MarksOverview
            progressState={progress}
            onOpenSession={openSession}
          />
        )}

        {view === 'certificates' && (
          <CertificatesView
            progressState={progress}
            onUpdateName={handleUpdateName}
            onGoToSession={openSession}
          />
        )}
      </main>

      <footer className="no-print border-t border-slate-200 bg-white py-5 text-center text-xs text-slate-500">
        CodeSprout · 30 Interactive Coding Sessions & Graded Tests for Young Coders
      </footer>
    </div>
  );
}
