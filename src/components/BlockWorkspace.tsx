import React, { useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  CornerDownRight,
  Plus,
  Trash2,
} from 'lucide-react';
import {
  BLOCK_CATALOG,
  BLOCK_CATEGORY_STYLES,
  createBlockNode,
} from '../data/blocks';
import { BlockNode, BlockType, PaintColor, VarName } from '../types/coding';

export type TargetContainer =
  | { scope: 'main' }
  | { scope: 'helper' }
  | { scope: 'child'; parentId: string; branch: 'children' | 'elseChildren' };

interface BlockWorkspaceProps {
  toolbox: BlockType[];
  blocks: BlockNode[];
  onChangeBlocks: (next: BlockNode[]) => void;
  usesHelper?: boolean;
  helperBlocks: BlockNode[];
  onChangeHelperBlocks: (next: BlockNode[]) => void;
  activeBlockId: string | null;
  maxBlocks: number;
  totalBlocksUsed: number;
  disabled?: boolean;
}

const PAINT_OPTIONS: { value: PaintColor; label: string; dotClass: string }[] = [
  { value: 'sky', label: 'Sky', dotClass: 'bg-sky-400' },
  { value: 'amber', label: 'Gold', dotClass: 'bg-amber-400' },
  { value: 'emerald', label: 'Mint', dotClass: 'bg-emerald-400' },
  { value: 'rose', label: 'Rose', dotClass: 'bg-rose-400' },
];

