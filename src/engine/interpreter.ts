import {
  BlockNode,
  BlockType,
  Coord,
  CriterionResult,
  Direction,
  ExecutionResult,
  ExecutionStep,
  ExerciseCheckResult,
  GradeReport,
  PaintColor,
  RubricCriterion,
  StageConfig,
  SuccessCriteria,
  VarName,
} from '../types/coding';

const DIR_DELTAS: Record<Direction, { dx: number; dy: number }> = {
  0: { dx: 0, dy: -1 },
  1: { dx: 1, dy: 0 },
  2: { dx: 0, dy: 1 },
  3: { dx: -1, dy: 0 },
};

export function coordKey(x: number, y: number): string {
  return `${x},${y}`;
}

export function countBlocks(blocks: BlockNode[], helperBlocks: BlockNode[] = []): number {
  const walk = (list: BlockNode[]): number =>
    list.reduce((acc, b) => {
      const childCount = b.children ? walk(b.children) : 0;
      const elseCount = b.elseChildren ? walk(b.elseChildren) : 0;
      return acc + 1 + childCount + elseCount;
    }, 0);
  return walk(blocks) + walk(helperBlocks);
}

export function collectUsedBlockTypes(
  blocks: BlockNode[],
  helperBlocks: BlockNode[] = []
): BlockType[] {
  const set = new Set<BlockType>();
  const walk = (list: BlockNode[]) => {
    for (const b of list) {
      set.add(b.type);
      if (b.children) walk(b.children);
      if (b.elseChildren) walk(b.elseChildren);
    }
  };
  walk(blocks);
  walk(helperBlocks);
  return Array.from(set);
}

function interpolateText(raw: string, vars: Record<VarName, number>): string {
  return raw
    .replace(/\{score\}/gi, String(vars.score))
    .replace(/\{steps\}/gi, String(vars.steps))
    .replace(/\{energy\}/gi, String(vars.energy));
}

