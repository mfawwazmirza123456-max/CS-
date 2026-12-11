import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  ChevronRight,
  Lightbulb,
  Play,
  RotateCcw,
  SkipForward,
  XCircle,
} from 'lucide-react';
import { BLOCK_CATALOG, BLOCK_CATEGORY_STYLES } from '../data/blocks';
import {
  countBlocks,
  evaluateExercise,
  executeProgram,
  gradeTestSubmission,
} from '../engine/interpreter';
import {
  BlockNode,
  CertificateDefinition,
  ExecutionResult,
  ExecutionStep,
  ExerciseCheckResult,
  GradeReport,
  SessionDefinition,
  SessionProgress,
  StageConfig,
} from '../types/coding';
import { BlockWorkspace } from './BlockWorkspace';
import { StageGrid } from './StageGrid';

export type SessionTab = 'learn' | 'exercise' | 'test';

interface SessionRunnerProps {
  session: SessionDefinition;
  progress: SessionProgress;
  totalSessions: number;
  hasNextSession: boolean;
  onMarkLessonRead: (sessionId: number) => void;
  onCompleteExercise: (
    sessionId: number,
    blocks: BlockNode[],
    helperBlocks: BlockNode[]
  ) => void;
  onCompleteTest: (
    sessionId: number,
    report: GradeReport,
    blocks: BlockNode[],
    helperBlocks: BlockNode[]
  ) => CertificateDefinition[];
  onGoToSession: (sessionId: number) => void;
  onOpenCertificates: () => void;
}

function initialFrameFromStage(stage: StageConfig): ExecutionStep {
  return {
    stepIndex: 0,
    activeBlockId: null,
    x: stage.start.x,
    y: stage.start.y,
    dir: stage.start.dir,
    collectedStars: [],
    collectedGems: [],
    collectedBatteries: [],
    paintedTiles: {},
    vars: {
      score: stage.initialVars?.score ?? 0,
      steps: stage.initialVars?.steps ?? 0,
      energy: stage.initialVars?.energy ?? 0,
    },
    speech: null,
    spokenMessages: [],
    statusMessage: 'Press Run Code to watch Pip follow your blocks.',
    error: null,
  };
}