export function BlockWorkspace({
  toolbox,
  blocks,
  onChangeBlocks,
  usesHelper = false,
  helperBlocks,
  onChangeHelperBlocks,
  activeBlockId,
  maxBlocks,
  totalBlocksUsed,
  disabled = false,
}: BlockWorkspaceProps) {
  const [target, setTarget] = useState<TargetContainer>({ scope: 'main' });

  // Helper to insert a block into a tree by target
  const insertIntoList = (
    list: BlockNode[],
    parentId: string,
    branch: 'children' | 'elseChildren',
    newBlock: BlockNode
  ): BlockNode[] => {
    return list.map((node) => {
      if (node.id === parentId) {
        const currentBranch = node[branch] ?? [];
        return { ...node, [branch]: [...currentBranch, newBlock] };
      }
      return {
        ...node,
        ...(node.children
          ? { children: insertIntoList(node.children, parentId, branch, newBlock) }
          : {}),
        ...(node.elseChildren
          ? { elseChildren: insertIntoList(node.elseChildren, parentId, branch, newBlock) }
          : {}),
      };
    });
  };

  const handleAddBlock = (type: BlockType) => {
    if (disabled) return;
    const newBlock = createBlockNode(type);
    if (target.scope === 'main') {
      onChangeBlocks([...blocks, newBlock]);
    } else if (target.scope === 'helper') {
      onChangeHelperBlocks([...helperBlocks, newBlock]);
    } else {
      onChangeBlocks(insertIntoList(blocks, target.parentId, target.branch, newBlock));
      if (usesHelper) {
        onChangeHelperBlocks(
          insertIntoList(helperBlocks, target.parentId, target.branch, newBlock)
        );
      }
    }
  };

  // Recursive update / move / delete on any block list
  const updateBlockInList = (
    list: BlockNode[],
    id: string,
    updater: (b: BlockNode) => BlockNode
  ): BlockNode[] => {
    return list.map((b) => {
      if (b.id === id) return updater(b);
      return {
        ...b,
        ...(b.children ? { children: updateBlockInList(b.children, id, updater) } : {}),
        ...(b.elseChildren
          ? { elseChildren: updateBlockInList(b.elseChildren, id, updater) }
          : {}),
      };
    });
  };

  const deleteBlockInList = (list: BlockNode[], id: string): BlockNode[] => {
    return list
      .filter((b) => b.id !== id)
      .map((b) => ({
        ...b,
        ...(b.children ? { children: deleteBlockInList(b.children, id) } : {}),
        ...(b.elseChildren
          ? { elseChildren: deleteBlockInList(b.elseChildren, id) }
          : {}),
      }));
  };

  const moveBlockInList = (list: BlockNode[], id: string, dir: -1 | 1): BlockNode[] => {
    const idx = list.findIndex((b) => b.id === id);
    if (idx !== -1) {
      const targetIdx = idx + dir;
      if (targetIdx < 0 || targetIdx >= list.length) return list;
      const copy = [...list];
      const [item] = copy.splice(idx, 1);
      copy.splice(targetIdx, 0, item);
      return copy;
    }
    return list.map((b) => ({
      ...b,
      ...(b.children ? { children: moveBlockInList(b.children, id, dir) } : {}),
      ...(b.elseChildren
        ? { elseChildren: moveBlockInList(b.elseChildren, id, dir) }
        : {}),
    }));
  };

  const handleUpdate = (isHelper: boolean, id: string, updater: (b: BlockNode) => BlockNode) => {
    if (isHelper) {
      onChangeHelperBlocks(updateBlockInList(helperBlocks, id, updater));
    } else {
      onChangeBlocks(updateBlockInList(blocks, id, updater));
    }
  };

  const handleDelete = (isHelper: boolean, id: string) => {
    if (isHelper) {
      onChangeHelperBlocks(deleteBlockInList(helperBlocks, id));
    } else {
      onChangeBlocks(deleteBlockInList(blocks, id));
    }
    if (target.scope === 'child' && target.parentId === id) {
      setTarget({ scope: 'main' });
    }
  };

  const handleMove = (isHelper: boolean, id: string, dir: -1 | 1) => {
    if (isHelper) {
      onChangeHelperBlocks(moveBlockInList(helperBlocks, id, dir));
    } else {
      onChangeBlocks(moveBlockInList(blocks, id, dir));
    }
  };

  const handleDropOnContainer = (
    e: React.DragEvent,
    container: TargetContainer
  ) => {
    e.preventDefault();
    e.stopPropagation();
    if (disabled) return;
    const blockType = e.dataTransfer.getData('application/codesprout-block') as BlockType;
    if (!blockType || !BLOCK_CATALOG[blockType]) return;
    const newBlock = createBlockNode(blockType);
    if (container.scope === 'main') {
      onChangeBlocks([...blocks, newBlock]);
    } else if (container.scope === 'helper') {
      onChangeHelperBlocks([...helperBlocks, newBlock]);
    } else {
      onChangeBlocks(insertIntoList(blocks, container.parentId, container.branch, newBlock));
      if (usesHelper) {
        onChangeHelperBlocks(
          insertIntoList(helperBlocks, container.parentId, container.branch, newBlock)
        );
      }
    }
  };

  const renderBlockList = (list: BlockNode[], isHelper: boolean, depth = 0) => {
    return (
      <div className="flex flex-col gap-2">
        {list.map((block, index) => {
          const def = BLOCK_CATALOG[block.type];
          const style = BLOCK_CATEGORY_STYLES[def.category];
          const isActive = activeBlockId === block.id;
          const isChildTarget =
            target.scope === 'child' &&
            target.parentId === block.id &&
            target.branch === 'children';
          const isElseTarget =
            target.scope === 'child' &&
            target.parentId === block.id &&
            target.branch === 'elseChildren';

          return (
            <div
              key={block.id}
              className={`coding-block rounded-lg border-2 ${style.border} ${
                isActive ? 'ring-4 ring-amber-400 shadow-md scale-[1.01]' : 'shadow-xs'
              } overflow-hidden bg-white`}
            >
              {/* Block Header Bar */}
              <div
                className={`flex flex-wrap items-center justify-between gap-2 px-3 py-2 ${style.bg} ${style.text}`}
              >
                <div className="flex flex-wrap items-center gap-2 text-sm font-semibold">
                  <span>{def.label}</span>

                  {/* Inline Controls */}
                  {block.type === 'repeat' && (
                    <div className="flex items-center gap-1 rounded bg-white/90 px-1.5 py-0.5 text-slate-900">
                      <button
                        type="button"
                        disabled={disabled}
                        onClick={() =>
                          handleUpdate(isHelper, block.id, (b) => ({
                            ...b,
                            count: Math.max(1, (b.count ?? 2) - 1),
                          }))
                        }
                        className="px-1.5 text-xs font-bold hover:bg-slate-200 rounded"
                        aria-label="Decrease repeat count"
                      >
                        -
                      </button>
                      <span className="min-w-[20px] text-center font-mono text-xs font-bold tabular-nums">
                        {block.count ?? 3}
                      </span>
                      <button
                        type="button"
                        disabled={disabled}
                        onClick={() =>
                          handleUpdate(isHelper, block.id, (b) => ({
                            ...b,
                            count: Math.min(15, (b.count ?? 2) + 1),
                          }))
                        }
                        className="px-1.5 text-xs font-bold hover:bg-slate-200 rounded"
                        aria-label="Increase repeat count"
                      >
                        +
                      </button>
                      <span className="text-xs font-medium text-slate-600 pr-1">times</span>
                    </div>
                  )}

                  {block.type === 'say' && (
                    <input
                      type="text"
                      disabled={disabled}
                      value={block.text ?? ''}
                      onChange={(e) =>
                        handleUpdate(isHelper, block.id, (b) => ({
                          ...b,
                          text: e.target.value,
                        }))
                      }
                      placeholder="Hello!"
                      aria-label="Message for Pip to say"
                      className="w-36 rounded bg-white px-2 py-0.5 text-xs font-medium text-slate-900 placeholder:text-slate-400 focus:outline-none"
                    />
                  )}

                  {block.type === 'paint_tile' && (
                    <div className="flex items-center gap-1 rounded bg-white/90 px-1.5 py-1">
                      {PAINT_OPTIONS.map((opt) => (
                        <button
                          key={opt.value}
                          type="button"
                          disabled={disabled}
                          onClick={() =>
                            handleUpdate(isHelper, block.id, (b) => ({
                              ...b,
                              color: opt.value,
                            }))
                          }
                          title={opt.label}
                          aria-label={`Paint ${opt.label}`}
                          className={`h-4 w-4 rounded-full ${opt.dotClass} border ${
                            (block.color ?? 'sky') === opt.value
                              ? 'border-slate-900 ring-2 ring-slate-900/30'
                              : 'border-white'
                          }`}
                        />
                      ))}
                    </div>
                  )}

                  {(block.type === 'set_var' ||
                    block.type === 'change_var' ||
                    block.type === 'repeat_var') && (
                    <select
                      disabled={disabled}
                      value={block.varName ?? 'score'}
                      onChange={(e) =>
                        handleUpdate(isHelper, block.id, (b) => ({
                          ...b,
                          varName: e.target.value as VarName,
                        }))
                      }
                      aria-label="Choose variable"
                      className="rounded bg-white px-1.5 py-0.5 text-xs font-mono font-semibold text-slate-900"
                    >
                      <option value="score">score</option>
                      <option value="steps">steps</option>
                      <option value="energy">energy</option>
                    </select>
                  )}

                  {block.type === 'set_var' && (
                    <div className="flex items-center gap-1 text-xs">
                      <span>to</span>
                      <input
                        type="number"
                        disabled={disabled}
                        value={block.varValue ?? 0}
                        onChange={(e) =>
                          handleUpdate(isHelper, block.id, (b) => ({
                            ...b,
                            varValue: Number(e.target.value) || 0,
                          }))
                        }
                        aria-label="Variable starting value"
                        className="w-14 rounded bg-white px-1.5 py-0.5 text-xs font-mono font-bold text-slate-900"
                      />
                    </div>
                  )}

                  {block.type === 'change_var' && (
                    <div className="flex items-center gap-1.5 text-xs">
                      <select
                        disabled={disabled}
                        value={block.changeMode ?? 'add'}
                        onChange={(e) =>
                          handleUpdate(isHelper, block.id, (b) => ({
                            ...b,
                            changeMode: e.target.value as 'add' | 'double',
                          }))
                        }
                        aria-label="Change variable mode"
                        className="rounded bg-white px-1.5 py-0.5 text-xs font-medium text-slate-900"
                      >
                        <option value="add">add / sub</option>
                        <option value="double">double (×2)</option>
                      </select>
                      {(block.changeMode ?? 'add') === 'add' && (
                        <input
                          type="number"
                          disabled={disabled}
                          value={block.varValue ?? 1}
                          onChange={(e) =>
                            handleUpdate(isHelper, block.id, (b) => ({
                              ...b,
                              varValue: Number(e.target.value) || 0,
                            }))
                          }
                          aria-label="Amount to change variable"
                          className="w-14 rounded bg-white px-1.5 py-0.5 text-xs font-mono font-bold text-slate-900"
                        />
                      )}
                    </div>
                  )}
                </div>

                {/* Block Controls: Up / Down / Delete */}
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    disabled={disabled || index === 0}
                    onClick={() => handleMove(isHelper, block.id, -1)}
                    aria-label="Move block up"
                    className="rounded p-1 hover:bg-black/15 disabled:opacity-35"
                  >
                    <ArrowUp className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    disabled={disabled || index === list.length - 1}
                    onClick={() => handleMove(isHelper, block.id, 1)}
                    aria-label="Move block down"
                    className="rounded p-1 hover:bg-black/15 disabled:opacity-35"
                  >
                    <ArrowDown className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    disabled={disabled}
                    onClick={() => handleDelete(isHelper, block.id)}
                    aria-label="Remove block"
                    className="rounded p-1 hover:bg-black/15 disabled:opacity-35"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              {/* Container Children Slot */}
              {def.isContainer && (
                <div
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={(e) =>
                    handleDropOnContainer(e, {
                      scope: 'child',
                      parentId: block.id,
                      branch: 'children',
                    })
                  }
                  className={`p-2.5 pl-4 bg-slate-50/90 border-t border-slate-200 ${
                    isChildTarget ? 'ring-2 ring-inset ring-sky-500 bg-sky-50/50' : ''
                  }`}
                >
                  <div className="mb-2 flex items-center justify-between gap-2">
                    <span className="flex items-center gap-1 text-[11px] font-semibold text-slate-600">
                      <CornerDownRight className="h-3 w-3" />
                      {block.type === 'if_else_path' ? 'Do if path is clear:' : 'Inside this block:'}
                    </span>
                    <button
                      type="button"
                      disabled={disabled}
                      onClick={() =>
                        setTarget(
                          isChildTarget
                            ? { scope: isHelper ? 'helper' : 'main' }
                            : { scope: 'child', parentId: block.id, branch: 'children' }
                        )
                      }
                      className={`rounded px-2 py-0.5 text-[11px] font-semibold transition-colors ${
                        isChildTarget
                          ? 'bg-sky-600 text-white'
                          : 'bg-white border border-slate-300 text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      {isChildTarget ? 'Adding Here ✓' : '+ Add Inside'}
                    </button>
                  </div>
                  {(block.children ?? []).length > 0 ? (
                    renderBlockList(block.children ?? [], isHelper, depth + 1)
                  ) : (
                    <div className="rounded border border-dashed border-slate-300 bg-white/70 px-3 py-2 text-xs text-slate-400">
                      Click “+ Add Inside” or drag blocks here
                    </div>
                  )}
                </div>
              )}

              {/* Else Branch Slot */}
              {def.hasElse && (
                <div
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={(e) =>
                    handleDropOnContainer(e, {
                      scope: 'child',
                      parentId: block.id,
                      branch: 'elseChildren',
                    })
                  }
                  className={`p-2.5 pl-4 bg-teal-50/40 border-t border-slate-200 ${
                    isElseTarget ? 'ring-2 ring-inset ring-teal-600 bg-teal-50' : ''
                  }`}
                >
                  <div className="mb-2 flex items-center justify-between gap-2">
                    <span className="flex items-center gap-1 text-[11px] font-semibold text-teal-800">
                      <CornerDownRight className="h-3 w-3" />
                      Else (if blocked):
                    </span>
                    <button
                      type="button"
                      disabled={disabled}
                      onClick={() =>
                        setTarget(
                          isElseTarget
                            ? { scope: isHelper ? 'helper' : 'main' }
                            : { scope: 'child', parentId: block.id, branch: 'elseChildren' }
                        )
                      }
                      className={`rounded px-2 py-0.5 text-[11px] font-semibold transition-colors ${
                        isElseTarget
                          ? 'bg-teal-700 text-white'
                          : 'bg-white border border-teal-300 text-teal-800 hover:bg-teal-50'
                      }`}
                    >
                      {isElseTarget ? 'Adding Else ✓' : '+ Add to Else'}
                    </button>
                  </div>
                  {(block.elseChildren ?? []).length > 0 ? (
                    renderBlockList(block.elseChildren ?? [], isHelper, depth + 1)
                  ) : (
                    <div className="rounded border border-dashed border-teal-300 bg-white/70 px-3 py-2 text-xs text-slate-400">
                      Click “+ Add to Else” or drag blocks here
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    );
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
      {/* Toolbox Palette */}
      <div className="lg:col-span-5 rounded-xl border border-slate-200 bg-white p-4 shadow-xs">
        <div className="mb-3 flex items-center justify-between gap-2">
          <h3 className="text-sm font-bold text-slate-900">Coding Blocks</h3>
          <span className="text-xs text-slate-500">Click or drag</span>
        </div>

        <div className="flex flex-col gap-2">
          {toolbox.map((type) => {
            const def = BLOCK_CATALOG[type];
            const style = BLOCK_CATEGORY_STYLES[def.category];
            return (
              <button
                key={type}
                type="button"
                disabled={disabled}
                draggable={!disabled}
                onDragStart={(e) => {
                  e.dataTransfer.setData('application/codesprout-block', type);
                }}
                onClick={() => handleAddBlock(type)}
                className={`group flex items-center justify-between gap-2 rounded-lg border px-3 py-2.5 text-left transition-transform hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-50 ${style.bg} ${style.border} ${style.text}`}
              >
                <div className="min-w-0">
                  <div className="text-sm font-semibold leading-tight">{def.label}</div>
                  <div className="text-[11px] opacity-90 truncate">{def.shortDesc}</div>
                </div>
                <Plus className="h-4 w-4 shrink-0 opacity-85 group-hover:opacity-100" />
              </button>
            );
          })}
        </div>

        <div className="mt-4 border-t border-slate-100 pt-3 text-xs text-slate-500">
          {target.scope === 'main' && 'Clicking a block adds it to your Main Program.'}
          {target.scope === 'helper' && 'Clicking a block adds it inside My Helper Recipe.'}
          {target.scope === 'child' && (
            <div className="flex items-center justify-between gap-2 text-sky-700 font-medium">
              <span>Adding inside container block</span>
              <button
                type="button"
                onClick={() => setTarget({ scope: 'main' })}
                className="underline hover:text-sky-900"
              >
                Switch to Main
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Program Stack Workspace */}
      <div className="lg:col-span-7 flex flex-col gap-4">
        <div
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => handleDropOnContainer(e, { scope: 'main' })}
          className={`rounded-xl border bg-white p-4 shadow-xs transition-colors ${
            target.scope === 'main' ? 'border-slate-300' : 'border-slate-200'
          }`}
        >
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="text-sm font-bold text-slate-900">When Run Clicked</span>
              {target.scope !== 'main' && (
                <button
                  type="button"
                  onClick={() => setTarget({ scope: 'main' })}
                  className="text-xs font-semibold text-sky-700 hover:underline"
                >
                  Select Main Stack
                </button>
              )}
            </div>
            <div className="flex items-center gap-3 text-xs font-mono tabular-nums text-slate-600">
              <span
                className={
                  totalBlocksUsed > maxBlocks ? 'text-amber-700 font-semibold' : 'text-slate-600'
                }
              >
                {totalBlocksUsed} / {maxBlocks} target blocks
              </span>
              {blocks.length > 0 && (
                <button
                  type="button"
                  disabled={disabled}
                  onClick={() => onChangeBlocks([])}
                  className="font-sans font-medium text-slate-500 hover:text-rose-600 disabled:opacity-40"
                >
                  Clear All
                </button>
              )}
            </div>
          </div>

          {blocks.length === 0 ? (
            <div className="rounded-lg border-2 border-dashed border-slate-200 bg-slate-50 px-4 py-8 text-center text-sm text-slate-500">
              Click or drag coding blocks from the left to build your program here.
            </div>
          ) : (
            renderBlockList(blocks, false)
          )}
        </div>

        {/* Helper Recipe Stack (Sessions 25-30) */}
        {usesHelper && (
          <div
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => handleDropOnContainer(e, { scope: 'helper' })}
            className={`rounded-xl border p-4 shadow-xs transition-colors ${
              target.scope === 'helper'
                ? 'border-rose-400 bg-rose-50/30'
                : 'border-rose-200 bg-white'
            }`}
          >
            <div className="mb-3 flex items-center justify-between gap-2">
              <div>
                <h4 className="text-sm font-bold text-rose-900">My Helper Recipe</h4>
                <p className="text-xs text-slate-500">
                  Blocks here run whenever you call Run My Helper.
                </p>
              </div>
              <button
                type="button"
                disabled={disabled}
                onClick={() =>
                  setTarget(
                    target.scope === 'helper' ? { scope: 'main' } : { scope: 'helper' }
                  )
                }
                className={`rounded-md px-2.5 py-1 text-xs font-semibold transition-colors ${
                  target.scope === 'helper'
                    ? 'bg-rose-600 text-white'
                    : 'bg-rose-50 text-rose-800 border border-rose-200 hover:bg-rose-100'
                }`}
              >
                {target.scope === 'helper' ? 'Adding to Helper ✓' : '+ Edit Helper'}
              </button>
            </div>

            {helperBlocks.length === 0 ? (
              <div className="rounded-lg border-2 border-dashed border-rose-200 bg-rose-50/40 px-4 py-5 text-center text-xs text-slate-500">
                Click “+ Edit Helper” or drag blocks here to define your reusable recipe.
              </div>
            ) : (
              renderBlockList(helperBlocks, true)
            )}
          </div>
        )}
      </div>
    </div>
  );
}
