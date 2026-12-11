import { coordKey } from '../engine/interpreter';
import { Direction, ExecutionStep, PaintColor, StageConfig } from '../types/coding';

interface StageGridProps {
  stage: StageConfig;
  frame: ExecutionStep;
  isRunning: boolean;
}

const PAINT_FILLS: Record<PaintColor, string> = {
  sky: 'bg-sky-200 border-sky-400',
  amber: 'bg-amber-200 border-amber-400',
  emerald: 'bg-emerald-200 border-emerald-400',
  rose: 'bg-rose-200 border-rose-400',
};

const DIR_ROTATION: Record<Direction, number> = {
  0: -90,
  1: 0,
  2: 90,
  3: 180,
};

const DIR_LABELS: Record<Direction, string> = {
  0: 'North (Up)',
  1: 'East (Right)',
  2: 'South (Down)',
  3: 'West (Left)',
};

export function StageGrid({ stage, frame, isRunning }: StageGridProps) {
  const wallSet = new Set((stage.walls ?? []).map((c) => coordKey(c.x, c.y)));
  const puddleSet = new Set((stage.puddles ?? []).map((c) => coordKey(c.x, c.y)));
  const starSet = new Set((stage.stars ?? []).map((c) => coordKey(c.x, c.y)));
  const gemSet = new Set((stage.gems ?? []).map((c) => coordKey(c.x, c.y)));
  const batterySet = new Set((stage.batteries ?? []).map((c) => coordKey(c.x, c.y)));
  const paintTargetSet = new Set((stage.paintTargets ?? []).map((c) => coordKey(c.x, c.y)));

  const collectedStars = new Set(frame.collectedStars);
  const collectedGems = new Set(frame.collectedGems);
  const collectedBatteries = new Set(frame.collectedBatteries);

  const showVars =
    Boolean(stage.initialVars) ||
    frame.vars.score !== 0 ||
    frame.vars.steps !== 0 ||
    frame.vars.energy !== 0;

  return (
    <div className="flex flex-col gap-3">
      {/* Stage Viewport */}
      <div className="relative rounded-xl border border-slate-200 bg-white p-4 shadow-xs">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
          <span className="font-medium text-slate-700">
            Explorer Stage ({stage.cols} × {stage.rows})
          </span>
          <div className="flex items-center gap-2 font-mono tabular-nums">
            <span>
              Pip: ({frame.x + 1}, {frame.y + 1})
            </span>
            <span aria-hidden="true">·</span>
            <span>Facing {DIR_LABELS[frame.dir]}</span>
          </div>
        </div>

        {/* Grid Container */}
        <div className="flex justify-center">
          <div
            className="grid gap-1.5 rounded-lg border border-slate-200 bg-slate-100 p-2"
            style={{
              gridTemplateColumns: `repeat(${stage.cols}, minmax(44px, 64px))`,
            }}
          >
            {Array.from({ length: stage.rows }, (_, y) =>
              Array.from({ length: stage.cols }, (_, x) => {
                const key = coordKey(x, y);
                const isWall = wallSet.has(key);
                const isPuddle = puddleSet.has(key);
                const isGoal = stage.goal?.x === x && stage.goal?.y === y;
                const hasStar = starSet.has(key) && !collectedStars.has(key);
                const hasGem = gemSet.has(key) && !collectedGems.has(key);
                const hasBattery = batterySet.has(key) && !collectedBatteries.has(key);
                const isPaintTarget = paintTargetSet.has(key);
                const paintedColor = frame.paintedTiles[key];
                const isPipHere = frame.x === x && frame.y === y;

                let tileClass = 'bg-white border-slate-200';
                if (isWall) {
                  tileClass = 'bg-slate-700 border-slate-800';
                } else if (isPuddle) {
                  tileClass = 'bg-sky-400/90 border-sky-500';
                } else if (paintedColor) {
                  tileClass = PAINT_FILLS[paintedColor];
                } else if (isPaintTarget) {
                  tileClass = 'bg-amber-50/70 border-dashed border-2 border-amber-400';
                }

                return (
                  <div
                    key={key}
                    className={`relative aspect-square rounded-md border flex items-center justify-center transition-colors duration-150 ${tileClass}`}
                    aria-label={`Tile ${x + 1}, ${y + 1}`}
                  >
                    {/* Coordinate micro-label on empty corner tiles */}
                    {!isWall && !isPuddle && !isGoal && !isPipHere && (
                      <span className="pointer-events-none absolute top-0.5 left-1 text-[9px] font-mono text-slate-300 select-none">
                        {x + 1},{y + 1}
                      </span>
                    )}

                    {/* Wall Boulder SVG */}
                    {isWall && (
                      <svg viewBox="0 0 40 40" className="h-7 w-7 text-slate-300" aria-hidden="true">
                        <path
                          d="M7 31 L11 14 L20 9 L30 15 L34 31 Z"
                          fill="#475569"
                          stroke="#94A3B8"
                          strokeWidth="2"
                          strokeLinejoin="round"
                        />
                        <path d="M14 21 L20 15 L25 22" fill="none" stroke="#CBD5E1" strokeWidth="1.5" />
                      </svg>
                    )}

                    {/* Puddle Ripples SVG */}
                    {isPuddle && (
                      <svg viewBox="0 0 40 40" className="h-8 w-8" aria-hidden="true">
                        <ellipse cx="20" cy="21" rx="14" ry="9" fill="#0284C7" opacity="0.55" />
                        <path
                          d="M11 20 Q16 17 20 20 T29 20"
                          fill="none"
                          stroke="#E0F2FE"
                          strokeWidth="2"
                          strokeLinecap="round"
                        />
                        <path
                          d="M14 25 Q18 23 22 25 T27 25"
                          fill="none"
                          stroke="#BAE6FD"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                        />
                      </svg>
                    )}

                    {/* Checkered Goal Flag */}
                    {isGoal && !isPipHere && (
                      <svg viewBox="0 0 40 40" className="h-8 w-8" aria-hidden="true">
                        <rect x="9" y="7" width="3" height="27" rx="1.5" fill="#334155" />
                        <path
                          d="M12 8 H31 L27 14 L31 20 H12 Z"
                          fill="#10B981"
                          stroke="#047857"
                          strokeWidth="1.5"
                          strokeLinejoin="round"
                        />
                        <rect x="14" y="10" width="4" height="4" fill="#FFFFFF" opacity="0.9" />
                        <rect x="22" y="10" width="4" height="4" fill="#FFFFFF" opacity="0.9" />
                        <rect x="18" y="14" width="4" height="4" fill="#FFFFFF" opacity="0.9" />
                      </svg>
                    )}

                    {/* Star Collectible */}
                    {hasStar && !isPipHere && (
                      <svg viewBox="0 0 40 40" className="h-7 w-7 drop-shadow-xs" aria-hidden="true">
                        <polygon
                          points="20,6 24,15 34,16 26,22 29,32 20,27 11,32 14,22 6,16 16,15"
                          fill="#FBBF24"
                          stroke="#D97706"
                          strokeWidth="1.8"
                          strokeLinejoin="round"
                        />
                      </svg>
                    )}

                    {/* Gem Collectible */}
                    {hasGem && !isPipHere && (
                      <svg viewBox="0 0 40 40" className="h-7 w-7 drop-shadow-xs" aria-hidden="true">
                        <polygon
                          points="13,10 27,10 33,18 20,32 7,18"
                          fill="#2DD4BF"
                          stroke="#0F766E"
                          strokeWidth="1.8"
                          strokeLinejoin="round"
                        />
                        <polyline
                          points="7,18 33,18"
                          fill="none"
                          stroke="#CCFBF1"
                          strokeWidth="1.5"
                        />
                        <polyline
                          points="13,10 20,18 27,10"
                          fill="none"
                          stroke="#CCFBF1"
                          strokeWidth="1.5"
                        />
                      </svg>
                    )}

                    {/* Battery Collectible */}
                    {hasBattery && !isPipHere && (
                      <svg viewBox="0 0 40 40" className="h-7 w-7" aria-hidden="true">
                        <rect
                          x="11"
                          y="11"
                          width="18"
                          height="22"
                          rx="3"
                          fill="#4ADE80"
                          stroke="#15803D"
                          strokeWidth="1.8"
                        />
                        <rect x="16" y="7" width="8" height="4" rx="1" fill="#15803D" />
                        <path
                          d="M21 15 L16 22 H21 L19 28 L25 21 H20 Z"
                          fill="#FEF08A"
                        />
                      </svg>
                    )}

                    {/* Pip the Explorer Bot */}
                    {isPipHere && (
                      <div className="relative flex items-center justify-center w-full h-full">
                        {/* Speech Bubble */}
                        {frame.speech && (
                          <div className="absolute -top-9 left-1/2 -translate-x-1/2 z-20 whitespace-nowrap rounded-lg border border-slate-800 bg-slate-900 px-2.5 py-1 text-xs font-semibold text-white shadow-md">
                            {frame.speech}
                            <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 h-2 w-2 rotate-45 bg-slate-900" />
                          </div>
                        )}
                        <div
                          className={`transition-transform duration-150 ${
                            isRunning ? 'scale-105' : ''
                          }`}
                          style={{
                            transform: `rotate(${DIR_ROTATION[frame.dir]}deg)`,
                          }}
                        >
                          <svg viewBox="0 0 48 48" className="h-10 w-10 drop-shadow-sm" aria-label="Pip the Explorer Bot">
                            {/* Bot body (facing right = 0 deg) */}
                            <circle cx="23" cy="24" r="16" fill="#0D9488" stroke="#115E59" strokeWidth="2" />
                            {/* Direction Visor */}
                            <rect x="22" y="13" width="14" height="22" rx="7" fill="#0F172A" />
                            {/* Friendly glowing eyes */}
                            <circle cx="30" cy="19" r="2.6" fill="#FDE047" />
                            <circle cx="30" cy="29" r="2.6" fill="#FDE047" />
                            {/* Direction arrow nose */}
                            <polygon points="41,24 35,19 35,29" fill="#F59E0B" stroke="#B45309" strokeWidth="1" />
                            {/* Top antenna */}
                            <circle cx="14" cy="24" r="3" fill="#F59E0B" />
                          </svg>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Live Variable Readout */}
        {showVars && (
          <div className="mt-3 flex flex-wrap items-center justify-center gap-4 border-t border-slate-100 pt-2.5 text-xs">
            <span className="font-medium text-slate-500">Variables:</span>
            <span className="font-mono tabular-nums text-slate-800">
              score = <strong className="text-indigo-700">{frame.vars.score}</strong>
            </span>
            <span className="font-mono tabular-nums text-slate-800">
              steps = <strong className="text-indigo-700">{frame.vars.steps}</strong>
            </span>
            <span className="font-mono tabular-nums text-slate-800">
              energy = <strong className="text-indigo-700">{frame.vars.energy}</strong>
            </span>
          </div>
        )}

        {/* Live Step Message */}
        <div
          className={`mt-3 rounded-lg px-3 py-2 text-xs font-medium flex items-center justify-between gap-2 ${
            frame.error
              ? 'bg-rose-50 text-rose-800 border border-rose-200'
              : 'bg-slate-50 text-slate-700 border border-slate-200'
          }`}
        >
          <span>{frame.statusMessage}</span>
          <span className="font-mono tabular-nums text-slate-500 shrink-0">
            Step {frame.stepIndex}
          </span>
        </div>
      </div>

      {/* Stage Legend */}
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 px-1 text-xs text-slate-500">
        <span>Flag = Goal</span>
        {(stage.stars?.length ?? 0) > 0 && (
          <>
            <span aria-hidden="true">·</span>
            <span>
              Stars: {frame.collectedStars.length}/{stage.stars?.length}
            </span>
          </>
        )}
        {(stage.gems?.length ?? 0) > 0 && (
          <>
            <span aria-hidden="true">·</span>
            <span>
              Gems: {frame.collectedGems.length}/{stage.gems?.length}
            </span>
          </>
        )}
        {(stage.puddles?.length ?? 0) > 0 && (
          <>
            <span aria-hidden="true">·</span>
            <span>Blue Puddle = Jump Over</span>
          </>
        )}
        {(stage.paintTargets?.length ?? 0) > 0 && (
          <>
            <span aria-hidden="true">·</span>
            <span>Dashed Tile = Paint Target</span>
          </>
        )}
      </div>
    </div>
  );
}