function ExampleBlockPreview({ blocks }: { blocks: BlockNode[] }) {
  return (
    <div className="flex flex-col gap-1.5">
      {blocks.map((b) => {
        const def = BLOCK_CATALOG[b.type];
        const style = BLOCK_CATEGORY_STYLES[def.category];
        return (
          <div key={b.id} className={`rounded-lg border ${style.border} overflow-hidden`}>
            <div className={`px-3 py-1.5 text-xs font-semibold ${style.bg} ${style.text}`}>
              {def.label}
              {b.type === 'repeat' && ` (${b.count ?? 3} times)`}
              {b.type === 'repeat_var' && ` (${b.varName ?? 'steps'} times)`}
              {b.type === 'say' && ` "${b.text ?? 'Hello!'}"`}
              {b.type === 'set_var' && ` ${b.varName ?? 'score'} = ${b.varValue ?? 0}`}
              {b.type === 'change_var' &&
                (b.changeMode === 'double'
                  ? ` ${b.varName ?? 'score'} ×2`
                  : ` ${b.varName ?? 'score'} ${(b.varValue ?? 1) >= 0 ? '+' : ''}${b.varValue ?? 1}`)}
            </div>
            {b.children && b.children.length > 0 && (
              <div className="bg-slate-50 p-2 pl-4 border-t border-slate-200">
                <ExampleBlockPreview blocks={b.children} />
              </div>
            )}
            {b.elseChildren && b.elseChildren.length > 0 && (
              <div className="bg-teal-50/50 p-2 pl-4 border-t border-slate-200">
                <div className="text-[10px] font-semibold text-teal-800 mb-1">Else:</div>
                <ExampleBlockPreview blocks={b.elseChildren} />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

export function SessionRunner({
  session,
  progress,
  totalSessions,
  hasNextSession,
  onMarkLessonRead,
  onCompleteExercise,
  onCompleteTest,
  onGoToSession,
  onOpenCertificates,
}: SessionRunnerProps) {
  const [activeTab, setActiveTab] = useState<SessionTab>('learn');

  // Exercise & Test block states
  const [exerciseBlocks, setExerciseBlocks] = useState<BlockNode[]>(
    progress.exerciseBlocks ?? session.exercise.starterBlocks ?? []
  );
  const [exerciseHelper, setExerciseHelper] = useState<BlockNode[]>(
    progress.exerciseHelperBlocks ?? session.exercise.starterHelperBlocks ?? []
  );
  const [testBlocks, setTestBlocks] = useState<BlockNode[]>(progress.testBlocks ?? []);
  const [testHelper, setTestHelper] = useState<BlockNode[]>(
    progress.testHelperBlocks ?? session.test.starterHelperBlocks ?? []
  );

  // Hint toggle & Speed toggle
  const [showHint, setShowHint] = useState(false);
  const [fastMode, setFastMode] = useState(false);

  // Execution & playback state
  const [isRunning, setIsRunning] = useState(false);
  const [execResult, setExecResult] = useState<ExecutionResult | null>(null);
  const [frameIdx, setFrameIdx] = useState(0);
  const [exerciseCheck, setExerciseCheck] = useState<ExerciseCheckResult | null>(null);
  const [gradeReport, setGradeReport] = useState<GradeReport | null>(null);
  const [newlyEarnedCerts, setNewlyEarnedCerts] = useState<CertificateDefinition[]>([]);

  const timerRef = useRef<number | null>(null);

  const clearTimer = () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  };

  // Reset local workspace state when switching sessions
  useEffect(() => {
    clearTimer();
    setActiveTab('learn');
    setExerciseBlocks(progress.exerciseBlocks ?? session.exercise.starterBlocks ?? []);
    setExerciseHelper(progress.exerciseHelperBlocks ?? session.exercise.starterHelperBlocks ?? []);
    setTestBlocks(progress.testBlocks ?? []);
    setTestHelper(progress.testHelperBlocks ?? session.test.starterHelperBlocks ?? []);
    setShowHint(false);
    setIsRunning(false);
    setExecResult(null);
    setFrameIdx(0);
    setExerciseCheck(null);
    setGradeReport(null);
    setNewlyEarnedCerts([]);
    onMarkLessonRead(session.id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [session.id]);

  // Stop running when switching tabs
  const switchTab = (nextTab: SessionTab) => {
    clearTimer();
    setIsRunning(false);
    setExecResult(null);
    setFrameIdx(0);
    setShowHint(false);
    setExerciseCheck(null);
    setGradeReport(null);
    setNewlyEarnedCerts([]);
    setActiveTab(nextTab);
  };

  useEffect(() => {
    return () => clearTimer();
  }, []);

  const currentStage =
    activeTab === 'test' ? session.test.stage : session.exercise.stage;

  const currentFrame: ExecutionStep =
    execResult && execResult.frames[frameIdx]
      ? execResult.frames[frameIdx]
      : initialFrameFromStage(currentStage);

  const runPlayback = (mode: 'exercise' | 'test', blocks: BlockNode[], helper: BlockNode[]) => {
    clearTimer();
    setExerciseCheck(null);
    setGradeReport(null);
    setNewlyEarnedCerts([]);

    const stage = mode === 'test' ? session.test.stage : session.exercise.stage;
    const result = executeProgram(blocks, stage, helper);
    setExecResult(result);
    setFrameIdx(0);
    setIsRunning(true);

    const stepDelay = fastMode ? 160 : 340;
    let idx = 0;

    const advance = () => {
      idx += 1;
      if (idx < result.frames.length) {
        setFrameIdx(idx);
        timerRef.current = window.setTimeout(advance, stepDelay);
      } else {
        setIsRunning(false);
        if (mode === 'exercise') {
          const check = evaluateExercise(result, stage, session.exercise.criteria);
          setExerciseCheck(check);
          if (check.passed) {
            onCompleteExercise(session.id, blocks, helper);
          }
        } else {
          const report = gradeTestSubmission(
            result,
            stage,
            session.test.rubric,
            session.test.passMarks
          );
          setGradeReport(report);
          const unlocked = onCompleteTest(session.id, report, blocks, helper);
          setNewlyEarnedCerts(unlocked);
        }
      }
    };

    if (result.frames.length <= 1) {
      setIsRunning(false);
      if (mode === 'exercise') {
        setExerciseCheck(evaluateExercise(result, stage, session.exercise.criteria));
      } else {
        const report = gradeTestSubmission(
          result,
          stage,
          session.test.rubric,
          session.test.passMarks
        );
        setGradeReport(report);
        const unlocked = onCompleteTest(session.id, report, blocks, helper);
        setNewlyEarnedCerts(unlocked);
      }
    } else {
      timerRef.current = window.setTimeout(advance, stepDelay);
    }
  };

  const handleStepOnce = () => {
    clearTimer();
    setIsRunning(false);
    const mode = activeTab === 'test' ? 'test' : 'exercise';
    const blocks = mode === 'test' ? testBlocks : exerciseBlocks;
    const helper = mode === 'test' ? testHelper : exerciseHelper;
    const stage = mode === 'test' ? session.test.stage : session.exercise.stage;

    if (!execResult) {
      const result = executeProgram(blocks, stage, helper);
      setExecResult(result);
      const next = Math.min(1, result.frames.length - 1);
      setFrameIdx(next);
      return;
    }

    const next = Math.min(frameIdx + 1, execResult.frames.length - 1);
    setFrameIdx(next);
    if (next === execResult.frames.length - 1) {
      if (mode === 'exercise') {
        const check = evaluateExercise(execResult, stage, session.exercise.criteria);
        setExerciseCheck(check);
        if (check.passed) onCompleteExercise(session.id, blocks, helper);
      } else {
        const report = gradeTestSubmission(
          execResult,
          stage,
          session.test.rubric,
          session.test.passMarks
        );
        setGradeReport(report);
        const unlocked = onCompleteTest(session.id, report, blocks, helper);
        setNewlyEarnedCerts(unlocked);
      }
    }
  };

  const handleResetStage = () => {
    clearTimer();
    setIsRunning(false);
    setExecResult(null);
    setFrameIdx(0);
    setExerciseCheck(null);
    setGradeReport(null);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 py-6">
      {/* Session Header Strip */}
      <div className="mb-6 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 border-b border-slate-200 pb-5">
        <div>
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
            <span>Session {session.id} of {totalSessions}</span>
            <span aria-hidden="true">·</span>
            <span>Chapter {session.chapter}: {session.chapterTitle}</span>
            <span aria-hidden="true">·</span>
            <span>{session.concept}</span>
            {progress.testMarks !== null && (
              <>
                <span aria-hidden="true">·</span>
                <span className="font-mono font-semibold text-emerald-700 tabular-nums">
                  Best Mark: {progress.testMarks}/100
                </span>
              </>
            )}
          </div>
          <h1 className="mt-1 text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            {session.id}. {session.title}
          </h1>
        </div>

        {/* Phase Switcher Tabs */}
        <div
          className="inline-flex items-center gap-1 rounded-lg bg-slate-100 p-1 self-start lg:self-auto"
          role="tablist"
          aria-label="Session phases"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'learn'}
            onClick={() => switchTab('learn')}
            className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
              activeTab === 'learn'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            1. Learn
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'exercise'}
            onClick={() => switchTab('exercise')}
            className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
              activeTab === 'exercise'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            2. Exercise {progress.exerciseCompleted ? '✓' : ''}
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'test'}
            onClick={() => switchTab('test')}
            className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
              activeTab === 'test'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            3. Coding Test {progress.testCompleted ? '✓' : ''}
          </button>
        </div>
      </div>

      {/* PHASE 1: LEARN */}
      {activeTab === 'learn' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 rounded-xl border border-slate-200 bg-white p-6 shadow-xs">
            <p className="text-xs font-semibold text-sky-700">
              Concept Guide · {session.estimatedMinutes} min
            </p>
            <h2 className="mt-1.5 text-xl sm:text-2xl font-bold text-slate-900 text-balance">
              {session.lesson.headline}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              {session.lesson.explanation}
            </p>

            {/* Tip Box */}
            <div className="mt-5 flex items-start gap-3 rounded-lg border border-amber-200 bg-amber-50/70 p-4 text-sm text-amber-950">
              <Lightbulb className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
              <div>
                <span className="font-semibold">Explorer Tip: </span>
                <span>{session.lesson.tip}</span>
              </div>
            </div>

            {/* New Blocks Introduced */}
            {session.lesson.newBlocks.length > 0 && (
              <div className="mt-6">
                <h3 className="text-sm font-bold text-slate-900 mb-3">
                  New Blocks in This Session
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {session.lesson.newBlocks.map((nb) => {
                    const def = BLOCK_CATALOG[nb.type];
                    const style = BLOCK_CATEGORY_STYLES[def.category];
                    return (
                      <div
                        key={nb.type}
                        className="rounded-lg border border-slate-200 bg-slate-50 p-3.5"
                      >
                        <div
                          className={`inline-block rounded-md px-2.5 py-1 text-xs font-bold ${style.bg} ${style.text}`}
                        >
                          {def.label}
                        </div>
                        <p className="mt-2 text-xs leading-relaxed text-slate-600">
                          {nb.summary}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => switchTab('exercise')}
                className="inline-flex items-center gap-2 rounded-lg bg-sky-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-sky-700 transition-colors"
              >
                <span>Start Interactive Exercise</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => switchTab('test')}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
              >
                <span>Go to Coding Test</span>
              </button>
            </div>
          </div>

          {/* Example Block Pattern Card */}
          <div className="lg:col-span-5 rounded-xl border border-slate-200 bg-white p-6 shadow-xs">
            <h3 className="text-sm font-bold text-slate-900">
              Example Block Pattern
            </h3>
            <p className="mt-1 text-xs text-slate-500 mb-4">
              Look at how these blocks snap together from top to bottom.
            </p>
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
              <ExampleBlockPreview blocks={session.lesson.exampleBlocks} />
            </div>

            <div className="mt-5 border-t border-slate-100 pt-4 text-xs text-slate-600 space-y-1.5">
              <p className="font-semibold text-slate-800">What happens after Practice?</p>
              <p>
                Once you finish the interactive exercise, you will take{' '}
                <strong className="text-slate-900">{session.test.title}</strong> to write your own
                code and earn marks out of 100!
              </p>
            </div>
          </div>
        </div>
      )}

      {/* PHASE 2 & 3: INTERACTIVE EXERCISE OR CODING TEST */}
      {(activeTab === 'exercise' || activeTab === 'test') && (
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
          {/* Left: Prompt + Block Workspace */}
          <div className="xl:col-span-7 flex flex-col gap-4">
            {/* Mission / Test Prompt Card */}
            <div
              className={`rounded-xl border p-5 shadow-xs ${
                activeTab === 'test'
                  ? 'border-indigo-200 bg-indigo-50/40'
                  : 'border-slate-200 bg-white'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span
                  className={`text-xs font-bold ${
                    activeTab === 'test' ? 'text-indigo-700' : 'text-sky-700'
                  }`}
                >
                  {activeTab === 'test'
                    ? `Graded Coding Test · ${session.test.rubric.reduce((s, r) => s + r.maxMarks, 0)} Total Marks (Pass: ${session.test.passMarks})`
                    : 'Interactive Practice Exercise'}
                </span>
                <button
                  type="button"
                  onClick={() => setShowHint((v) => !v)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-700 hover:text-amber-900"
                >
                  <Lightbulb className="h-3.5 w-3.5" />
                  <span>{showHint ? 'Hide Hint' : 'Need a Hint?'}</span>
                </button>
              </div>

              <h2 className="mt-1.5 text-lg font-bold text-slate-900">
                {activeTab === 'test' ? session.test.title : session.exercise.title}
              </h2>

              {activeTab === 'test' && (
                <p className="mt-1 text-xs leading-relaxed text-slate-600">
                  {session.test.storyContext}
                </p>
              )}

              <p className="mt-2 text-sm font-medium text-slate-800">
                {activeTab === 'test' ? session.test.prompt : session.exercise.prompt}
              </p>

              {/* Rubric Preview before submitting test */}
              {activeTab === 'test' && (
                <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 border-t border-indigo-200/70 pt-2.5 text-xs text-slate-700">
                  {session.test.rubric.map((r) => (
                    <span key={r.id} className="tabular-nums">
                      {r.label}: <strong className="font-mono">{r.maxMarks} marks</strong>
                    </span>
                  ))}
                </div>
              )}

              {showHint && (
                <div className="mt-3 rounded-lg border border-amber-200 bg-amber-50 px-3.5 py-2.5 text-xs text-amber-950">
                  <strong>Hint: </strong>
                  {activeTab === 'test' ? session.test.hint : session.exercise.hint}
                </div>
              )}
            </div>

            {/* Block Workspace */}
            <BlockWorkspace
              toolbox={activeTab === 'test' ? session.test.toolbox : session.exercise.toolbox}
              blocks={activeTab === 'test' ? testBlocks : exerciseBlocks}
              onChangeBlocks={activeTab === 'test' ? setTestBlocks : setExerciseBlocks}
              usesHelper={
                activeTab === 'test' ? session.test.usesHelper : session.exercise.usesHelper
              }
              helperBlocks={activeTab === 'test' ? testHelper : exerciseHelper}
              onChangeHelperBlocks={activeTab === 'test' ? setTestHelper : setExerciseHelper}
              activeBlockId={currentFrame.activeBlockId}
              maxBlocks={activeTab === 'test' ? session.test.maxBlocks : session.exercise.maxBlocks}
              totalBlocksUsed={
                activeTab === 'test'
                  ? countBlocks(testBlocks, testHelper)
                  : countBlocks(exerciseBlocks, exerciseHelper)
              }
              disabled={isRunning}
            />
          </div>

          {/* Right: Stage + Playback + Results / Marks */}
          <div className="xl:col-span-5 flex flex-col gap-4">
            {/* Run Toolbar */}
            <div className="rounded-xl border border-slate-200 bg-white p-3.5 shadow-xs flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  disabled={
                    isRunning ||
                    (activeTab === 'test' ? testBlocks.length === 0 : exerciseBlocks.length === 0)
                  }
                  onClick={() =>
                    runPlayback(
                      activeTab === 'test' ? 'test' : 'exercise',
                      activeTab === 'test' ? testBlocks : exerciseBlocks,
                      activeTab === 'test' ? testHelper : exerciseHelper
                    )
                  }
                  className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold text-white transition-colors disabled:opacity-45 whitespace-nowrap shrink-0 ${
                    activeTab === 'test'
                      ? 'bg-indigo-600 hover:bg-indigo-700'
                      : 'bg-emerald-600 hover:bg-emerald-700'
                  }`}
                >
                  <Play className="h-4 w-4 fill-current" />
                  <span>
                    {isRunning
                      ? 'Running...'
                      : activeTab === 'test'
                      ? 'Submit Test for Marks'
                      : 'Run Code'}
                  </span>
                </button>

                <button
                  type="button"
                  disabled={
                    isRunning ||
                    (activeTab === 'test' ? testBlocks.length === 0 : exerciseBlocks.length === 0)
                  }
                  onClick={handleStepOnce}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-45 whitespace-nowrap shrink-0"
                >
                  <SkipForward className="h-3.5 w-3.5" />
                  <span>Step</span>
                </button>

                <button
                  type="button"
                  onClick={handleResetStage}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 whitespace-nowrap shrink-0"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Reset</span>
                </button>
              </div>

              <button
                type="button"
                onClick={() => setFastMode((f) => !f)}
                className={`rounded-md px-2.5 py-1.5 text-xs font-semibold border transition-colors ${
                  fastMode
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-slate-50 text-slate-600 border-slate-200 hover:text-slate-900'
                }`}
              >
                {fastMode ? 'Speed: Fast' : 'Speed: Normal'}
              </button>
            </div>

            {/* Explorer Stage Grid */}
            <StageGrid stage={currentStage} frame={currentFrame} isRunning={isRunning} />

            {/* Practice Exercise Checklist Result */}
            {activeTab === 'exercise' && exerciseCheck && (
              <div
                className={`rounded-xl border p-4 shadow-xs ${
                  exerciseCheck.passed
                    ? 'border-emerald-300 bg-emerald-50/70'
                    : 'border-amber-300 bg-amber-50/70'
                }`}
              >
                <div className="flex items-start gap-2.5">
                  {exerciseCheck.passed ? (
                    <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
                  ) : (
                    <XCircle className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
                  )}
                  <div className="flex-1">
                    <h3 className="text-sm font-bold text-slate-900">
                      {exerciseCheck.passed ? 'Exercise Complete!' : 'Keep Trying'}
                    </h3>
                    <p className="mt-0.5 text-xs text-slate-700">{exerciseCheck.summary}</p>
                  </div>
                </div>

                <ul className="mt-3 space-y-1.5 border-t border-slate-200/70 pt-2.5 text-xs">
                  {exerciseCheck.checks.map((c, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <span className={c.ok ? 'text-emerald-700 font-bold' : 'text-rose-700 font-bold'}>
                        {c.ok ? 'PASS' : 'TODO'}
                      </span>
                      <span className="text-slate-700">{c.label}</span>
                    </li>
                  ))}
                </ul>

                {exerciseCheck.passed && (
                  <div className="mt-4">
                    <button
                      type="button"
                      onClick={() => switchTab('test')}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700 transition-colors"
                    >
                      <span>Take Session {session.id} Coding Test (100 Marks)</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* Graded Test Marks Report Card */}
            {activeTab === 'test' && gradeReport && (
              <div
                className={`rounded-xl border p-5 shadow-xs ${
                  gradeReport.passed
                    ? 'border-emerald-300 bg-white'
                    : 'border-rose-300 bg-white'
                }`}
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-100 pb-3">
                  <div>
                    <span
                      className={`text-xs font-bold ${
                        gradeReport.passed ? 'text-emerald-700' : 'text-rose-700'
                      }`}
                    >
                      {gradeReport.passed ? 'PASSED' : 'NEEDS REVISION'} · {gradeReport.gradeLabel}
                    </span>
                    <h3 className="text-lg font-bold text-slate-900">Test Marks Report</h3>
                  </div>
                  <div className="text-right font-mono tabular-nums">
                    <span className="text-2xl font-extrabold text-slate-900">
                      {gradeReport.totalMarks}
                    </span>
                    <span className="text-sm text-slate-500"> / {gradeReport.maxMarks}</span>
                  </div>
                </div>

                <p className="mt-2.5 text-xs text-slate-600">{gradeReport.summary}</p>

                {/* Marks Breakdown */}
                <div className="mt-4 space-y-2.5">
                  {gradeReport.breakdown.map((item) => (
                    <div
                      key={item.id}
                      className="rounded-lg border border-slate-200 bg-slate-50/70 px-3 py-2"
                    >
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="font-semibold text-slate-800">{item.label}</span>
                        <span
                          className={`font-mono font-bold tabular-nums ${
                            item.passed ? 'text-emerald-700' : 'text-amber-700'
                          }`}
                        >
                          {item.earned} / {item.maxMarks}
                        </span>
                      </div>
                      <p className="mt-0.5 text-[11px] text-slate-500">{item.feedback}</p>
                    </div>
                  ))}
                </div>

                {/* Newly Unlocked Certificates Notification */}
                {newlyEarnedCerts.length > 0 && (
                  <div className="mt-4 rounded-lg border border-amber-300 bg-amber-50 p-3.5">
                    <div className="flex items-start gap-2.5">
                      <Award className="h-5 w-5 text-amber-700 shrink-0 mt-0.5" />
                      <div className="flex-1">
                        <p className="text-xs font-bold text-amber-950">
                          New Certificate Awarded!
                        </p>
                        <p className="mt-0.5 text-xs text-amber-900">
                          You earned:{' '}
                          <strong>{newlyEarnedCerts.map((c) => c.title).join(', ')}</strong>
                        </p>
                        <button
                          type="button"
                          onClick={onOpenCertificates}
                          className="mt-2 inline-flex items-center gap-1 text-xs font-bold text-amber-900 underline hover:text-amber-950"
                        >
                          <span>View & Print Certificate</span>
                          <ChevronRight className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {/* Next Session Button */}
                {gradeReport.passed && (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {hasNextSession ? (
                      <button
                        type="button"
                        onClick={() => onGoToSession(session.id + 1)}
                        className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-sky-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-sky-700 transition-colors"
                      >
                        <span>Continue to Session {session.id + 1}</span>
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={onOpenCertificates}
                        className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-amber-500 px-4 py-2.5 text-sm font-bold text-slate-950 hover:bg-amber-400 transition-colors"
                      >
                        <Award className="h-4 w-4" />
                        <span>View Your 30-Session Graduation Certificate</span>
                      </button>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