export function executeProgram(
  blocks: BlockNode[],
  stage: StageConfig,
  helperBlocks: BlockNode[] = []
): ExecutionResult {
  const wallSet = new Set((stage.walls ?? []).map((c) => coordKey(c.x, c.y)));
  const puddleSet = new Set((stage.puddles ?? []).map((c) => coordKey(c.x, c.y)));
  const starSet = new Set((stage.stars ?? []).map((c) => coordKey(c.x, c.y)));
  const gemSet = new Set((stage.gems ?? []).map((c) => coordKey(c.x, c.y)));
  const batterySet = new Set((stage.batteries ?? []).map((c) => coordKey(c.x, c.y)));

  let x = stage.start.x;
  let y = stage.start.y;
  let dir: Direction = stage.start.dir;
  const collectedStars = new Set<string>();
  const collectedGems = new Set<string>();
  const collectedBatteries = new Set<string>();
  const paintedTiles: Record<string, PaintColor> = {};
  const vars: Record<VarName, number> = {
    score: stage.initialVars?.score ?? 0,
    steps: stage.initialVars?.steps ?? 0,
    energy: stage.initialVars?.energy ?? 0,
  };
  const spokenMessages: string[] = [];

  const collectAtCurrent = () => {
    const key = coordKey(x, y);
    if (starSet.has(key)) collectedStars.add(key);
    if (gemSet.has(key)) collectedGems.add(key);
    if (batterySet.has(key)) collectedBatteries.add(key);
  };

  collectAtCurrent();

  const makeFrame = (
    stepIndex: number,
    activeBlockId: string | null,
    statusMessage: string,
    speech: string | null = null,
    error: string | null = null
  ): ExecutionStep => ({
    stepIndex,
    activeBlockId,
    x,
    y,
    dir,
    collectedStars: Array.from(collectedStars),
    collectedGems: Array.from(collectedGems),
    collectedBatteries: Array.from(collectedBatteries),
    paintedTiles: { ...paintedTiles },
    vars: { ...vars },
    speech,
    spokenMessages: [...spokenMessages],
    statusMessage,
    error,
  });

  const frames: ExecutionStep[] = [makeFrame(0, null, 'Ready at starting tile')];
  let stepCounter = 0;
  let crashed = false;
  let crashReason: string | null = null;
  let helperCallCount = 0;
  const MAX_STEPS = 250;

  const isTileBlocked = (tx: number, ty: number): boolean => {
    if (tx < 0 || tx >= stage.cols || ty < 0 || ty >= stage.rows) return true;
    const key = coordKey(tx, ty);
    return wallSet.has(key) || puddleSet.has(key);
  };

  const isWallOrBound = (tx: number, ty: number): boolean => {
    if (tx < 0 || tx >= stage.cols || ty < 0 || ty >= stage.rows) return true;
    return wallSet.has(coordKey(tx, ty));
  };

  const runList = (list: BlockNode[], depth: number) => {
    if (crashed || depth > 12) return;
    for (const block of list) {
      if (crashed) return;
      if (stepCounter >= MAX_STEPS) {
        crashed = true;
        crashReason = 'Program took too many steps (over 250). Check your loop count!';
        frames.push(makeFrame(++stepCounter, block.id, crashReason, null, crashReason));
        return;
      }

      switch (block.type) {
        case 'move_forward': {
          const { dx, dy } = DIR_DELTAS[dir];
          const nx = x + dx;
          const ny = y + dy;
          if (nx < 0 || nx >= stage.cols || ny < 0 || ny >= stage.rows) {
            crashed = true;
            crashReason = 'Pip bumped into the edge of the board!';
            frames.push(makeFrame(++stepCounter, block.id, crashReason, null, crashReason));
            return;
          }
          const key = coordKey(nx, ny);
          if (wallSet.has(key)) {
            crashed = true;
            crashReason = 'Pip bumped into a rock wall!';
            frames.push(makeFrame(++stepCounter, block.id, crashReason, null, crashReason));
            return;
          }
          if (puddleSet.has(key)) {
            crashed = true;
            crashReason = 'Splash! Pip stepped into a puddle instead of jumping over it.';
            frames.push(makeFrame(++stepCounter, block.id, crashReason, null, crashReason));
            return;
          }
          x = nx;
          y = ny;
          collectAtCurrent();
          frames.push(makeFrame(++stepCounter, block.id, `Moved forward to (${x + 1}, ${y + 1})`));
          break;
        }

        case 'turn_left': {
          dir = (((dir + 3) % 4) as Direction);
          frames.push(makeFrame(++stepCounter, block.id, 'Turned left 90°'));
          break;
        }

        case 'turn_right': {
          dir = (((dir + 1) % 4) as Direction);
          frames.push(makeFrame(++stepCounter, block.id, 'Turned right 90°'));
          break;
        }

        case 'jump': {
          const { dx, dy } = DIR_DELTAS[dir];
          const midX = x + dx;
          const midY = y + dy;
          const landX = x + dx * 2;
          const landY = y + dy * 2;
          if (isWallOrBound(midX, midY)) {
            crashed = true;
            crashReason = 'Pip cannot jump through a wall or off the board!';
            frames.push(makeFrame(++stepCounter, block.id, crashReason, null, crashReason));
            return;
          }
          if (isTileBlocked(landX, landY)) {
            crashed = true;
            crashReason = 'Pip cannot land on a wall, puddle, or off the board!';
            frames.push(makeFrame(++stepCounter, block.id, crashReason, null, crashReason));
            return;
          }
          x = landX;
          y = landY;
          collectAtCurrent();
          frames.push(makeFrame(++stepCounter, block.id, `Jumped safely to (${x + 1}, ${y + 1})`));
          break;
        }

        case 'paint_tile': {
          const color: PaintColor = block.color ?? 'sky';
          paintedTiles[coordKey(x, y)] = color;
          frames.push(makeFrame(++stepCounter, block.id, `Painted tile (${x + 1}, ${y + 1}) ${color}`));
          break;
        }

        case 'say': {
          const msg = interpolateText(block.text?.trim() || 'Hello!', vars);
          spokenMessages.push(msg);
          frames.push(makeFrame(++stepCounter, block.id, `Pip said "${msg}"`, msg));
          break;
        }

        case 'repeat': {
          const count = Math.max(1, Math.min(20, block.count ?? 2));
          frames.push(makeFrame(++stepCounter, block.id, `Starting Repeat ${count} times`));
          for (let i = 0; i < count; i++) {
            if (crashed) break;
            runList(block.children ?? [], depth + 1);
          }
          break;
        }

        case 'repeat_var': {
          const varName: VarName = block.varName ?? 'steps';
          const count = Math.max(0, Math.min(20, Math.floor(vars[varName] ?? 0)));
          frames.push(
            makeFrame(++stepCounter, block.id, `Repeating ${count} times (${varName} = ${count})`)
          );
          for (let i = 0; i < count; i++) {
            if (crashed) break;
            runList(block.children ?? [], depth + 1);
          }
          break;
        }

        case 'if_obstacle_ahead': {
          const { dx, dy } = DIR_DELTAS[dir];
          const blocked = isTileBlocked(x + dx, y + dy);
          frames.push(
            makeFrame(
              ++stepCounter,
              block.id,
              blocked ? 'Wall or puddle ahead: true' : 'Wall or puddle ahead: false'
            )
          );
          if (blocked) {
            runList(block.children ?? [], depth + 1);
          }
          break;
        }

        case 'if_path_clear': {
          const { dx, dy } = DIR_DELTAS[dir];
          const clear = !isTileBlocked(x + dx, y + dy);
          frames.push(
            makeFrame(
              ++stepCounter,
              block.id,
              clear ? 'Path ahead is clear: true' : 'Path ahead is blocked: false'
            )
          );
          if (clear) {
            runList(block.children ?? [], depth + 1);
          }
          break;
        }

        case 'if_on_gem': {
          const onGem = gemSet.has(coordKey(x, y));
          frames.push(
            makeFrame(++stepCounter, block.id, onGem ? 'Standing on gem: true' : 'Standing on gem: false')
          );
          if (onGem) {
            runList(block.children ?? [], depth + 1);
          }
          break;
        }

        case 'if_else_path': {
          const { dx, dy } = DIR_DELTAS[dir];
          const clear = !isTileBlocked(x + dx, y + dy);
          frames.push(
            makeFrame(
              ++stepCounter,
              block.id,
              clear ? 'Path clear -> running IF branch' : 'Path blocked -> running ELSE branch'
            )
          );
          if (clear) {
            runList(block.children ?? [], depth + 1);
          } else {
            runList(block.elseChildren ?? [], depth + 1);
          }
          break;
        }

        case 'set_var': {
          const varName: VarName = block.varName ?? 'score';
          const val = block.varValue ?? 0;
          vars[varName] = val;
          frames.push(makeFrame(++stepCounter, block.id, `Set ${varName} = ${val}`));
          break;
        }

        case 'change_var': {
          const varName: VarName = block.varName ?? 'score';
          if (block.changeMode === 'double') {
            vars[varName] = vars[varName] * 2;
            frames.push(makeFrame(++stepCounter, block.id, `Doubled ${varName} to ${vars[varName]}`));
          } else {
            const delta = block.varValue ?? 1;
            vars[varName] = vars[varName] + delta;
            frames.push(
              makeFrame(
                ++stepCounter,
                block.id,
                `Changed ${varName} by ${delta >= 0 ? `+${delta}` : delta} -> ${vars[varName]}`
              )
            );
          }
          break;
        }

        case 'call_helper': {
          helperCallCount++;
          frames.push(makeFrame(++stepCounter, block.id, 'Running My Helper recipe'));
          if (helperBlocks.length > 0) {
            runList(helperBlocks, depth + 1);
          }
          break;
        }
      }
    }
  };

  runList(blocks, 0);

  return {
    frames,
    finalState: frames[frames.length - 1],
    totalBlockCount: countBlocks(blocks, helperBlocks),
    usedBlockTypes: collectUsedBlockTypes(blocks, helperBlocks),
    helperCallCount,
    crashed,
    crashReason,
  };
}

