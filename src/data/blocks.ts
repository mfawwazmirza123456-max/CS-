import { BlockCategory, BlockNode, BlockType, PaintColor, VarName } from '../types/coding';

export interface BlockCatalogEntry {
  type: BlockType;
  label: string;
  shortDesc: string;
  category: BlockCategory;
  isContainer?: boolean;
  hasElse?: boolean;
  defaultParams: Partial<BlockNode>;
}

export const BLOCK_CATEGORY_STYLES: Record<
  BlockCategory,
  {
    name: string;
    bg: string;
    border: string;
    text: string;
    chipBg: string;
    ring: string;
  }
> = {
  motion: {
    name: 'Actions',
    bg: 'bg-sky-600',
    border: 'border-sky-700',
    text: 'text-white',
    chipBg: 'bg-sky-50 text-sky-900 border-sky-200',
    ring: 'ring-sky-300',
  },
  loops: {
    name: 'Loops',
    bg: 'bg-amber-500',
    border: 'border-amber-600',
    text: 'text-slate-950',
    chipBg: 'bg-amber-50 text-amber-950 border-amber-200',
    ring: 'ring-amber-300',
  },
  logic: {
    name: 'Logic',
    bg: 'bg-teal-600',
    border: 'border-teal-700',
    text: 'text-white',
    chipBg: 'bg-teal-50 text-teal-900 border-teal-200',
    ring: 'ring-teal-300',
  },
  variables: {
    name: 'Variables',
    bg: 'bg-indigo-600',
    border: 'border-indigo-700',
    text: 'text-white',
    chipBg: 'bg-indigo-50 text-indigo-900 border-indigo-200',
    ring: 'ring-indigo-300',
  },
  functions: {
    name: 'Helpers',
    bg: 'bg-rose-600',
    border: 'border-rose-700',
    text: 'text-white',
    chipBg: 'bg-rose-50 text-rose-900 border-rose-200',
    ring: 'ring-rose-300',
  },
};

export const BLOCK_CATALOG: Record<BlockType, BlockCatalogEntry> = {
  move_forward: {
    type: 'move_forward',
    label: 'Move Forward',
    shortDesc: 'Walk 1 tile ahead',
    category: 'motion',
    defaultParams: {},
  },
  turn_left: {
    type: 'turn_left',
    label: 'Turn Left',
    shortDesc: 'Rotate 90° left',
    category: 'motion',
    defaultParams: {},
  },
  turn_right: {
    type: 'turn_right',
    label: 'Turn Right',
    shortDesc: 'Rotate 90° right',
    category: 'motion',
    defaultParams: {},
  },
  jump: {
    type: 'jump',
    label: 'Jump Over',
    shortDesc: 'Hop 2 tiles over a puddle',
    category: 'motion',
    defaultParams: {},
  },
  paint_tile: {
    type: 'paint_tile',
    label: 'Paint Tile',
    shortDesc: 'Color the tile under Pip',
    category: 'motion',
    defaultParams: { color: 'sky' as PaintColor },
  },
  say: {
    type: 'say',
    label: 'Say',
    shortDesc: 'Speak a message (use {score} to show a variable)',
    category: 'motion',
    defaultParams: { text: 'Hello!' },
  },
  repeat: {
    type: 'repeat',
    label: 'Repeat',
    shortDesc: 'Run inside blocks N times',
    category: 'loops',
    isContainer: true,
    defaultParams: { count: 3, children: [] },
  },
  if_obstacle_ahead: {
    type: 'if_obstacle_ahead',
    label: 'If Wall Ahead',
    shortDesc: 'Do inside if blocked ahead',
    category: 'logic',
    isContainer: true,
    defaultParams: { children: [] },
  },
  if_path_clear: {
    type: 'if_path_clear',
    label: 'If Path Clear',
    shortDesc: 'Do inside if tile ahead is open',
    category: 'logic',
    isContainer: true,
    defaultParams: { children: [] },
  },
  if_on_gem: {
    type: 'if_on_gem',
    label: 'If On Gem',
    shortDesc: 'Do inside if standing on a gem',
    category: 'logic',
    isContainer: true,
    defaultParams: { children: [] },
  },
  if_else_path: {
    type: 'if_else_path',
    label: 'If Path Clear / Else',
    shortDesc: 'Pick a branch based on the tile ahead',
    category: 'logic',
    isContainer: true,
    hasElse: true,
    defaultParams: { children: [], elseChildren: [] },
  },
  set_var: {
    type: 'set_var',
    label: 'Set Variable',
    shortDesc: 'Give a counter a starting number',
    category: 'variables',
    defaultParams: { varName: 'score' as VarName, varValue: 0 },
  },
  change_var: {
    type: 'change_var',
    label: 'Change Variable',
    shortDesc: 'Add, subtract, or double a variable',
    category: 'variables',
    defaultParams: { varName: 'score' as VarName, varValue: 1, changeMode: 'add' },
  },
  repeat_var: {
    type: 'repeat_var',
    label: 'Repeat Variable Times',
    shortDesc: 'Loop using the value inside a variable',
    category: 'variables',
    isContainer: true,
    defaultParams: { varName: 'steps' as VarName, children: [] },
  },
  call_helper: {
    type: 'call_helper',
    label: 'Run My Helper',
    shortDesc: 'Execute your reusable helper recipe',
    category: 'functions',
    defaultParams: {},
  },
};

export function createBlockNode(type: BlockType, overrides?: Partial<BlockNode>): BlockNode {
  const entry = BLOCK_CATALOG[type];
  const uid = `blk_${Math.random().toString(36).slice(2, 9)}`;
  return {
    id: uid,
    type,
    ...(entry.defaultParams.count !== undefined ? { count: entry.defaultParams.count } : {}),
    ...(entry.defaultParams.text !== undefined ? { text: entry.defaultParams.text } : {}),
    ...(entry.defaultParams.color !== undefined ? { color: entry.defaultParams.color } : {}),
    ...(entry.defaultParams.varName !== undefined ? { varName: entry.defaultParams.varName } : {}),
    ...(entry.defaultParams.varValue !== undefined ? { varValue: entry.defaultParams.varValue } : {}),
    ...(entry.defaultParams.changeMode !== undefined
      ? { changeMode: entry.defaultParams.changeMode }
      : {}),
    ...(entry.isContainer ? { children: [] } : {}),
    ...(entry.hasElse ? { elseChildren: [] } : {}),
    ...overrides,
  };
}
