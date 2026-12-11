export type Direction = 0 | 1 | 2 | 3; // 0: North, 1: East, 2: South, 3: West

export type BlockCategory = 'motion' | 'loops' | 'logic' | 'variables' | 'functions';

export type BlockType =
  | 'move_forward'
  | 'turn_left'
  | 'turn_right'
  | 'jump'
  | 'paint_tile'
  | 'say'
  | 'repeat'
  | 'if_obstacle_ahead'
  | 'if_path_clear'
  | 'if_on_gem'
  | 'if_else_path'
  | 'set_var'
  | 'change_var'
  | 'repeat_var'
  | 'call_helper';

export type PaintColor = 'sky' | 'amber' | 'emerald' | 'rose';
export type VarName = 'score' | 'steps' | 'energy';

export interface BlockNode {
  id: string;
  type: BlockType;
  count?: number;
  text?: string;
  color?: PaintColor;
  varName?: VarName;
  varValue?: number;
  changeMode?: 'add' | 'double';
  children?: BlockNode[];
  elseChildren?: BlockNode[];
}

export interface Coord {
  x: number;
  y: number;
}

export interface StageConfig {
  cols: number;
  rows: number;
  start: { x: number; y: number; dir: Direction };
  goal?: Coord;
  walls?: Coord[];
  puddles?: Coord[];
  stars?: Coord[];
  gems?: Coord[];
  batteries?: Coord[];
  paintTargets?: Coord[];
  initialVars?: Partial<Record<VarName, number>>;
}

export interface SuccessCriteria {
  mustReachGoal?: boolean;
  minStars?: number;
  minGems?: number;
  minBatteries?: number;
  minPainted?: number;
  mustPaintAllTargets?: boolean;
  mustSay?: boolean;
  expectedSayKeyword?: string;
  requiredBlockTypes?: BlockType[];
  requireHelperUsed?: boolean;
  minVar?: { name: VarName; value: number };
  exactVar?: { name: VarName; value: number };
  maxBlocks?: number;
}

export interface RubricCriterion {
  id: string;
  label: string;
  maxMarks: number;
  type:
    | 'reach_goal'
    | 'collect_all_stars'
    | 'collect_all_gems'
    | 'paint_targets'
    | 'min_painted'
    | 'say_message'
    | 'use_block_type'
    | 'use_helper'
    | 'var_exact'
    | 'var_min'
    | 'block_budget';
  requiredBlockType?: BlockType;
  expectedSayKeyword?: string;
  minPaintedCount?: number;
  varTarget?: { name: VarName; value: number };
  maxBlocks?: number;
}

export interface LessonBlockDoc {
  type: BlockType;
  summary: string;
}

export interface SessionDefinition {
  id: number;
  chapter: number;
  chapterTitle: string;
  title: string;
  concept: string;
  estimatedMinutes: number;
  lesson: {
    headline: string;
    explanation: string;
    tip: string;
    newBlocks: LessonBlockDoc[];
    exampleBlocks: BlockNode[];
  };
  exercise: {
    title: string;
    prompt: string;
    hint: string;
    toolbox: BlockType[];
    starterBlocks?: BlockNode[];
    starterHelperBlocks?: BlockNode[];
    usesHelper?: boolean;
    maxBlocks: number;
    stage: StageConfig;
    criteria: SuccessCriteria;
  };
  test: {
    title: string;
    storyContext: string;
    prompt: string;
    hint: string;
    toolbox: BlockType[];
    starterHelperBlocks?: BlockNode[];
    usesHelper?: boolean;
    maxBlocks: number;
    passMarks: number;
    stage: StageConfig;
    rubric: RubricCriterion[];
  };
}

export interface ExecutionStep {
  stepIndex: number;
  activeBlockId: string | null;
  x: number;
  y: number;
  dir: Direction;
  collectedStars: string[];
  collectedGems: string[];
  collectedBatteries: string[];
  paintedTiles: Record<string, PaintColor>;
  vars: Record<VarName, number>;
  speech: string | null;
  spokenMessages: string[];
  statusMessage: string;
  error: string | null;
}

export interface ExecutionResult {
  frames: ExecutionStep[];
  finalState: ExecutionStep;
  totalBlockCount: number;
  usedBlockTypes: BlockType[];
  helperCallCount: number;
  crashed: boolean;
  crashReason: string | null;
}

export interface CriterionResult {
  id: string;
  label: string;
  earned: number;
  maxMarks: number;
  passed: boolean;
  feedback: string;
}

export interface GradeReport {
  totalMarks: number;
  maxMarks: number;
  passed: boolean;
  gradeLabel: string;
  summary: string;
  breakdown: CriterionResult[];
}

export interface ExerciseCheckResult {
  passed: boolean;
  summary: string;
  checks: { label: string; ok: boolean }[];
}

export interface SessionProgress {
  lessonRead: boolean;
  exerciseCompleted: boolean;
  exerciseBlocks?: BlockNode[];
  exerciseHelperBlocks?: BlockNode[];
  testCompleted: boolean;
  testMarks: number | null;
  testMaxMarks: number;
  testGradeLabel: string | null;
  testBlocks?: BlockNode[];
  testHelperBlocks?: BlockNode[];
  lastUpdatedAt: string;
}

export interface CertificateDefinition {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  requirementText: string;
  requiredSessions: number[];
  tier: 'starter' | 'chapter' | 'graduate';
  accentColor: string;
}

export interface LearnerProgressState {
  learnerName: string;
  unlockAllPreview: boolean;
  currentSessionId: number;
  sessions: Record<number, SessionProgress>;
}