function didReachGoal(finalState: ExecutionStep, stage: StageConfig): boolean {
  if (!stage.goal) return true;
  return finalState.x === stage.goal.x && finalState.y === stage.goal.y;
}

function didPaintAllTargets(finalState: ExecutionStep, targets: Coord[] = []): boolean {
  if (targets.length === 0) return true;
  return targets.every((t) => Boolean(finalState.paintedTiles[coordKey(t.x, t.y)]));
}

export function evaluateExercise(
  result: ExecutionResult,
  stage: StageConfig,
  criteria: SuccessCriteria
): ExerciseCheckResult {
  const checks: { label: string; ok: boolean }[] = [];
  const f = result.finalState;

  if (result.crashed) {
    return {
      passed: false,
      summary: result.crashReason || 'Pip ran into an obstacle. Adjust your blocks and try again!',
      checks: [{ label: 'Avoid walls, puddles, and edges', ok: false }],
    };
  }

  if (criteria.mustReachGoal && stage.goal) {
    const ok = didReachGoal(f, stage);
    checks.push({ label: 'Reach the checkered flag', ok });
  }

  if (criteria.minStars !== undefined) {
    const ok = f.collectedStars.length >= criteria.minStars;
    checks.push({
      label: `Collect ${criteria.minStars} star${criteria.minStars === 1 ? '' : 's'} (${f.collectedStars.length}/${criteria.minStars})`,
      ok,
    });
  }

  if (criteria.minGems !== undefined) {
    const ok = f.collectedGems.length >= criteria.minGems;
    checks.push({
      label: `Collect ${criteria.minGems} gem${criteria.minGems === 1 ? '' : 's'} (${f.collectedGems.length}/${criteria.minGems})`,
      ok,
    });
  }

  if (criteria.minBatteries !== undefined) {
    const ok = f.collectedBatteries.length >= criteria.minBatteries;
    checks.push({
      label: `Pick up ${criteria.minBatteries} battery (${f.collectedBatteries.length}/${criteria.minBatteries})`,
      ok,
    });
  }

  if (criteria.mustPaintAllTargets && stage.paintTargets) {
    const ok = didPaintAllTargets(f, stage.paintTargets);
    checks.push({ label: 'Paint every marked target tile', ok });
  }

  if (criteria.minPainted !== undefined) {
    const count = Object.keys(f.paintedTiles).length;
    const ok = count >= criteria.minPainted;
    checks.push({ label: `Paint at least ${criteria.minPainted} tiles (${count})`, ok });
  }

  if (criteria.mustSay) {
    const hasSpoken = f.spokenMessages.length > 0;
    let ok = hasSpoken;
    if (ok && criteria.expectedSayKeyword) {
      const kw = criteria.expectedSayKeyword.toLowerCase();
      ok = f.spokenMessages.some((m) => m.toLowerCase().includes(kw));
    }
    checks.push({
      label: criteria.expectedSayKeyword
        ? `Say a message including "${criteria.expectedSayKeyword}"`
        : 'Use a Say block to speak',
      ok,
    });
  }

  if (criteria.requiredBlockTypes && criteria.requiredBlockTypes.length > 0) {
    for (const bt of criteria.requiredBlockTypes) {
      const ok = result.usedBlockTypes.includes(bt);
      checks.push({ label: `Use the ${bt.replace(/_/g, ' ')} block`, ok });
    }
  }

  if (criteria.requireHelperUsed) {
    const ok = result.helperCallCount > 0;
    checks.push({ label: 'Call your Helper recipe at least once', ok });
  }

  if (criteria.minVar) {
    const val = f.vars[criteria.minVar.name];
    const ok = val >= criteria.minVar.value;
    checks.push({
      label: `${criteria.minVar.name} reaches at least ${criteria.minVar.value} (got ${val})`,
      ok,
    });
  }

  if (criteria.exactVar) {
    const val = f.vars[criteria.exactVar.name];
    const ok = val === criteria.exactVar.value;
    checks.push({
      label: `${criteria.exactVar.name} equals ${criteria.exactVar.value} (got ${val})`,
      ok,
    });
  }

  if (criteria.maxBlocks !== undefined) {
    const ok = result.totalBlockCount <= criteria.maxBlocks;
    checks.push({
      label: `Stay within ${criteria.maxBlocks} blocks (used ${result.totalBlockCount})`,
      ok,
    });
  }

  const allPassed = checks.length > 0 && checks.every((c) => c.ok);
  return {
    passed: allPassed,
    summary: allPassed
      ? 'Great job! Every check passed—you are ready for the Coding Test!'
      : 'Almost there! Review the checklist below and adjust your blocks.',
    checks,
  };
}

export function gradeTestSubmission(
  result: ExecutionResult,
  stage: StageConfig,
  rubric: RubricCriterion[],
  passMarks: number
): GradeReport {
  const f = result.finalState;
  const breakdown: CriterionResult[] = [];

  for (const item of rubric) {
    let earned = 0;
    let passed = false;
    let feedback = '';

    if (result.crashed && item.type !== 'use_block_type' && item.type !== 'block_budget') {
      earned = 0;
      passed = false;
      feedback = result.crashReason || 'Program stopped before completing this goal.';
      breakdown.push({
        id: item.id,
        label: item.label,
        earned,
        maxMarks: item.maxMarks,
        passed,
        feedback,
      });
      continue;
    }

    switch (item.type) {
      case 'reach_goal': {
        const ok = didReachGoal(f, stage);
        earned = ok ? item.maxMarks : 0;
        passed = ok;
        feedback = ok
          ? 'Pip arrived right on the target tile!'
          : 'Pip did not reach the goal tile yet.';
        break;
      }

      case 'collect_all_stars': {
        const total = (stage.stars ?? []).length;
        const got = f.collectedStars.length;
        if (total === 0 || got >= total) {
          earned = item.maxMarks;
          passed = true;
          feedback = `Collected all ${total} stars!`;
        } else {
          earned = Math.round((got / total) * item.maxMarks);
          passed = false;
          feedback = `Collected ${got} of ${total} stars.`;
        }
        break;
      }

      case 'collect_all_gems': {
        const total = (stage.gems ?? []).length;
        const got = f.collectedGems.length;
        if (total === 0 || got >= total) {
          earned = item.maxMarks;
          passed = true;
          feedback = `Collected all ${total} gems!`;
        } else {
          earned = Math.round((got / total) * item.maxMarks);
          passed = false;
          feedback = `Collected ${got} of ${total} gems.`;
        }
        break;
      }

      case 'paint_targets': {
        const targets = stage.paintTargets ?? [];
        const matched = targets.filter((t) => Boolean(f.paintedTiles[coordKey(t.x, t.y)])).length;
        if (targets.length === 0 || matched >= targets.length) {
          earned = item.maxMarks;
          passed = true;
          feedback = 'All target tiles painted cleanly!';
        } else {
          earned = Math.round((matched / targets.length) * item.maxMarks);
          passed = false;
          feedback = `Painted ${matched} of ${targets.length} target tiles.`;
        }
        break;
      }

      case 'min_painted': {
        const needed = item.minPaintedCount ?? 1;
        const painted = Object.keys(f.paintedTiles).length;
        if (painted >= needed) {
          earned = item.maxMarks;
          passed = true;
          feedback = `Painted ${painted} tiles!`;
        } else {
          earned = Math.round((painted / needed) * item.maxMarks);
          passed = false;
          feedback = `Painted ${painted} of ${needed} required tiles.`;
        }
        break;
      }

      case 'say_message': {
        const msgs = f.spokenMessages;
        if (msgs.length === 0) {
          earned = 0;
          passed = false;
          feedback = 'Pip did not speak any message. Add a Say block!';
        } else if (item.expectedSayKeyword) {
          const kw = item.expectedSayKeyword.toLowerCase();
          const matched = msgs.some((m) => m.toLowerCase().includes(kw));
          if (matched) {
            earned = item.maxMarks;
            passed = true;
            feedback = `Message included "${item.expectedSayKeyword}"!`;
          } else {
            earned = Math.round(item.maxMarks * 0.6);
            passed = false;
            feedback = `Pip spoke, but try including "${item.expectedSayKeyword}".`;
          }
        } else {
          earned = item.maxMarks;
          passed = true;
          feedback = `Pip announced "${msgs[0]}"!`;
        }
        break;
      }

      case 'use_block_type': {
        const req = item.requiredBlockType;
        const ok = req ? result.usedBlockTypes.includes(req) : true;
        earned = ok ? item.maxMarks : 0;
        passed = ok;
        feedback = ok
          ? `Great use of ${req?.replace(/_/g, ' ')}!`
          : `Try using a ${req?.replace(/_/g, ' ')} block in your code.`;
        break;
      }

      case 'use_helper': {
        const ok = result.helperCallCount > 0;
        earned = ok ? item.maxMarks : 0;
        passed = ok;
        feedback = ok
          ? `Called My Helper ${result.helperCallCount} time(s)!`
          : 'Put reusable steps in My Helper and call Run My Helper.';
        break;
      }

      case 'var_exact': {
        const target = item.varTarget;
        if (target) {
          const actual = f.vars[target.name];
          const ok = actual === target.value;
          earned = ok ? item.maxMarks : 0;
          passed = ok;
          feedback = ok
            ? `${target.name} is right on target (${actual})!`
            : `Expected ${target.name} = ${target.value}, got ${actual}.`;
        }
        break;
      }

      case 'var_min': {
        const target = item.varTarget;
        if (target) {
          const actual = f.vars[target.name];
          const ok = actual >= target.value;
          earned = ok ? item.maxMarks : Math.max(0, Math.round((actual / Math.max(1, target.value)) * item.maxMarks));
          passed = ok;
          feedback = ok
            ? `${target.name} reached ${actual}!`
            : `${target.name} is ${actual} (needs at least ${target.value}).`;
        }
        break;
      }

      case 'block_budget': {
        const budget = item.maxBlocks ?? 10;
        const used = result.totalBlockCount;
        if (used === 0) {
          earned = 0;
          passed = false;
          feedback = 'Add coding blocks before submitting.';
        } else if (result.crashed) {
          earned = Math.round(item.maxMarks * 0.25);
          passed = false;
          feedback = `Used ${used} blocks, but Pip ran into an obstacle.`;
        } else if (used <= budget) {
          earned = item.maxMarks;
          passed = true;
          feedback = `Clean solution using ${used} of ${budget} target blocks!`;
        } else if (used <= budget + 2) {
          earned = Math.round(item.maxMarks * 0.75);
          passed = true;
          feedback = `Worked in ${used} blocks (target was ${budget} or fewer).`;
        } else {
          earned = Math.round(item.maxMarks * 0.5);
          passed = false;
          feedback = `Worked, but used ${used} blocks (try trimming to ${budget}).`;
        }
        break;
      }
    }

    breakdown.push({
      id: item.id,
      label: item.label,
      earned,
      maxMarks: item.maxMarks,
      passed,
      feedback,
    });
  }

  const totalMarks = breakdown.reduce((sum, r) => sum + r.earned, 0);
  const maxMarks = breakdown.reduce((sum, r) => sum + r.maxMarks, 0);
  const passed = !result.crashed && totalMarks >= passMarks;

  let gradeLabel = 'Keep Practicing';
  if (totalMarks >= 95) gradeLabel = 'A+ Star Coder';
  else if (totalMarks >= 85) gradeLabel = 'A Great Job';
  else if (totalMarks >= 75) gradeLabel = 'B Solid Code';
  else if (totalMarks >= passMarks) gradeLabel = 'C Passed';

  const summary = passed
    ? `You scored ${totalMarks} out of ${maxMarks} marks! You passed this coding test.`
    : `You scored ${totalMarks} out of ${maxMarks} marks. Reach ${passMarks} marks with no crashes to pass!`;

  return {
    totalMarks,
    maxMarks,
    passed,
    gradeLabel,
    summary,
    breakdown,
  };
}
