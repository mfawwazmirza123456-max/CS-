import { BlockNode, SessionDefinition } from '../types/coding';

function exBlock(
  id: string,
  type: BlockNode['type'],
  extras?: Partial<BlockNode>
): BlockNode {
  return { id, type, ...extras };
}

export const CURRICULUM: SessionDefinition[] = [
  // =========================================================================
  // CHAPTER 1: FIRST STEPS & SEQUENCES (Sessions 1 - 6)
  // =========================================================================
  {
    id: 1,
    chapter: 1,
    chapterTitle: 'First Steps & Sequences',
    title: 'Hello, Pip!',
    concept: 'Sequential Commands',
    estimatedMinutes: 5,
    lesson: {
      headline: 'Computers follow your instructions one block at a time, from top to bottom.',
      explanation:
        'A program is like a recipe. When you snap blocks together, Pip reads them in exact order—first the top block, then the next one down. Use Move Forward to step onto the next tile, and Say to make Pip speak!',
      tip: 'Always count how many tiles Pip needs to travel before clicking Run.',
      newBlocks: [
        { type: 'move_forward', summary: 'Moves Pip 1 square forward in the direction it is facing.' },
        { type: 'say', summary: 'Displays a friendly speech bubble above Pip.' },
      ],
      exampleBlocks: [
        exBlock('ex1_1', 'move_forward'),
        exBlock('ex1_2', 'move_forward'),
        exBlock('ex1_3', 'say', { text: 'Hello!' }),
      ],
    },
    exercise: {
      title: 'Walk to the Flag and Say Hello',
      prompt: 'Help Pip walk 2 steps forward to reach the checkered flag, then say "Hello!".',
      hint: 'Snap two Move Forward blocks, then snap a Say block at the bottom.',
      toolbox: ['move_forward', 'say'],
      starterBlocks: [exBlock('s1_start', 'move_forward')],
      maxBlocks: 3,
      stage: {
        cols: 5,
        rows: 3,
        start: { x: 1, y: 1, dir: 1 },
        goal: { x: 3, y: 1 },
        walls: [
          { x: 0, y: 0 },
          { x: 4, y: 2 },
        ],
      },
      criteria: {
        mustReachGoal: true,
        mustSay: true,
        maxBlocks: 4,
      },
    },
    test: {
      title: 'Test 1: Delivery Bot Challenge',
      storyContext:
        'Pip got a job as a neighborhood Delivery Bot! There is a parcel waiting to be dropped off at the mailbox flag 3 steps ahead.',
      prompt:
        'Write a code from scratch so Pip walks 3 steps to the mailbox flag and says "Mail delivered!" using at most 4 blocks.',
      hint: 'Count the 3 tiles ahead, use 3 Move Forward blocks, and finish with a Say block.',
      toolbox: ['move_forward', 'say'],
      maxBlocks: 4,
      passMarks: 60,
      stage: {
        cols: 6,
        rows: 3,
        start: { x: 1, y: 1, dir: 1 },
        goal: { x: 4, y: 1 },
        walls: [
          { x: 2, y: 0 },
          { x: 3, y: 2 },
        ],
      },
      rubric: [
        { id: 'r1_goal', label: 'Reach the mailbox flag', maxMarks: 50, type: 'reach_goal' },
        {
          id: 'r1_say',
          label: 'Announce "Mail delivered!"',
          maxMarks: 30,
          type: 'say_message',
          expectedSayKeyword: 'mail',
        },
        {
          id: 'r1_budget',
          label: 'Clean code (4 blocks or fewer)',
          maxMarks: 20,
          type: 'block_budget',
          maxBlocks: 4,
        },
      ],
    },
  },
  {
    id: 2,
    chapter: 1,
    chapterTitle: 'First Steps & Sequences',
    title: 'Turn the Corner',
    concept: 'Turning & Direction',
    estimatedMinutes: 6,
    lesson: {
      headline: 'Turning rotates Pip in place without moving to a new tile.',
      explanation:
        'Paths are not always straight lines! Use Turn Left or Turn Right to point Pip toward a new direction, then use Move Forward to walk along the new path.',
      tip: 'Look at the little visor on Pip to see which way Pip is facing right now.',
      newBlocks: [
        { type: 'turn_left', summary: 'Rotates Pip 90 degrees counter-clockwise.' },
        { type: 'turn_right', summary: 'Rotates Pip 90 degrees clockwise.' },
      ],
      exampleBlocks: [
        exBlock('ex2_1', 'move_forward'),
        exBlock('ex2_2', 'turn_left'),
        exBlock('ex2_3', 'move_forward'),
      ],
    },
    exercise: {
      title: 'Around the Park Bench',
      prompt: 'Walk 2 steps East, turn left to face North, and walk 2 steps to the flag.',
      hint: 'Move Forward x2 -> Turn Left -> Move Forward x2.',
      toolbox: ['move_forward', 'turn_left', 'turn_right'],
      maxBlocks: 5,
      stage: {
        cols: 5,
        rows: 5,
        start: { x: 1, y: 3, dir: 1 },
        goal: { x: 3, y: 1 },
        walls: [
          { x: 2, y: 2 },
          { x: 4, y: 3 },
        ],
      },
      criteria: {
        mustReachGoal: true,
        requiredBlockTypes: ['turn_left'],
        maxBlocks: 6,
      },
    },
    test: {
      title: 'Test 2: Corner Bakery Route',
      storyContext:
        'Pip needs to walk past the bakery window and turn south down the sunny alley to reach the pickup flag.',
      prompt:
        'Guide Pip 2 steps East, turn right, and walk 2 steps South to the flag in 5 blocks or fewer.',
      hint: 'Facing East, turning right points Pip downward (South).',
      toolbox: ['move_forward', 'turn_left', 'turn_right'],
      maxBlocks: 5,
      passMarks: 60,
      stage: {
        cols: 5,
        rows: 5,
        start: { x: 1, y: 1, dir: 1 },
        goal: { x: 3, y: 3 },
        walls: [
          { x: 2, y: 2 },
          { x: 4, y: 1 },
        ],
      },
      rubric: [
        { id: 'r2_goal', label: 'Reach the bakery flag', maxMarks: 50, type: 'reach_goal' },
        {
          id: 'r2_turn',
          label: 'Use Turn Right block',
          maxMarks: 25,
          type: 'use_block_type',
          requiredBlockType: 'turn_right',
        },
        {
          id: 'r2_budget',
          label: 'Clean code (5 blocks or fewer)',
          maxMarks: 25,
          type: 'block_budget',
          maxBlocks: 5,
        },
      ],
    },
  },
  {
    id: 3,
    chapter: 1,
    chapterTitle: 'First Steps & Sequences',
    title: 'Collect the Stars',
    concept: 'Multi-Step Sequencing',
    estimatedMinutes: 6,
    lesson: {
      headline: 'Plan a multi-turn route to pick up every star on the way to the goal.',
      explanation:
        'Sometimes the shortest path skips important items. Before snapping blocks, trace your finger over each star on the board so Pip visits all of them before reaching the flag.',
      tip: 'Stepping onto a star tile automatically collects it!',
      newBlocks: [],
      exampleBlocks: [
        exBlock('ex3_1', 'move_forward'),
        exBlock('ex3_2', 'move_forward'),
        exBlock('ex3_3', 'turn_left'),
        exBlock('ex3_4', 'move_forward'),
      ],
    },
    exercise: {
      title: 'Two-Star Trail',
      prompt: 'Collect both golden stars and finish on the checkered flag.',
      hint: 'Walk 2 steps East to star 1, turn left, walk 2 steps North to star 2, turn right, and walk 2 steps East.',
      toolbox: ['move_forward', 'turn_left', 'turn_right'],
      maxBlocks: 8,
      stage: {
        cols: 5,
        rows: 5,
        start: { x: 0, y: 2, dir: 1 },
        goal: { x: 4, y: 0 },
        stars: [
          { x: 2, y: 2 },
          { x: 2, y: 0 },
        ],
        walls: [
          { x: 1, y: 1 },
          { x: 3, y: 1 },
        ],
      },
      criteria: {
        mustReachGoal: true,
        minStars: 2,
      },
    },
    test: {
      title: 'Test 3: Starlight Patrol',
      storyContext:
        'Two glowing stars landed on the rooftop path! Collect every star before reaching the exit flag.',
      prompt:
        'Write a sequence from (1, 5) facing North to gather both stars and reach the flag in 8 blocks or fewer.',
      hint: 'Move 2 steps North, turn right, move 2 steps East, turn left, then move 2 steps North.',
      toolbox: ['move_forward', 'turn_left', 'turn_right'],
      maxBlocks: 8,
      passMarks: 60,
      stage: {
        cols: 5,
        rows: 5,
        start: { x: 0, y: 4, dir: 0 },
        goal: { x: 2, y: 0 },
        stars: [
          { x: 0, y: 2 },
          { x: 2, y: 2 },
        ],
        walls: [
          { x: 1, y: 3 },
          { x: 3, y: 1 },
        ],
      },
      rubric: [
        { id: 'r3_goal', label: 'Reach the exit flag', maxMarks: 40, type: 'reach_goal' },
        { id: 'r3_stars', label: 'Collect both stars', maxMarks: 40, type: 'collect_all_stars' },
        {
          id: 'r3_budget',
          label: 'Clean code (8 blocks or fewer)',
          maxMarks: 20,
          type: 'block_budget',
          maxBlocks: 8,
        },
      ],
    },
  },
  {
    id: 4,
    chapter: 1,
    chapterTitle: 'First Steps & Sequences',
    title: 'Jump Over Puddles',
    concept: 'Special Action Blocks',
    estimatedMinutes: 6,
    lesson: {
      headline: 'The Jump Over block leaps 2 tiles forward right over a water puddle.',
      explanation:
        'Pip cannot walk through blue water puddles! Whenever a puddle sits directly ahead of Pip with an open tile on the other side, use Jump Over to hop cleanly across.',
      tip: 'Jump Over moves Pip 2 tiles in one hop, so count carefully!',
      newBlocks: [
        { type: 'jump', summary: 'Hops 2 tiles forward, clearing a puddle in between.' },
      ],
      exampleBlocks: [
        exBlock('ex4_1', 'move_forward'),
        exBlock('ex4_2', 'jump'),
        exBlock('ex4_3', 'move_forward'),
      ],
    },
    exercise: {
      title: 'Cross the Rainy Path',
      prompt: 'Walk up to the puddle, jump cleanly over it, and step onto the flag.',
      hint: 'Move Forward -> Jump Over -> Move Forward.',
      toolbox: ['move_forward', 'jump'],
      maxBlocks: 4,
      stage: {
        cols: 6,
        rows: 3,
        start: { x: 0, y: 1, dir: 1 },
        goal: { x: 4, y: 1 },
        puddles: [{ x: 2, y: 1 }],
      },
      criteria: {
        mustReachGoal: true,
        requiredBlockTypes: ['jump'],
      },
    },
    test: {
      title: 'Test 4: Puddle Hopper',
      storyContext:
        'After a big rainstorm, two puddles block the park walkway. Keep Pip’s wheels dry!',
      prompt:
        'Hop over both puddles and reach the checkered flag in 4 blocks or fewer.',
      hint: 'Since puddles sit right ahead, try Jump Over, Jump Over, then Move Forward!',
      toolbox: ['move_forward', 'jump'],
      maxBlocks: 4,
      passMarks: 60,
      stage: {
        cols: 6,
        rows: 5,
        start: { x: 0, y: 2, dir: 1 },
        goal: { x: 5, y: 2 },
        puddles: [
          { x: 1, y: 2 },
          { x: 3, y: 2 },
        ],
      },
      rubric: [
        { id: 'r4_goal', label: 'Reach the flag dry', maxMarks: 50, type: 'reach_goal' },
        {
          id: 'r4_jump',
          label: 'Use the Jump Over block',
          maxMarks: 30,
          type: 'use_block_type',
          requiredBlockType: 'jump',
        },
        {
          id: 'r4_budget',
          label: 'Clean code (4 blocks or fewer)',
          maxMarks: 20,
          type: 'block_budget',
          maxBlocks: 4,
        },
      ],
    },
  },
  {
    id: 5,
    chapter: 1,
    chapterTitle: 'First Steps & Sequences',
    title: 'Paint the Trail',
    concept: 'State Changes on Grid',
    estimatedMinutes: 6,
    lesson: {
      headline: 'Code can change the world around you, like painting tiles under Pip.',
      explanation:
        'The Paint Tile block colors whichever square Pip is currently standing on. Choose your favorite color on the block, then alternate painting and moving to create stepping stones!',
      tip: 'Notice the dashed colored frames on the board—those are target tiles waiting to be painted.',
      newBlocks: [
        { type: 'paint_tile', summary: 'Paints the tile currently under Pip with your chosen color.' },
      ],
      exampleBlocks: [
        exBlock('ex5_1', 'paint_tile', { color: 'sky' }),
        exBlock('ex5_2', 'move_forward'),
        exBlock('ex5_3', 'paint_tile', { color: 'amber' }),
      ],
    },
    exercise: {
      title: 'Stepping Stones',
      prompt: 'Paint all 3 marked tiles and finish on the flag.',
      hint: 'Paint Tile on your starting spot first, then Move Forward and Paint Tile again!',
      toolbox: ['move_forward', 'paint_tile'],
      maxBlocks: 6,
      stage: {
        cols: 5,
        rows: 3,
        start: { x: 1, y: 1, dir: 1 },
        goal: { x: 3, y: 1 },
        paintTargets: [
          { x: 1, y: 1 },
          { x: 2, y: 1 },
          { x: 3, y: 1 },
        ],
      },
      criteria: {
        mustReachGoal: true,
        mustPaintAllTargets: true,
      },
    },
    test: {
      title: 'Test 5: Crosswalk Artist',
      storyContext:
        'The school crossing needs fresh bright paint stripes before morning arrival.',
      prompt:
        'Paint all 3 dashed crosswalk tiles and reach the flag in 6 blocks or fewer.',
      hint: 'Paint -> Move -> Paint -> Move -> Paint!',
      toolbox: ['move_forward', 'paint_tile'],
      maxBlocks: 6,
      passMarks: 60,
      stage: {
        cols: 5,
        rows: 5,
        start: { x: 1, y: 2, dir: 1 },
        goal: { x: 3, y: 2 },
        paintTargets: [
          { x: 1, y: 2 },
          { x: 2, y: 2 },
          { x: 3, y: 2 },
        ],
      },
      rubric: [
        { id: 'r5_paint', label: 'Paint all 3 crosswalk tiles', maxMarks: 45, type: 'paint_targets' },
        { id: 'r5_goal', label: 'Finish on the flag', maxMarks: 35, type: 'reach_goal' },
        {
          id: 'r5_budget',
          label: 'Clean code (6 blocks or fewer)',
          maxMarks: 20,
          type: 'block_budget',
          maxBlocks: 6,
        },
      ],
    },
  },
  {
    id: 6,
    chapter: 1,
    chapterTitle: 'First Steps & Sequences',
    title: 'Garden Maze Quest',
    concept: 'Chapter 1 Review',
    estimatedMinutes: 7,
    lesson: {
      headline: 'Combine moves, turns, jumps, and paint to conquer the Chapter 1 Quest!',
      explanation:
        'You have learned five essential sequence skills: stepping forward, turning, collecting stars, jumping over puddles, and painting tiles. Let’s put them all together in a garden path!',
      tip: 'Break big puzzles into smaller pieces: first cross the puddle, then turn toward the flag.',
      newBlocks: [],
      exampleBlocks: [
        exBlock('ex6_1', 'jump'),
        exBlock('ex6_2', 'move_forward'),
        exBlock('ex6_3', 'turn_left'),
      ],
    },
    exercise: {
      title: 'Garden Path',
      prompt: 'Jump the puddle to grab the star, walk to the corner, and turn North to the flag.',
      hint: 'Jump -> Move -> Move -> Turn Left -> Move x3.',
      toolbox: ['move_forward', 'turn_left', 'turn_right', 'jump', 'paint_tile'],
      maxBlocks: 8,
      stage: {
        cols: 6,
        rows: 5,
        start: { x: 0, y: 4, dir: 1 },
        goal: { x: 4, y: 1 },
        puddles: [{ x: 1, y: 4 }],
        stars: [{ x: 2, y: 4 }],
        walls: [
          { x: 3, y: 3 },
          { x: 3, y: 2 },
        ],
      },
      criteria: {
        mustReachGoal: true,
        minStars: 1,
      },
    },
    test: {
      title: 'Test 6: Chapter 1 Mastery Challenge',
      storyContext:
        'Complete this garden delivery to earn your Sequence Explorer Chapter Certificate!',
      prompt:
        'Jump the puddle, grab the star, paint the corner tile, and reach the flag in 8 blocks or fewer.',
      hint: 'Jump -> Move -> Move -> Paint Tile -> Turn Left -> Move -> Move.',
      toolbox: ['move_forward', 'turn_left', 'turn_right', 'jump', 'paint_tile'],
      maxBlocks: 8,
      passMarks: 60,
      stage: {
        cols: 6,
        rows: 5,
        start: { x: 0, y: 3, dir: 1 },
        goal: { x: 4, y: 1 },
        puddles: [{ x: 1, y: 3 }],
        stars: [{ x: 2, y: 3 }],
        paintTargets: [{ x: 4, y: 3 }],
        walls: [
          { x: 3, y: 2 },
          { x: 3, y: 1 },
        ],
      },
      rubric: [
        { id: 'r6_goal', label: 'Reach the garden flag', maxMarks: 40, type: 'reach_goal' },
        { id: 'r6_star', label: 'Collect the star', maxMarks: 20, type: 'collect_all_stars' },
        { id: 'r6_paint', label: 'Paint the corner tile', maxMarks: 20, type: 'paint_targets' },
        {
          id: 'r6_budget',
          label: 'Clean code (8 blocks or fewer)',
          maxMarks: 20,
          type: 'block_budget',
          maxBlocks: 8,
        },
      ],
    },
  },

  // =========================================================================
  // CHAPTER 2: LOOPS & PATTERNS (Sessions 7 - 12)
  // =========================================================================
  {
    id: 7,
    chapter: 2,
    chapterTitle: 'Loops & Patterns',
    title: 'Repeat Power',
    concept: 'Repeat Loops',
    estimatedMinutes: 6,
    lesson: {
      headline: 'Loops repeat the same blocks automatically so your code stays short and tidy.',
      explanation:
        'Instead of stacking five Move Forward blocks in a row, put ONE Move Forward inside a Repeat 5 times block! Programmers love loops because they save work and prevent typos.',
      tip: 'Click the number on a Repeat block to change how many times it runs.',
      newBlocks: [
        { type: 'repeat', summary: 'Repeats all blocks tucked inside it a chosen number of times.' },
      ],
      exampleBlocks: [
        exBlock('ex7_1', 'repeat', {
          count: 4,
          children: [exBlock('ex7_2', 'move_forward')],
        }),
      ],
    },
    exercise: {
      title: 'Five-Tile Bridge',
      prompt: 'Cross the 5-tile bridge to the flag using only 2 blocks total!',
      hint: 'Place one Move Forward inside a Repeat block and set Repeat to 5.',
      toolbox: ['move_forward', 'repeat'],
      maxBlocks: 2,
      stage: {
        cols: 6,
        rows: 3,
        start: { x: 0, y: 1, dir: 1 },
        goal: { x: 5, y: 1 },
      },
      criteria: {
        mustReachGoal: true,
        requiredBlockTypes: ['repeat'],
        maxBlocks: 2,
      },
    },
    test: {
      title: 'Test 7: Long Pier Dash',
      storyContext:
        'Pip needs to cross a 6-tile wooden pier and scoop up two stars along the way.',
      prompt:
        'Reach the flag at the end of the pier and collect both stars using a Repeat loop (3 blocks or fewer).',
      hint: 'One Repeat 6 block with Move Forward inside does the whole pier!',
      toolbox: ['move_forward', 'repeat'],
      maxBlocks: 3,
      passMarks: 60,
      stage: {
        cols: 7,
        rows: 3,
        start: { x: 0, y: 1, dir: 1 },
        goal: { x: 6, y: 1 },
        stars: [
          { x: 2, y: 1 },
          { x: 4, y: 1 },
        ],
      },
      rubric: [
        { id: 'r7_goal', label: 'Reach the end flag', maxMarks: 40, type: 'reach_goal' },
        { id: 'r7_stars', label: 'Collect both stars', maxMarks: 20, type: 'collect_all_stars' },
        {
          id: 'r7_rep',
          label: 'Use a Repeat loop',
          maxMarks: 20,
          type: 'use_block_type',
          requiredBlockType: 'repeat',
        },
        {
          id: 'r7_budget',
          label: 'Compact code (3 blocks or fewer)',
          maxMarks: 20,
          type: 'block_budget',
          maxBlocks: 3,
        },
      ],
    },
  },
  {
    id: 8,
    chapter: 2,
    chapterTitle: 'Loops & Patterns',
    title: 'Square Dance',
    concept: 'Multi-Step Loops',
    estimatedMinutes: 6,
    lesson: {
      headline: 'A Repeat loop can hold multiple blocks to trace a full shape.',
      explanation:
        'A square has 4 identical sides and 4 identical corners. If you teach Pip how to walk one side and turn right, repeating it 4 times makes Pip trace the entire square!',
      tip: 'Put Paint, Move, Move, Turn Right inside Repeat 4 to stamp all 4 corners!',
      newBlocks: [],
      exampleBlocks: [
        exBlock('ex8_1', 'repeat', {
          count: 4,
          children: [
            exBlock('ex8_2', 'move_forward'),
            exBlock('ex8_3', 'move_forward'),
            exBlock('ex8_4', 'turn_right'),
          ],
        }),
      ],
    },
    exercise: {
      title: 'Four-Corner Stamp',
      prompt: 'Paint all 4 corners of the square and collect every star in one Repeat 4 loop.',
      hint: 'Inside Repeat 4: Paint Tile -> Move Forward -> Move Forward -> Turn Right.',
      toolbox: ['move_forward', 'turn_right', 'paint_tile', 'repeat'],
      maxBlocks: 5,
      stage: {
        cols: 5,
        rows: 5,
        start: { x: 1, y: 1, dir: 1 },
        goal: { x: 1, y: 1 },
        stars: [
          { x: 3, y: 1 },
          { x: 3, y: 3 },
          { x: 1, y: 3 },
        ],
        paintTargets: [
          { x: 1, y: 1 },
          { x: 3, y: 1 },
          { x: 3, y: 3 },
          { x: 1, y: 3 },
        ],
        walls: [{ x: 2, y: 2 }],
      },
      criteria: {
        mustReachGoal: true,
        minStars: 3,
        mustPaintAllTargets: true,
        requiredBlockTypes: ['repeat'],
      },
    },
    test: {
      title: 'Test 8: Courtyard Patrol',
      storyContext:
        'Pip is patrolling a square courtyard around a fountain to check every corner star.',
      prompt:
        'Collect all 3 stars around the fountain and return to the start flag using a Repeat loop (5 blocks or fewer).',
      hint: 'Repeat 4 { Move Forward, Move Forward, Turn Right } takes 4 blocks!',
      toolbox: ['move_forward', 'turn_right', 'turn_left', 'repeat'],
      maxBlocks: 5,
      passMarks: 60,
      stage: {
        cols: 5,
        rows: 5,
        start: { x: 1, y: 1, dir: 1 },
        goal: { x: 1, y: 1 },
        stars: [
          { x: 3, y: 1 },
          { x: 3, y: 3 },
          { x: 1, y: 3 },
        ],
        walls: [{ x: 2, y: 2 }],
      },
      rubric: [
        { id: 'r8_stars', label: 'Collect all 3 corner stars', maxMarks: 40, type: 'collect_all_stars' },
        { id: 'r8_goal', label: 'Return to the start flag', maxMarks: 20, type: 'reach_goal' },
        {
          id: 'r8_rep',
          label: 'Use Repeat loop',
          maxMarks: 20,
          type: 'use_block_type',
          requiredBlockType: 'repeat',
        },
        {
          id: 'r8_budget',
          label: 'Clean code (5 blocks or fewer)',
          maxMarks: 20,
          type: 'block_budget',
          maxBlocks: 5,
        },
      ],
    },
  },
  {
    id: 9,
    chapter: 2,
    chapterTitle: 'Loops & Patterns',
    title: 'Staircase Climber',
    concept: 'Repeating Stair Patterns',
    estimatedMinutes: 7,
    lesson: {
      headline: 'Staircases look tricky until you spot the tiny 4-block pattern that repeats!',
      explanation:
        'To climb one step up-and-right: Move Forward, Turn Left, Move Forward, Turn Right. Once Pip finishes one step, Pip is facing East again—ready to repeat the exact same pattern!',
      tip: 'Always check which direction Pip faces at the end of one loop cycle.',
      newBlocks: [],
      exampleBlocks: [
        exBlock('ex9_1', 'repeat', {
          count: 3,
          children: [
            exBlock('ex9_2', 'move_forward'),
            exBlock('ex9_3', 'turn_left'),
            exBlock('ex9_4', 'move_forward'),
            exBlock('ex9_5', 'turn_right'),
          ],
        }),
      ],
    },
    exercise: {
      title: 'Three-Step Climb',
      prompt: 'Climb the 3 stairs to collect both stars and reach the flag at the top.',
      hint: 'Repeat 3 { Move Forward, Turn Left, Move Forward, Turn Right }.',
      toolbox: ['move_forward', 'turn_left', 'turn_right', 'repeat'],
      maxBlocks: 5,
      stage: {
        cols: 5,
        rows: 5,
        start: { x: 0, y: 4, dir: 1 },
        goal: { x: 3, y: 1 },
        stars: [
          { x: 1, y: 3 },
          { x: 2, y: 2 },
        ],
        walls: [
          { x: 0, y: 3 },
          { x: 1, y: 2 },
          { x: 2, y: 1 },
        ],
      },
      criteria: {
        mustReachGoal: true,
        minStars: 2,
        requiredBlockTypes: ['repeat'],
      },
    },
    test: {
      title: 'Test 9: Mountain Steps',
      storyContext:
        'A winding 4-step stone staircase leads up to the mountain lookout flag.',
      prompt:
        'Climb all 4 steps, collect every star, and reach the summit flag in 6 blocks or fewer.',
      hint: 'Repeat 4 { Move Forward, Turn Left, Move Forward, Turn Right } uses just 5 blocks.',
      toolbox: ['move_forward', 'turn_left', 'turn_right', 'repeat'],
      maxBlocks: 6,
      passMarks: 60,
      stage: {
        cols: 6,
        rows: 6,
        start: { x: 0, y: 5, dir: 1 },
        goal: { x: 4, y: 1 },
        stars: [
          { x: 1, y: 4 },
          { x: 2, y: 3 },
          { x: 3, y: 2 },
        ],
        walls: [
          { x: 0, y: 4 },
          { x: 1, y: 3 },
          { x: 2, y: 2 },
          { x: 3, y: 1 },
        ],
      },
      rubric: [
        { id: 'r9_goal', label: 'Reach the summit flag', maxMarks: 40, type: 'reach_goal' },
        { id: 'r9_stars', label: 'Collect all 3 stars', maxMarks: 25, type: 'collect_all_stars' },
        {
          id: 'r9_rep',
          label: 'Use Repeat loop',
          maxMarks: 15,
          type: 'use_block_type',
          requiredBlockType: 'repeat',
        },
        {
          id: 'r9_budget',
          label: 'Clean code (6 blocks or fewer)',
          maxMarks: 20,
          type: 'block_budget',
          maxBlocks: 6,
        },
      ],
    },
  },
  {
    id: 10,
    chapter: 2,
    chapterTitle: 'Loops & Patterns',
    title: 'Rainbow Painter',
    concept: 'Loops with Actions',
    estimatedMinutes: 6,
    lesson: {
      headline: 'Loops are great for painting whole rows of tiles at once.',
      explanation:
        'Whenever you need to repeat an action like painting and stepping forward, place both blocks inside a Repeat loop. One small loop can decorate an entire hallway!',
      tip: 'Put Paint Tile BEFORE Move Forward if the starting square needs paint too.',
      newBlocks: [],
      exampleBlocks: [
        exBlock('ex10_1', 'repeat', {
          count: 4,
          children: [
            exBlock('ex10_2', 'paint_tile', { color: 'emerald' }),
            exBlock('ex10_3', 'move_forward'),
          ],
        }),
      ],
    },
    exercise: {
      title: 'Paint the Studio Hallway',
      prompt: 'Paint all 4 marked tiles and step onto the flag using 3 blocks.',
      hint: 'Repeat 4 { Paint Tile, Move Forward }.',
      toolbox: ['move_forward', 'paint_tile', 'repeat'],
      maxBlocks: 3,
      stage: {
        cols: 6,
        rows: 3,
        start: { x: 0, y: 1, dir: 1 },
        goal: { x: 4, y: 1 },
        paintTargets: [
          { x: 0, y: 1 },
          { x: 1, y: 1 },
          { x: 2, y: 1 },
          { x: 3, y: 1 },
        ],
      },
      criteria: {
        mustReachGoal: true,
        mustPaintAllTargets: true,
        requiredBlockTypes: ['repeat'],
      },
    },
    test: {
      title: 'Test 10: Mosaic Runway',
      storyContext:
        'Before the parade starts, Pip needs to paint a 5-tile bright runway to the stage flag.',
      prompt:
        'Paint all 5 target tiles, gather the stars, and reach the flag in 4 blocks or fewer.',
      hint: 'Repeat 5 { Paint Tile, Move Forward } uses only 3 blocks!',
      toolbox: ['move_forward', 'paint_tile', 'repeat'],
      maxBlocks: 4,
      passMarks: 60,
      stage: {
        cols: 7,
        rows: 3,
        start: { x: 0, y: 1, dir: 1 },
        goal: { x: 5, y: 1 },
        stars: [
          { x: 2, y: 1 },
          { x: 4, y: 1 },
        ],
        paintTargets: [
          { x: 0, y: 1 },
          { x: 1, y: 1 },
          { x: 2, y: 1 },
          { x: 3, y: 1 },
          { x: 4, y: 1 },
        ],
      },
      rubric: [
        { id: 'r10_paint', label: 'Paint all 5 runway tiles', maxMarks: 40, type: 'paint_targets' },
        { id: 'r10_goal', label: 'Reach the stage flag', maxMarks: 20, type: 'reach_goal' },
        {
          id: 'r10_rep',
          label: 'Use Repeat loop',
          maxMarks: 20,
          type: 'use_block_type',
          requiredBlockType: 'repeat',
        },
        {
          id: 'r10_budget',
          label: 'Clean code (4 blocks or fewer)',
          maxMarks: 20,
          type: 'block_budget',
          maxBlocks: 4,
        },
      ],
    },
  },
  {
    id: 11,
    chapter: 2,
    chapterTitle: 'Loops & Patterns',
    title: 'Courtyard Loops',
    concept: 'Chaining Multiple Loops',
    estimatedMinutes: 6,
    lesson: {
      headline: 'You can stack two or more Repeat loops one after another.',
      explanation:
        'When a path has two long straight legs separated by a turn, use one Repeat loop for the first leg, a Turn block at the corner, and a second Repeat loop for the next leg!',
      tip: 'Think in legs: Leg 1 loop -> Turn -> Leg 2 loop.',
      newBlocks: [],
      exampleBlocks: [
        exBlock('ex11_1', 'repeat', {
          count: 4,
          children: [exBlock('ex11_2', 'move_forward')],
        }),
        exBlock('ex11_3', 'turn_left'),
        exBlock('ex11_4', 'repeat', {
          count: 4,
          children: [exBlock('ex11_5', 'move_forward')],
        }),
      ],
    },
    exercise: {
      title: 'Two-Leg Delivery',
      prompt: 'Travel 4 steps East, turn left, and travel 4 steps North to the flag.',
      hint: 'Use two Repeat 4 loops with a Turn Left block between them.',
      toolbox: ['move_forward', 'turn_left', 'turn_right', 'repeat'],
      maxBlocks: 5,
      stage: {
        cols: 6,
        rows: 5,
        start: { x: 0, y: 4, dir: 1 },
        goal: { x: 4, y: 0 },
        walls: [
          { x: 2, y: 2 },
          { x: 3, y: 3 },
        ],
      },
      criteria: {
        mustReachGoal: true,
        requiredBlockTypes: ['repeat'],
        maxBlocks: 6,
      },
    },
    test: {
      title: 'Test 11: U-Turn Express',
      storyContext:
        'Pip has to zip around the outer edge of a big garden block to pick up two corner stars.',
      prompt:
        'Reach the bottom-left flag and collect both corner stars using Repeat loops (9 blocks or fewer).',
      hint: 'Repeat 5 Move -> Turn Right -> Repeat 5 Move -> Turn Right -> Repeat 5 Move!',
      toolbox: ['move_forward', 'turn_left', 'turn_right', 'repeat'],
      maxBlocks: 9,
      passMarks: 60,
      stage: {
        cols: 6,
        rows: 6,
        start: { x: 0, y: 0, dir: 1 },
        goal: { x: 0, y: 5 },
        stars: [
          { x: 5, y: 0 },
          { x: 5, y: 5 },
        ],
        walls: [
          { x: 2, y: 2 },
          { x: 3, y: 2 },
          { x: 2, y: 3 },
          { x: 3, y: 3 },
        ],
      },
      rubric: [
        { id: 'r11_goal', label: 'Reach the bottom-left flag', maxMarks: 40, type: 'reach_goal' },
        { id: 'r11_stars', label: 'Collect both corner stars', maxMarks: 20, type: 'collect_all_stars' },
        {
          id: 'r11_rep',
          label: 'Use Repeat loops',
          maxMarks: 20,
          type: 'use_block_type',
          requiredBlockType: 'repeat',
        },
        {
          id: 'r11_budget',
          label: 'Clean code (9 blocks or fewer)',
          maxMarks: 20,
          type: 'block_budget',
          maxBlocks: 9,
        },
      ],
    },
  },
  {
    id: 12,
    chapter: 2,
    chapterTitle: 'Loops & Patterns',
    title: 'Loop Mastery Maze',
    concept: 'Chapter 2 Review',
    estimatedMinutes: 7,
    lesson: {
      headline: 'Loops work with Jump Over too—leap across stepping stones in seconds!',
      explanation:
        'Any action block can go inside a Repeat loop, including Jump Over! Let’s celebrate the end of Chapter 2 by leaping across a flooded walkway with loops.',
      tip: 'Each Jump Over lands 2 tiles ahead, so count how many jumps reach the dry corner.',
      newBlocks: [],
      exampleBlocks: [
        exBlock('ex12_1', 'repeat', {
          count: 2,
          children: [exBlock('ex12_2', 'jump')],
        }),
      ],
    },
    exercise: {
      title: 'Stepping Stone Leap',
      prompt: 'Jump both puddles using a loop, turn left, and loop up to the flag.',
      hint: 'Repeat 2 { Jump Over }, Turn Left, Repeat 4 { Move Forward }.',
      toolbox: ['move_forward', 'turn_left', 'jump', 'repeat'],
      maxBlocks: 6,
      stage: {
        cols: 6,
        rows: 6,
        start: { x: 0, y: 5, dir: 1 },
        goal: { x: 4, y: 1 },
        puddles: [
          { x: 1, y: 5 },
          { x: 3, y: 5 },
        ],
      },
      criteria: {
        mustReachGoal: true,
        requiredBlockTypes: ['repeat', 'jump'],
      },
    },
    test: {
      title: 'Test 12: Chapter 2 Mastery Challenge',
      storyContext:
        'Three puddles sit along the bridge to the Loop Builder trophy. Leap them all in a single loop!',
      prompt:
        'Collect both stars and reach the flag across 3 puddles using 3 blocks or fewer.',
      hint: 'One Repeat 3 block with Jump Over inside clears all 3 puddles in just 2 blocks!',
      toolbox: ['move_forward', 'jump', 'repeat'],
      maxBlocks: 3,
      passMarks: 60,
      stage: {
        cols: 7,
        rows: 5,
        start: { x: 0, y: 2, dir: 1 },
        goal: { x: 6, y: 2 },
        puddles: [
          { x: 1, y: 2 },
          { x: 3, y: 2 },
          { x: 5, y: 2 },
        ],
        stars: [
          { x: 2, y: 2 },
          { x: 4, y: 2 },
        ],
      },
      rubric: [
        { id: 'r12_goal', label: 'Cross the bridge to the flag', maxMarks: 40, type: 'reach_goal' },
        { id: 'r12_stars', label: 'Collect both stars', maxMarks: 20, type: 'collect_all_stars' },
        {
          id: 'r12_rep',
          label: 'Use Repeat loop',
          maxMarks: 20,
          type: 'use_block_type',
          requiredBlockType: 'repeat',
        },
        {
          id: 'r12_budget',
          label: 'Compact code (3 blocks or fewer)',
          maxMarks: 20,
          type: 'block_budget',
          maxBlocks: 3,
        },
      ],
    },
  },

  // =========================================================================
  // CHAPTER 3: CONDITIONS & SMART SENSING (Sessions 13 - 18)
  // =========================================================================
  {
    id: 13,
    chapter: 3,
    chapterTitle: 'Conditions & Smart Sensing',
    title: 'Look Ahead',
    concept: 'If Wall Ahead',
    estimatedMinutes: 6,
    lesson: {
      headline: 'Condition blocks let Pip check what is ahead before deciding what to do.',
      explanation:
        'Smart robots do not bump into walls! An If Wall Ahead block checks the tile right in front of Pip. Only if a wall or edge is blocking the way will Pip run the blocks tucked inside.',
      tip: 'Put If Wall Ahead -> Turn Left inside a Repeat loop so Pip turns automatically at walls.',
      newBlocks: [
        {
          type: 'if_obstacle_ahead',
          summary: 'Runs inside blocks only when a wall, puddle, or edge is directly ahead.',
        },
      ],
      exampleBlocks: [
        exBlock('ex13_1', 'repeat', {
          count: 3,
          children: [
            exBlock('ex13_2', 'if_obstacle_ahead', {
              children: [exBlock('ex13_3', 'turn_left')],
            }),
            exBlock('ex13_4', 'move_forward'),
          ],
        }),
      ],
    },
    exercise: {
      title: 'Sense the Boulder',
      prompt: 'Walk East and turn North automatically when Pip senses the boulder wall.',
      hint: 'Repeat 3 { If Wall Ahead { Turn Left }, Move Forward }.',
      toolbox: ['move_forward', 'turn_left', 'repeat', 'if_obstacle_ahead'],
      maxBlocks: 5,
      stage: {
        cols: 5,
        rows: 5,
        start: { x: 1, y: 3, dir: 1 },
        goal: { x: 3, y: 2 },
        walls: [{ x: 4, y: 3 }],
      },
      criteria: {
        mustReachGoal: true,
        requiredBlockTypes: ['if_obstacle_ahead'],
      },
    },
    test: {
      title: 'Test 13: Wall Sensor Bot',
      storyContext:
        'Pip is testing a brand-new front sensor that detects rock walls before bumping.',
      prompt:
        'Use If Wall Ahead inside a Repeat 5 loop so Pip turns left at the rock wall and reaches the flag.',
      hint: 'Repeat 5 { If Wall Ahead { Turn Left }, Move Forward }.',
      toolbox: ['move_forward', 'turn_left', 'turn_right', 'repeat', 'if_obstacle_ahead'],
      maxBlocks: 5,
      passMarks: 60,
      stage: {
        cols: 5,
        rows: 5,
        start: { x: 0, y: 3, dir: 1 },
        goal: { x: 3, y: 1 },
        walls: [{ x: 4, y: 3 }],
      },
      rubric: [
        { id: 'r13_goal', label: 'Reach the flag safely', maxMarks: 45, type: 'reach_goal' },
        {
          id: 'r13_if',
          label: 'Use If Wall Ahead',
          maxMarks: 35,
          type: 'use_block_type',
          requiredBlockType: 'if_obstacle_ahead',
        },
        {
          id: 'r13_budget',
          label: 'Clean code (5 blocks or fewer)',
          maxMarks: 20,
          type: 'block_budget',
          maxBlocks: 5,
        },
      ],
    },
  },
  {
    id: 14,
    chapter: 3,
    chapterTitle: 'Conditions & Smart Sensing',
    title: 'Safe Path Walker',
    concept: 'If Path Clear',
    estimatedMinutes: 6,
    lesson: {
      headline: 'Check that the way is clear before taking a step forward.',
      explanation:
        'The If Path Clear block is the opposite of If Wall Ahead. If you put Move Forward inside If Path Clear, Pip can loop safely and stop right before a wall without crashing!',
      tip: 'Use If Path Clear whenever you want Pip to walk until it reaches a barrier.',
      newBlocks: [
        {
          type: 'if_path_clear',
          summary: 'Runs inside blocks only when the tile directly ahead is open.',
        },
      ],
      exampleBlocks: [
        exBlock('ex14_1', 'repeat', {
          count: 4,
          children: [
            exBlock('ex14_2', 'if_path_clear', {
              children: [exBlock('ex14_3', 'move_forward')],
            }),
          ],
        }),
      ],
    },
    exercise: {
      title: 'Stop Before the Rock',
      prompt: 'Use Repeat 4 and If Path Clear so Pip stops cleanly on the flag without hitting the wall.',
      hint: 'Repeat 4 { If Path Clear { Move Forward } }.',
      toolbox: ['move_forward', 'repeat', 'if_path_clear'],
      maxBlocks: 4,
      stage: {
        cols: 5,
        rows: 5,
        start: { x: 0, y: 2, dir: 1 },
        goal: { x: 2, y: 2 },
        walls: [{ x: 3, y: 2 }],
      },
      criteria: {
        mustReachGoal: true,
        requiredBlockTypes: ['if_path_clear'],
      },
    },
    test: {
      title: 'Test 14: Safe Stopper',
      storyContext:
        'Your Repeat loop is stuck at 6 repeats, but the wall is closer than 6 steps! Guard each step with If Path Clear.',
      prompt:
        'Use If Path Clear inside a Repeat loop so Pip stops safely on the flag before the rock wall.',
      hint: 'Repeat 6 { If Path Clear { Move Forward } } stops gently at the wall!',
      toolbox: ['move_forward', 'repeat', 'if_path_clear'],
      maxBlocks: 4,
      passMarks: 60,
      stage: {
        cols: 6,
        rows: 3,
        start: { x: 0, y: 1, dir: 1 },
        goal: { x: 3, y: 1 },
        walls: [{ x: 4, y: 1 }],
      },
      rubric: [
        { id: 'r14_goal', label: 'Stop safely on the flag', maxMarks: 45, type: 'reach_goal' },
        {
          id: 'r14_if',
          label: 'Use If Path Clear',
          maxMarks: 35,
          type: 'use_block_type',
          requiredBlockType: 'if_path_clear',
        },
        {
          id: 'r14_budget',
          label: 'Clean code (4 blocks or fewer)',
          maxMarks: 20,
          type: 'block_budget',
          maxBlocks: 4,
        },
      ],
    },
  },
  {
    id: 15,
    chapter: 3,
    chapterTitle: 'Conditions & Smart Sensing',
    title: 'Gem Detector',
    concept: 'Sensing Tiles Underfoot',
    estimatedMinutes: 6,
    lesson: {
      headline: 'Pip can check what is underneath its wheels right now!',
      explanation:
        'With If On Gem, Pip inspects the tile it is standing on. You can walk a whole corridor in a loop and paint ONLY the special gem spots!',
      tip: 'Put Move Forward and If On Gem { Paint Tile } inside a Repeat loop.',
      newBlocks: [
        {
          type: 'if_on_gem',
          summary: 'Runs inside blocks only when Pip is standing on a gem tile.',
        },
      ],
      exampleBlocks: [
        exBlock('ex15_1', 'repeat', {
          count: 5,
          children: [
            exBlock('ex15_2', 'move_forward'),
            exBlock('ex15_3', 'if_on_gem', {
              children: [exBlock('ex15_4', 'paint_tile', { color: 'emerald' })],
            }),
          ],
        }),
      ],
    },
    exercise: {
      title: 'Mark Only the Gems',
      prompt: 'Walk to the flag and paint ONLY the 2 dashed gem tiles using If On Gem.',
      hint: 'Repeat 5 { Move Forward, If On Gem { Paint Tile } }.',
      toolbox: ['move_forward', 'paint_tile', 'repeat', 'if_on_gem'],
      maxBlocks: 5,
      stage: {
        cols: 6,
        rows: 3,
        start: { x: 0, y: 1, dir: 1 },
        goal: { x: 5, y: 1 },
        gems: [
          { x: 2, y: 1 },
          { x: 4, y: 1 },
        ],
        paintTargets: [
          { x: 2, y: 1 },
          { x: 4, y: 1 },
        ],
      },
      criteria: {
        mustReachGoal: true,
        mustPaintAllTargets: true,
        requiredBlockTypes: ['if_on_gem'],
      },
    },
    test: {
      title: 'Test 15: Treasure Marker',
      storyContext:
        'Three sparkling gems are hidden along a dark tunnel. Paint a marker on each gem spot!',
      prompt:
        'Walk to the exit flag and paint all 3 gem locations using If On Gem (5 blocks or fewer).',
      hint: 'Repeat 5 { Move Forward, If On Gem { Paint Tile } }.',
      toolbox: ['move_forward', 'paint_tile', 'repeat', 'if_on_gem'],
      maxBlocks: 5,
      passMarks: 60,
      stage: {
        cols: 6,
        rows: 3,
        start: { x: 0, y: 1, dir: 1 },
        goal: { x: 5, y: 1 },
        gems: [
          { x: 1, y: 1 },
          { x: 3, y: 1 },
          { x: 4, y: 1 },
        ],
        paintTargets: [
          { x: 1, y: 1 },
          { x: 3, y: 1 },
          { x: 4, y: 1 },
        ],
      },
      rubric: [
        { id: 'r15_paint', label: 'Paint all 3 gem spots', maxMarks: 40, type: 'paint_targets' },
        { id: 'r15_goal', label: 'Reach the exit flag', maxMarks: 20, type: 'reach_goal' },
        {
          id: 'r15_if',
          label: 'Use If On Gem',
          maxMarks: 20,
          type: 'use_block_type',
          requiredBlockType: 'if_on_gem',
        },
        {
          id: 'r15_budget',
          label: 'Clean code (5 blocks or fewer)',
          maxMarks: 20,
          type: 'block_budget',
          maxBlocks: 5,
        },
      ],
    },
  },
  {
    id: 16,
    chapter: 3,
    chapterTitle: 'Conditions & Smart Sensing',
    title: 'If-Else Fork',
    concept: 'If / Else Branching',
    estimatedMinutes: 7,
    lesson: {
      headline: 'An If / Else block picks between two choices—walk forward OR turn!',
      explanation:
        'Sometimes you want Pip to do one thing when the road is open, and a different thing when it is blocked. If Path Clear / Else runs the top slot if clear, or the Else slot if blocked!',
      tip: 'Put Move Forward in the IF slot and Turn Left (or Turn Right) in the ELSE slot.',
      newBlocks: [
        {
          type: 'if_else_path',
          summary: 'Runs IF blocks when path ahead is open, otherwise runs ELSE blocks.',
        },
      ],
      exampleBlocks: [
        exBlock('ex16_1', 'repeat', {
          count: 5,
          children: [
            exBlock('ex16_2', 'if_else_path', {
              children: [exBlock('ex16_3', 'move_forward')],
              elseChildren: [exBlock('ex16_4', 'turn_left')],
            }),
          ],
        }),
      ],
    },
    exercise: {
      title: 'Two-Choice Corner',
      prompt: 'Use Repeat 5 with If Path Clear / Else so Pip walks forward or turns left.',
      hint: 'Repeat 5 { If Path Clear { Move Forward } Else { Turn Left } }.',
      toolbox: ['move_forward', 'turn_left', 'turn_right', 'repeat', 'if_else_path'],
      maxBlocks: 5,
      stage: {
        cols: 5,
        rows: 5,
        start: { x: 0, y: 4, dir: 1 },
        goal: { x: 2, y: 2 },
        walls: [{ x: 3, y: 4 }],
      },
      criteria: {
        mustReachGoal: true,
        requiredBlockTypes: ['if_else_path'],
      },
    },
    test: {
      title: 'Test 16: Smart Turn Navigator',
      storyContext:
        'Guide Pip down a corridor that turns right at a boulder using a single smart If / Else brain.',
      prompt:
        'Reach the flag using Repeat 7 and If Path Clear / Else (5 blocks or fewer).',
      hint: 'Repeat 7 { If Path Clear { Move Forward } Else { Turn Right } }.',
      toolbox: ['move_forward', 'turn_left', 'turn_right', 'repeat', 'if_else_path'],
      maxBlocks: 5,
      passMarks: 60,
      stage: {
        cols: 5,
        rows: 5,
        start: { x: 0, y: 0, dir: 1 },
        goal: { x: 3, y: 3 },
        walls: [{ x: 4, y: 0 }],
      },
      rubric: [
        { id: 'r16_goal', label: 'Reach the flag', maxMarks: 45, type: 'reach_goal' },
        {
          id: 'r16_if',
          label: 'Use If Path Clear / Else',
          maxMarks: 35,
          type: 'use_block_type',
          requiredBlockType: 'if_else_path',
        },
        {
          id: 'r16_budget',
          label: 'Clean code (5 blocks or fewer)',
          maxMarks: 20,
          type: 'block_budget',
          maxBlocks: 5,
        },
      ],
    },
  },
  {
    id: 17,
    chapter: 3,
    chapterTitle: 'Conditions & Smart Sensing',
    title: 'Hazard Patrol',
    concept: 'Multi-Turn Navigation',
    estimatedMinutes: 7,
    lesson: {
      headline: 'One tiny If / Else loop can steer around two corners in a row!',
      explanation:
        'Because your If Path Clear / Else block checks on every step, Pip can bounce cleanly off multiple walls along a winding maze without you having to count every tile.',
      tip: 'Just increase the Repeat count enough for Pip to finish all turns!',
      newBlocks: [],
      exampleBlocks: [
        exBlock('ex17_1', 'repeat', {
          count: 9,
          children: [
            exBlock('ex17_2', 'if_else_path', {
              children: [exBlock('ex17_3', 'move_forward')],
              elseChildren: [exBlock('ex17_4', 'turn_left')],
            }),
          ],
        }),
      ],
    },
    exercise: {
      title: 'Bounce Around Two Walls',
      prompt: 'Steer around two corners using Repeat 9 and If Path Clear / Else.',
      hint: 'Repeat 9 { If Path Clear { Move Forward } Else { Turn Left } }.',
      toolbox: ['move_forward', 'turn_left', 'turn_right', 'repeat', 'if_else_path'],
      maxBlocks: 5,
      stage: {
        cols: 6,
        rows: 6,
        start: { x: 0, y: 5, dir: 1 },
        goal: { x: 1, y: 3 },
        walls: [
          { x: 4, y: 5 },
          { x: 3, y: 2 },
        ],
      },
      criteria: {
        mustReachGoal: true,
        requiredBlockTypes: ['if_else_path'],
      },
    },
    test: {
      title: 'Test 17: Lighthouse Patrol',
      storyContext:
        'Two bright stars sit along a zigzag cliff path. Let Pip’s smart logic steer both corners!',
      prompt:
        'Collect both stars and reach the lighthouse flag using If Path Clear / Else (5 blocks or fewer).',
      hint: 'Repeat 11 { If Path Clear { Move Forward } Else { Turn Right } }.',
      toolbox: ['move_forward', 'turn_left', 'turn_right', 'repeat', 'if_else_path'],
      maxBlocks: 5,
      passMarks: 60,
      stage: {
        cols: 6,
        rows: 6,
        start: { x: 0, y: 0, dir: 1 },
        goal: { x: 2, y: 3 },
        stars: [
          { x: 4, y: 0 },
          { x: 4, y: 3 },
        ],
        walls: [
          { x: 5, y: 0 },
          { x: 4, y: 4 },
        ],
      },
      rubric: [
        { id: 'r17_goal', label: 'Reach the lighthouse flag', maxMarks: 40, type: 'reach_goal' },
        { id: 'r17_stars', label: 'Collect both stars', maxMarks: 20, type: 'collect_all_stars' },
        {
          id: 'r17_if',
          label: 'Use If Path Clear / Else',
          maxMarks: 20,
          type: 'use_block_type',
          requiredBlockType: 'if_else_path',
        },
        {
          id: 'r17_budget',
          label: 'Clean code (5 blocks or fewer)',
          maxMarks: 20,
          type: 'block_budget',
          maxBlocks: 5,
        },
      ],
    },
  },
  {
    id: 18,
    chapter: 3,
    chapterTitle: 'Conditions & Smart Sensing',
    title: 'Smart Explorer Trial',
    concept: 'Chapter 3 Review',
    estimatedMinutes: 7,
    lesson: {
      headline: 'Combine two conditions inside one loop: sense gems AND sense walls!',
      explanation:
        'Pip can think about two things at once! Inside a Repeat loop, first check If On Gem to paint the gem spot, then use If Path Clear / Else to decide whether to step or turn.',
      tip: 'Order matters: check the tile you are standing on first, then move!',
      newBlocks: [],
      exampleBlocks: [
        exBlock('ex18_1', 'repeat', {
          count: 7,
          children: [
            exBlock('ex18_2', 'if_on_gem', {
              children: [exBlock('ex18_3', 'paint_tile', { color: 'sky' })],
            }),
            exBlock('ex18_4', 'if_else_path', {
              children: [exBlock('ex18_5', 'move_forward')],
              elseChildren: [exBlock('ex18_6', 'turn_left')],
            }),
          ],
        }),
      ],
    },
    exercise: {
      title: 'Smart Gem & Wall Robot',
      prompt: 'Paint both gem spots and turn North at the wall to reach the flag.',
      hint: 'Repeat 7 { If On Gem { Paint Tile }, If Path Clear { Move Forward } Else { Turn Left } }.',
      toolbox: ['move_forward', 'turn_left', 'paint_tile', 'repeat', 'if_on_gem', 'if_else_path'],
      maxBlocks: 7,
      stage: {
        cols: 6,
        rows: 5,
        start: { x: 0, y: 2, dir: 1 },
        goal: { x: 4, y: 0 },
        gems: [
          { x: 2, y: 2 },
          { x: 4, y: 2 },
        ],
        paintTargets: [
          { x: 2, y: 2 },
          { x: 4, y: 2 },
        ],
        walls: [{ x: 5, y: 2 }],
      },
      criteria: {
        mustReachGoal: true,
        mustPaintAllTargets: true,
        requiredBlockTypes: ['if_on_gem', 'if_else_path'],
      },
    },
    test: {
      title: 'Test 18: Chapter 3 Mastery Challenge',
      storyContext:
        'Pass this final Logic Navigator mission to earn your Chapter 3 Certificate!',
      prompt:
        'Paint both gem targets, turn at the wall, and reach the top flag in 7 blocks or fewer.',
      hint: 'Repeat 8 { If On Gem { Paint Tile }, If Path Clear { Move Forward } Else { Turn Left } }.',
      toolbox: ['move_forward', 'turn_left', 'paint_tile', 'repeat', 'if_on_gem', 'if_else_path'],
      maxBlocks: 7,
      passMarks: 60,
      stage: {
        cols: 6,
        rows: 5,
        start: { x: 0, y: 4, dir: 1 },
        goal: { x: 4, y: 1 },
        gems: [
          { x: 2, y: 4 },
          { x: 4, y: 4 },
        ],
        paintTargets: [
          { x: 2, y: 4 },
          { x: 4, y: 4 },
        ],
        walls: [{ x: 5, y: 4 }],
      },
      rubric: [
        { id: 'r18_goal', label: 'Reach the top flag', maxMarks: 35, type: 'reach_goal' },
        { id: 'r18_paint', label: 'Paint both gem spots', maxMarks: 25, type: 'paint_targets' },
        {
          id: 'r18_gem',
          label: 'Use If On Gem logic',
          maxMarks: 20,
          type: 'use_block_type',
          requiredBlockType: 'if_on_gem',
        },
        {
          id: 'r18_budget',
          label: 'Clean code (7 blocks or fewer)',
          maxMarks: 20,
          type: 'block_budget',
          maxBlocks: 7,
        },
      ],
    },
  },

  // =========================================================================
  // CHAPTER 4: VARIABLES & COUNTING (Sessions 19 - 24)
  // =========================================================================
  {
    id: 19,
    chapter: 4,
    chapterTitle: 'Variables & Counting',
    title: 'Score Counter',
    concept: 'Variables & Adding Points',
    estimatedMinutes: 6,
    lesson: {
      headline: 'A variable is like a labeled jar that remembers a number for your program.',
      explanation:
        'Video games use a score variable to track points! Start by setting score to 0 with Set Variable, then use Change Variable (+10) whenever Pip steps on a gem.',
      tip: 'Watch the live Variables panel on the stage update in real time!',
      newBlocks: [
        { type: 'set_var', summary: 'Gives a variable (score, steps, energy) a starting number.' },
        { type: 'change_var', summary: 'Adds, subtracts, or doubles the number inside a variable.' },
      ],
      exampleBlocks: [
        exBlock('ex19_1', 'set_var', { varName: 'score', varValue: 0 }),
        exBlock('ex19_2', 'repeat', {
          count: 4,
          children: [
            exBlock('ex19_3', 'move_forward'),
            exBlock('ex19_4', 'if_on_gem', {
              children: [
                exBlock('ex19_5', 'change_var', {
                  varName: 'score',
                  varValue: 10,
                  changeMode: 'add',
                }),
              ],
            }),
          ],
        }),
      ],
    },
    exercise: {
      title: 'Gem Points Tracker',
      prompt: 'Start score at 0, add +10 for each of the 3 gems, and reach the flag with score = 30.',
      hint: 'Set score = 0, then Repeat 4 { Move Forward, If On Gem { Change score +10 } }.',
      toolbox: ['move_forward', 'repeat', 'if_on_gem', 'set_var', 'change_var'],
      maxBlocks: 7,
      stage: {
        cols: 5,
        rows: 3,
        start: { x: 0, y: 1, dir: 1 },
        goal: { x: 4, y: 1 },
        gems: [
          { x: 1, y: 1 },
          { x: 2, y: 1 },
          { x: 3, y: 1 },
        ],
      },
      criteria: {
        mustReachGoal: true,
        exactVar: { name: 'score', value: 30 },
      },
    },
    test: {
      title: 'Test 19: Arcade Scorer',
      storyContext:
        'Build an arcade score counter! Each of the 3 gems on this track is worth 10 points.',
      prompt:
        'Reach the flag with score = 30 and make Pip announce "Score: {score}".',
      hint: 'Set score = 0 -> Repeat 5 { Move Forward, If On Gem { Change score +10 } } -> Say "Score: {score}".',
      toolbox: ['move_forward', 'say', 'repeat', 'if_on_gem', 'set_var', 'change_var'],
      maxBlocks: 7,
      passMarks: 60,
      stage: {
        cols: 6,
        rows: 3,
        start: { x: 0, y: 1, dir: 1 },
        goal: { x: 5, y: 1 },
        gems: [
          { x: 1, y: 1 },
          { x: 3, y: 1 },
          { x: 4, y: 1 },
        ],
      },
      rubric: [
        { id: 'r19_goal', label: 'Reach the arcade flag', maxMarks: 30, type: 'reach_goal' },
        {
          id: 'r19_score',
          label: 'Score equals exactly 30',
          maxMarks: 35,
          type: 'var_exact',
          varTarget: { name: 'score', value: 30 },
        },
        {
          id: 'r19_say',
          label: 'Announce the final score',
          maxMarks: 15,
          type: 'say_message',
          expectedSayKeyword: '30',
        },
        {
          id: 'r19_budget',
          label: 'Clean code (7 blocks or fewer)',
          maxMarks: 20,
          type: 'block_budget',
          maxBlocks: 7,
        },
      ],
    },
  },
  {
    id: 20,
    chapter: 4,
    chapterTitle: 'Variables & Counting',
    title: 'Countdown Launch',
    concept: 'Counting Downward',
    estimatedMinutes: 6,
    lesson: {
      headline: 'Variables can count down too—like 3, 2, 1, Blast off!',
      explanation:
        'You can subtract from a variable using negative numbers like -1 in Change Variable. Put {steps} inside a Say block so Pip reads the live number out loud!',
      tip: 'Set steps = 3, then inside Repeat 3: Say "{steps}", Change steps -1, Move Forward.',
      newBlocks: [],
      exampleBlocks: [
        exBlock('ex20_1', 'set_var', { varName: 'steps', varValue: 3 }),
        exBlock('ex20_2', 'repeat', {
          count: 3,
          children: [
            exBlock('ex20_3', 'say', { text: '{steps}' }),
            exBlock('ex20_4', 'change_var', { varName: 'steps', varValue: -1, changeMode: 'add' }),
            exBlock('ex20_5', 'move_forward'),
          ],
        }),
        exBlock('ex20_6', 'say', { text: 'Blast off!' }),
      ],
    },
    exercise: {
      title: 'Rocket Countdown',
      prompt: 'Count steps down from 3 to 0 while walking to the flag, then say "Blast off!".',
      hint: 'Set steps = 3 -> Repeat 3 { Say "{steps}", Change steps -1, Move Forward } -> Say "Blast off!".',
      toolbox: ['move_forward', 'say', 'repeat', 'set_var', 'change_var'],
      maxBlocks: 7,
      stage: {
        cols: 5,
        rows: 3,
        start: { x: 0, y: 1, dir: 1 },
        goal: { x: 3, y: 1 },
      },
      criteria: {
        mustReachGoal: true,
        exactVar: { name: 'steps', value: 0 },
        mustSay: true,
        expectedSayKeyword: 'blast',
      },
    },
    test: {
      title: 'Test 20: Space Launch Pad',
      storyContext:
        'Pip is launching a mini starship 4 tiles down the runway!',
      prompt:
        'Set steps = 4, count down by -1 on each step to reach 0 at the flag, and say "Launch!".',
      hint: 'Set steps = 4 -> Repeat 4 { Move Forward, Change steps -1 } -> Say "Launch!".',
      toolbox: ['move_forward', 'say', 'repeat', 'set_var', 'change_var'],
      maxBlocks: 8,
      passMarks: 60,
      stage: {
        cols: 6,
        rows: 3,
        start: { x: 0, y: 1, dir: 1 },
        goal: { x: 4, y: 1 },
      },
      rubric: [
        { id: 'r20_goal', label: 'Reach the launch pad flag', maxMarks: 35, type: 'reach_goal' },
        {
          id: 'r20_var',
          label: 'Count steps down to 0',
          maxMarks: 35,
          type: 'var_exact',
          varTarget: { name: 'steps', value: 0 },
        },
        {
          id: 'r20_say',
          label: 'Say "Launch!"',
          maxMarks: 15,
          type: 'say_message',
          expectedSayKeyword: 'launch',
        },
        {
          id: 'r20_chg',
          label: 'Use Change Variable',
          maxMarks: 15,
          type: 'use_block_type',
          requiredBlockType: 'change_var',
        },
      ],
    },
  },
  {
    id: 21,
    chapter: 4,
    chapterTitle: 'Variables & Counting',
    title: 'Energy Tracker',
    concept: 'Tracking Resources',
    estimatedMinutes: 7,
    lesson: {
      headline: 'Robots spend energy to move and recharge when they find a battery!',
      explanation:
        'Games track health, fuel, or energy with variables. Every move can subtract 1 from energy, and picking up a battery tile adds +4 energy back!',
      tip: 'Use Change Variable with -1 for spending energy and +4 for recharging.',
      newBlocks: [],
      exampleBlocks: [
        exBlock('ex21_1', 'set_var', { varName: 'energy', varValue: 3 }),
        exBlock('ex21_2', 'move_forward'),
        exBlock('ex21_3', 'change_var', { varName: 'energy', varValue: -1, changeMode: 'add' }),
      ],
    },
    exercise: {
      title: 'Recharge on the Way',
      prompt: 'Start energy at 3, spend 1 per step, recharge +4 at the battery tile, and finish with energy = 3.',
      hint: 'Move twice (-1 each), add +4 at tile 3, then move twice more (-1 each): 3 - 2 + 4 - 2 = 3!',
      toolbox: ['move_forward', 'repeat', 'set_var', 'change_var'],
      maxBlocks: 10,
      stage: {
        cols: 6,
        rows: 3,
        start: { x: 0, y: 1, dir: 1 },
        goal: { x: 4, y: 1 },
        batteries: [{ x: 2, y: 1 }],
      },
      criteria: {
        mustReachGoal: true,
        exactVar: { name: 'energy', value: 3 },
      },
    },
    test: {
      title: 'Test 21: Battery Saver Run',
      storyContext:
        'Pip has 5 tiles to travel! Start energy at 3, spend -1 per step, and recharge +4 at the battery.',
      prompt:
        'Reach the flag at tile 6 with final energy = 2 (3 - 2 + 4 - 3 = 2).',
      hint: 'Set energy = 3 -> Repeat 2 { Move, Change energy -1 } -> Change energy +4 -> Repeat 3 { Move, Change energy -1 }.',
      toolbox: ['move_forward', 'repeat', 'set_var', 'change_var'],
      maxBlocks: 10,
      passMarks: 60,
      stage: {
        cols: 6,
        rows: 3,
        start: { x: 0, y: 1, dir: 1 },
        goal: { x: 5, y: 1 },
        batteries: [{ x: 2, y: 1 }],
      },
      rubric: [
        { id: 'r21_goal', label: 'Reach the flag', maxMarks: 35, type: 'reach_goal' },
        {
          id: 'r21_var',
          label: 'Finish with energy = 2',
          maxMarks: 35,
          type: 'var_exact',
          varTarget: { name: 'energy', value: 2 },
        },
        {
          id: 'r21_chg',
          label: 'Use Change Variable',
          maxMarks: 15,
          type: 'use_block_type',
          requiredBlockType: 'change_var',
        },
        {
          id: 'r21_budget',
          label: 'Clean code (10 blocks or fewer)',
          maxMarks: 15,
          type: 'block_budget',
          maxBlocks: 10,
        },
      ],
    },
  },
  {
    id: 22,
    chapter: 4,
    chapterTitle: 'Variables & Counting',
    title: 'Repeat by Variable',
    concept: 'Dynamic Loop Counts',
    estimatedMinutes: 6,
    lesson: {
      headline: 'Loops can read a variable to decide how many times to repeat!',
      explanation:
        'Instead of typing a fixed number on a Repeat block, Repeat Variable Times looks inside your variable jar (like steps = 4) and loops that exact number of times.',
      tip: 'Look at the starting value of steps shown on the stage before running!',
      newBlocks: [
        {
          type: 'repeat_var',
          summary: 'Loops the exact number of times stored in the selected variable.',
        },
      ],
      exampleBlocks: [
        exBlock('ex22_1', 'repeat_var', {
          varName: 'steps',
          children: [exBlock('ex22_2', 'move_forward')],
        }),
      ],
    },
    exercise: {
      title: 'Auto-Sized Bridge',
      prompt: 'The stage already sets steps = 4. Use Repeat Variable Times to cross to the flag in 2 blocks!',
      hint: 'Repeat Variable (steps) { Move Forward }.',
      toolbox: ['move_forward', 'repeat_var'],
      maxBlocks: 2,
      stage: {
        cols: 6,
        rows: 3,
        start: { x: 0, y: 1, dir: 1 },
        goal: { x: 4, y: 1 },
        initialVars: { steps: 4 },
      },
      criteria: {
        mustReachGoal: true,
        requiredBlockTypes: ['repeat_var'],
      },
    },
    test: {
      title: 'Test 22: Variable Bridge',
      storyContext:
        'The stage gives Pip steps = 5. Let your loop read steps automatically!',
      prompt:
        'Use Repeat Variable Times (steps) to reach the flag, then say "Moved {steps}!" (4 blocks or fewer).',
      hint: 'Repeat Variable (steps) { Move Forward }, then Say "Moved {steps}!".',
      toolbox: ['move_forward', 'say', 'repeat_var'],
      maxBlocks: 4,
      passMarks: 60,
      stage: {
        cols: 7,
        rows: 3,
        start: { x: 0, y: 1, dir: 1 },
        goal: { x: 5, y: 1 },
        stars: [
          { x: 2, y: 1 },
          { x: 4, y: 1 },
        ],
        initialVars: { steps: 5 },
      },
      rubric: [
        { id: 'r22_goal', label: 'Reach the flag', maxMarks: 40, type: 'reach_goal' },
        {
          id: 'r22_repvar',
          label: 'Use Repeat Variable Times',
          maxMarks: 30,
          type: 'use_block_type',
          requiredBlockType: 'repeat_var',
        },
        {
          id: 'r22_say',
          label: 'Say step count "5"',
          maxMarks: 10,
          type: 'say_message',
          expectedSayKeyword: '5',
        },
        {
          id: 'r22_budget',
          label: 'Clean code (4 blocks or fewer)',
          maxMarks: 20,
          type: 'block_budget',
          maxBlocks: 4,
        },
      ],
    },
  },
  {
    id: 23,
    chapter: 4,
    chapterTitle: 'Variables & Counting',
    title: 'Double Trouble',
    concept: 'Multiplying Variables',
    estimatedMinutes: 6,
    lesson: {
      headline: 'Doubling a number makes it grow fast: 5 -> 10 -> 20 -> 40!',
      explanation:
        'On the Change Variable block, you can switch from "+ / -" mode to "Double (x2)" mode! Each golden gem will double your current score.',
      tip: 'Start score at 5, then double it once on each gem!',
      newBlocks: [],
      exampleBlocks: [
        exBlock('ex23_1', 'set_var', { varName: 'score', varValue: 5 }),
        exBlock('ex23_2', 'repeat', {
          count: 3,
          children: [
            exBlock('ex23_3', 'move_forward'),
            exBlock('ex23_4', 'change_var', { varName: 'score', changeMode: 'double' }),
          ],
        }),
      ],
    },
    exercise: {
      title: 'Triple Doubler',
      prompt: 'Set score = 5, double it at each of the 3 gems, and finish on the flag with score = 40.',
      hint: 'Set score = 5 -> Repeat 3 { Move Forward, Change score (Double x2) } -> Move Forward.',
      toolbox: ['move_forward', 'repeat', 'set_var', 'change_var'],
      maxBlocks: 6,
      stage: {
        cols: 5,
        rows: 3,
        start: { x: 0, y: 1, dir: 1 },
        goal: { x: 4, y: 1 },
        gems: [
          { x: 1, y: 1 },
          { x: 2, y: 1 },
          { x: 3, y: 1 },
        ],
      },
      criteria: {
        mustReachGoal: true,
        exactVar: { name: 'score', value: 40 },
      },
    },
    test: {
      title: 'Test 23: Power Doubler',
      storyContext:
        'Four power gems sit in a row! Start at 2 points and double your score on every gem.',
      prompt:
        'Start score at 2, double it 4 times (2 -> 4 -> 8 -> 16 -> 32), and reach the flag.',
      hint: 'Set score = 2 -> Repeat 4 { Move Forward, Double score } -> Move Forward.',
      toolbox: ['move_forward', 'repeat', 'set_var', 'change_var'],
      maxBlocks: 6,
      passMarks: 60,
      stage: {
        cols: 6,
        rows: 3,
        start: { x: 0, y: 1, dir: 1 },
        goal: { x: 5, y: 1 },
        gems: [
          { x: 1, y: 1 },
          { x: 2, y: 1 },
          { x: 3, y: 1 },
          { x: 4, y: 1 },
        ],
      },
      rubric: [
        { id: 'r23_goal', label: 'Reach the flag', maxMarks: 35, type: 'reach_goal' },
        {
          id: 'r23_var',
          label: 'Reach score = 32',
          maxMarks: 35,
          type: 'var_exact',
          varTarget: { name: 'score', value: 32 },
        },
        {
          id: 'r23_chg',
          label: 'Use Change Variable',
          maxMarks: 15,
          type: 'use_block_type',
          requiredBlockType: 'change_var',
        },
        {
          id: 'r23_budget',
          label: 'Clean code (6 blocks or fewer)',
          maxMarks: 15,
          type: 'block_budget',
          maxBlocks: 6,
        },
      ],
    },
  },
  {
    id: 24,
    chapter: 4,
    chapterTitle: 'Variables & Counting',
    title: 'Variable Vault',
    concept: 'Chapter 4 Review',
    estimatedMinutes: 7,
    lesson: {
      headline: 'Unlock the Variable Vault by hitting the exact secret number!',
      explanation:
        'Let’s combine everything in Chapter 4: starting values, loops, turning, and reaching an exact target variable score.',
      tip: 'Do the quick math on paper or in your head before running!',
      newBlocks: [],
      exampleBlocks: [
        exBlock('ex24_1', 'set_var', { varName: 'score', varValue: 10 }),
        exBlock('ex24_2', 'repeat', {
          count: 2,
          children: [
            exBlock('ex24_3', 'move_forward'),
            exBlock('ex24_4', 'change_var', { varName: 'score', varValue: 15, changeMode: 'add' }),
          ],
        }),
      ],
    },
    exercise: {
      title: 'Vault Code 40',
      prompt: 'Reach the flag with score = 40 (start at 10, add +15 twice).',
      hint: 'Set score = 10 -> Repeat 2 { Move, Change score +15 } -> Turn Left -> Repeat 2 { Move }.',
      toolbox: ['move_forward', 'turn_left', 'repeat', 'set_var', 'change_var'],
      maxBlocks: 9,
      stage: {
        cols: 5,
        rows: 5,
        start: { x: 0, y: 4, dir: 1 },
        goal: { x: 2, y: 2 },
        gems: [
          { x: 1, y: 4 },
          { x: 2, y: 4 },
        ],
      },
      criteria: {
        mustReachGoal: true,
        exactVar: { name: 'score', value: 40 },
      },
    },
    test: {
      title: 'Test 24: Chapter 4 Mastery Challenge',
      storyContext:
        'The Variable Vault opens only when score hits exactly 50!',
      prompt:
        'Walk to the flag, hit score = 50 (start at 10 and add +20 on each gem), and announce "{score}".',
      hint: 'Set score = 10 -> Repeat 4 { Move, If On Gem { Change score +20 } } -> Turn Left -> Repeat 3 { Move } -> Say "{score}".',
      toolbox: ['move_forward', 'turn_left', 'say', 'repeat', 'if_on_gem', 'set_var', 'change_var'],
      maxBlocks: 11,
      passMarks: 60,
      stage: {
        cols: 6,
        rows: 5,
        start: { x: 0, y: 4, dir: 1 },
        goal: { x: 4, y: 1 },
        gems: [
          { x: 2, y: 4 },
          { x: 4, y: 4 },
        ],
      },
      rubric: [
        { id: 'r24_goal', label: 'Reach the vault flag', maxMarks: 30, type: 'reach_goal' },
        {
          id: 'r24_var',
          label: 'Hit exact score = 50',
          maxMarks: 40,
          type: 'var_exact',
          varTarget: { name: 'score', value: 50 },
        },
        {
          id: 'r24_say',
          label: 'Announce "50"',
          maxMarks: 15,
          type: 'say_message',
          expectedSayKeyword: '50',
        },
        {
          id: 'r24_budget',
          label: 'Clean code (11 blocks or fewer)',
          maxMarks: 15,
          type: 'block_budget',
          maxBlocks: 11,
        },
      ],
    },
  },

  // =========================================================================
  // CHAPTER 5: FUNCTIONS & MASTER PROJECTS (Sessions 25 - 30)
  // =========================================================================
  {
    id: 25,
    chapter: 5,
    chapterTitle: 'Functions & Master Projects',
    title: 'Build a Helper',
    concept: 'Reusable Functions',
    estimatedMinutes: 7,
    lesson: {
      headline: 'A Helper (Function) lets you package a mini-recipe and call it by name!',
      explanation:
        'Notice the new My Helper box below your main stack! Put a useful combo inside My Helper—like Jump Over + Paint Tile—then call Run My Helper as many times as you need.',
      tip: 'Write the recipe once inside My Helper, then trigger it with Run My Helper!',
      newBlocks: [
        {
          type: 'call_helper',
          summary: 'Runs all blocks inside your My Helper recipe box.',
        },
      ],
      exampleBlocks: [
        exBlock('ex25_1', 'call_helper'),
        exBlock('ex25_2', 'call_helper'),
        exBlock('ex25_3', 'move_forward'),
      ],
    },
    exercise: {
      title: 'Jump & Paint Recipe',
      prompt: 'Put Jump Over + Paint Tile inside My Helper, then run it twice and step to the flag.',
      hint: 'In My Helper: Jump Over, Paint Tile. In Main Code: Run My Helper, Run My Helper, Move Forward.',
      toolbox: ['move_forward', 'jump', 'paint_tile', 'call_helper'],
      usesHelper: true,
      maxBlocks: 6,
      stage: {
        cols: 6,
        rows: 3,
        start: { x: 0, y: 1, dir: 1 },
        goal: { x: 5, y: 1 },
        puddles: [
          { x: 1, y: 1 },
          { x: 3, y: 1 },
        ],
        paintTargets: [
          { x: 2, y: 1 },
          { x: 4, y: 1 },
        ],
      },
      criteria: {
        mustReachGoal: true,
        mustPaintAllTargets: true,
        requireHelperUsed: true,
      },
    },
    test: {
      title: 'Test 25: Step & Paint Helper',
      storyContext:
        'Every second tile needs a bright paint mark! Create a reusable 3-block helper recipe.',
      prompt:
        'Use My Helper to paint tiles 2, 4, and 6 and reach the flag at tile 7 (7 blocks or fewer total).',
      hint: 'My Helper: Move Forward -> Paint Tile -> Move Forward. Main: Repeat 3 { Run My Helper }.',
      toolbox: ['move_forward', 'paint_tile', 'repeat', 'call_helper'],
      usesHelper: true,
      maxBlocks: 7,
      passMarks: 60,
      stage: {
        cols: 7,
        rows: 3,
        start: { x: 0, y: 1, dir: 1 },
        goal: { x: 6, y: 1 },
        paintTargets: [
          { x: 1, y: 1 },
          { x: 3, y: 1 },
          { x: 5, y: 1 },
        ],
      },
      rubric: [
        { id: 'r25_goal', label: 'Reach the flag', maxMarks: 30, type: 'reach_goal' },
        { id: 'r25_paint', label: 'Paint all 3 target tiles', maxMarks: 30, type: 'paint_targets' },
        { id: 'r25_help', label: 'Use Run My Helper', maxMarks: 25, type: 'use_helper' },
        {
          id: 'r25_budget',
          label: 'Clean code (7 blocks or fewer)',
          maxMarks: 15,
          type: 'block_budget',
          maxBlocks: 7,
        },
      ],
    },
  },
  {
    id: 26,
    chapter: 5,
    chapterTitle: 'Functions & Master Projects',
    title: 'Big Step Helper',
    concept: 'Corner Turn Functions',
    estimatedMinutes: 7,
    lesson: {
      headline: 'Turn a long 6-block giant staircase step into a single Run My Helper block!',
      explanation:
        'Big steps look intimidating until you wrap one giant L-shaped step inside My Helper. Then your main program stays super readable!',
      tip: 'Test one Run My Helper call first, then call it again for the second giant step.',
      newBlocks: [],
      exampleBlocks: [
        exBlock('ex26_1', 'call_helper'),
        exBlock('ex26_2', 'call_helper'),
      ],
    },
    exercise: {
      title: 'Giant L-Steps',
      prompt: 'Put a 2x2 stair step in My Helper and run it twice to grab all 3 stars and reach the flag.',
      hint: 'My Helper: Move, Move, Turn Left, Move, Move, Turn Right. Main: Run My Helper twice.',
      toolbox: ['move_forward', 'turn_left', 'turn_right', 'call_helper'],
      usesHelper: true,
      maxBlocks: 9,
      stage: {
        cols: 6,
        rows: 6,
        start: { x: 0, y: 5, dir: 1 },
        goal: { x: 4, y: 1 },
        stars: [
          { x: 2, y: 5 },
          { x: 2, y: 3 },
          { x: 4, y: 3 },
        ],
        walls: [
          { x: 1, y: 4 },
          { x: 3, y: 2 },
        ],
      },
      criteria: {
        mustReachGoal: true,
        minStars: 3,
        requireHelperUsed: true,
      },
    },
    test: {
      title: 'Test 26: Triple Giant Staircase',
      storyContext:
        'Climb three giant 2x2 mountain stairs to collect 5 stars and reach the high summit!',
      prompt:
        'Put one giant step inside My Helper, then loop Run My Helper 3 times (9 blocks or fewer total).',
      hint: 'My Helper: Move, Move, Turn Left, Move, Move, Turn Right. Main: Repeat 3 { Run My Helper }.',
      toolbox: ['move_forward', 'turn_left', 'turn_right', 'repeat', 'call_helper'],
      usesHelper: true,
      maxBlocks: 9,
      passMarks: 60,
      stage: {
        cols: 7,
        rows: 7,
        start: { x: 0, y: 6, dir: 1 },
        goal: { x: 6, y: 0 },
        stars: [
          { x: 2, y: 6 },
          { x: 2, y: 4 },
          { x: 4, y: 4 },
          { x: 4, y: 2 },
          { x: 6, y: 2 },
        ],
        walls: [
          { x: 1, y: 5 },
          { x: 3, y: 3 },
          { x: 5, y: 1 },
        ],
      },
      rubric: [
        { id: 'r26_goal', label: 'Reach the summit flag', maxMarks: 30, type: 'reach_goal' },
        { id: 'r26_stars', label: 'Collect all 5 stars', maxMarks: 30, type: 'collect_all_stars' },
        { id: 'r26_help', label: 'Use My Helper recipe', maxMarks: 25, type: 'use_helper' },
        {
          id: 'r26_budget',
          label: 'Clean code (9 blocks or fewer)',
          maxMarks: 15,
          type: 'block_budget',
          maxBlocks: 9,
        },
      ],
    },
  },
  {
    id: 27,
    chapter: 5,
    chapterTitle: 'Functions & Master Projects',
    title: 'Zig-Zag Shortcut',
    concept: 'Functions Inside Loops',
    estimatedMinutes: 7,
    lesson: {
      headline: 'Put Run My Helper inside a Repeat loop for super-clean code!',
      explanation:
        'Real software engineers combine functions and loops all the time. The function describes WHAT one cycle does, and the loop decides HOW MANY times to do it.',
      tip: 'Put Jump + Paint in My Helper, then call it inside Repeat!',
      newBlocks: [],
      exampleBlocks: [
        exBlock('ex27_1', 'repeat', {
          count: 2,
          children: [exBlock('ex27_2', 'call_helper')],
        }),
      ],
    },
    exercise: {
      title: 'Looping Helper',
      prompt: 'Jump both puddles using Repeat 2 { Run My Helper }, then turn left and move 2 tiles to the flag.',
      hint: 'My Helper: Jump Over, Paint Tile. Main: Repeat 2 { Run My Helper }, Turn Left, Move, Move.',
      toolbox: ['move_forward', 'turn_left', 'jump', 'paint_tile', 'repeat', 'call_helper'],
      usesHelper: true,
      maxBlocks: 8,
      stage: {
        cols: 6,
        rows: 5,
        start: { x: 0, y: 4, dir: 1 },
        goal: { x: 4, y: 2 },
        puddles: [
          { x: 1, y: 4 },
          { x: 3, y: 4 },
        ],
        stars: [
          { x: 2, y: 4 },
          { x: 4, y: 4 },
        ],
        paintTargets: [
          { x: 2, y: 4 },
          { x: 4, y: 4 },
        ],
      },
      criteria: {
        mustReachGoal: true,
        mustPaintAllTargets: true,
        requireHelperUsed: true,
      },
    },
    test: {
      title: 'Test 27: Bridge Painter Helper',
      storyContext:
        'Cross three puddles and paint each safe landing island using a Helper inside a Loop!',
      prompt:
        'Paint all 3 landing islands and reach the flag in 6 total blocks or fewer.',
      hint: 'My Helper: Jump Over, Paint Tile. Main: Repeat 3 { Run My Helper }.',
      toolbox: ['jump', 'paint_tile', 'repeat', 'call_helper'],
      usesHelper: true,
      maxBlocks: 6,
      passMarks: 60,
      stage: {
        cols: 7,
        rows: 5,
        start: { x: 0, y: 2, dir: 1 },
        goal: { x: 6, y: 2 },
        puddles: [
          { x: 1, y: 2 },
          { x: 3, y: 2 },
          { x: 5, y: 2 },
        ],
        paintTargets: [
          { x: 2, y: 2 },
          { x: 4, y: 2 },
          { x: 6, y: 2 },
        ],
      },
      rubric: [
        { id: 'r27_goal', label: 'Reach the flag', maxMarks: 30, type: 'reach_goal' },
        { id: 'r27_paint', label: 'Paint all 3 landing tiles', maxMarks: 30, type: 'paint_targets' },
        { id: 'r27_help', label: 'Use My Helper', maxMarks: 25, type: 'use_helper' },
        {
          id: 'r27_budget',
          label: 'Clean code (6 blocks or fewer)',
          maxMarks: 15,
          type: 'block_budget',
          maxBlocks: 6,
        },
      ],
    },
  },
  {
    id: 28,
    chapter: 5,
    chapterTitle: 'Functions & Master Projects',
    title: 'Rescue Mission',
    concept: 'Functions + Conditionals',
    estimatedMinutes: 7,
    lesson: {
      headline: 'Put smart If/Else thinking inside My Helper so one block handles everything!',
      explanation:
        'Your My Helper recipe can hold If On Gem and If Path Clear / Else blocks. Calling Run My Helper inside a Repeat loop gives Pip a full autopilot brain!',
      tip: 'Keep Main Code super clean: just Repeat 7 { Run My Helper }!',
      newBlocks: [],
      exampleBlocks: [
        exBlock('ex28_1', 'repeat', {
          count: 7,
          children: [exBlock('ex28_2', 'call_helper')],
        }),
      ],
    },
    exercise: {
      title: 'Autopilot Helper',
      prompt: 'Put gem-painting and wall-turning logic inside My Helper, then call it 7 times.',
      hint: 'My Helper: If On Gem { Paint Tile }, If Path Clear { Move Forward } Else { Turn Left }. Main: Repeat 7 { Run My Helper }.',
      toolbox: [
        'move_forward',
        'turn_left',
        'paint_tile',
        'repeat',
        'if_on_gem',
        'if_else_path',
        'call_helper',
      ],
      usesHelper: true,
      maxBlocks: 9,
      stage: {
        cols: 6,
        rows: 5,
        start: { x: 0, y: 2, dir: 1 },
        goal: { x: 4, y: 0 },
        gems: [
          { x: 2, y: 2 },
          { x: 4, y: 2 },
        ],
        paintTargets: [
          { x: 2, y: 2 },
          { x: 4, y: 2 },
        ],
        walls: [{ x: 5, y: 2 }],
      },
      criteria: {
        mustReachGoal: true,
        mustPaintAllTargets: true,
        requireHelperUsed: true,
      },
    },
    test: {
      title: 'Test 28: Auto-Rescue Bot',
      storyContext:
        'Send Pip on autopilot! Your Helper needs to paint gems and turn left at the cliff wall.',
      prompt:
        'Paint both gem spots and reach the flag using an autopilot Helper (9 blocks or fewer total).',
      hint: 'My Helper: If On Gem { Paint Tile }, If Path Clear { Move Forward } Else { Turn Left }. Main: Repeat 8 { Run My Helper }.',
      toolbox: [
        'move_forward',
        'turn_left',
        'paint_tile',
        'repeat',
        'if_on_gem',
        'if_else_path',
        'call_helper',
      ],
      usesHelper: true,
      maxBlocks: 9,
      passMarks: 60,
      stage: {
        cols: 6,
        rows: 5,
        start: { x: 0, y: 4, dir: 1 },
        goal: { x: 4, y: 1 },
        gems: [
          { x: 2, y: 4 },
          { x: 4, y: 4 },
        ],
        paintTargets: [
          { x: 2, y: 4 },
          { x: 4, y: 4 },
        ],
        walls: [{ x: 5, y: 4 }],
      },
      rubric: [
        { id: 'r28_goal', label: 'Reach the flag', maxMarks: 30, type: 'reach_goal' },
        { id: 'r28_paint', label: 'Paint both gem targets', maxMarks: 30, type: 'paint_targets' },
        { id: 'r28_help', label: 'Use My Helper', maxMarks: 25, type: 'use_helper' },
        {
          id: 'r28_budget',
          label: 'Clean code (9 blocks or fewer)',
          maxMarks: 15,
          type: 'block_budget',
          maxBlocks: 9,
        },
      ],
    },
  },
  {
    id: 29,
    chapter: 5,
    chapterTitle: 'Functions & Master Projects',
    title: 'Art Gallery Creator',
    concept: 'Functions + Variables',
    estimatedMinutes: 7,
    lesson: {
      headline: 'Functions can also update your score variable every time they paint!',
      explanation:
        'Combine a Helper recipe with a score counter! Each time My Helper moves forward and paints a gallery tile, it can add +10 to your art score.',
      tip: 'Set score = 0 before your Repeat loop so the counter starts fresh!',
      newBlocks: [],
      exampleBlocks: [
        exBlock('ex29_1', 'set_var', { varName: 'score', varValue: 0 }),
        exBlock('ex29_2', 'repeat', {
          count: 4,
          children: [exBlock('ex29_3', 'call_helper')],
        }),
      ],
    },
    exercise: {
      title: 'Paint & Score',
      prompt: 'Paint all 4 gallery tiles using My Helper so score reaches 40 at the flag.',
      hint: 'My Helper: Move Forward, Paint Tile, Change score +10. Main: Set score = 0, Repeat 4 { Run My Helper }.',
      toolbox: ['move_forward', 'paint_tile', 'repeat', 'set_var', 'change_var', 'call_helper'],
      usesHelper: true,
      maxBlocks: 7,
      stage: {
        cols: 5,
        rows: 5,
        start: { x: 0, y: 2, dir: 1 },
        goal: { x: 4, y: 2 },
        paintTargets: [
          { x: 1, y: 2 },
          { x: 2, y: 2 },
          { x: 3, y: 2 },
          { x: 4, y: 2 },
        ],
      },
      criteria: {
        mustReachGoal: true,
        mustPaintAllTargets: true,
        exactVar: { name: 'score', value: 40 },
        requireHelperUsed: true,
      },
    },
    test: {
      title: 'Test 29: Mosaic Studio',
      storyContext:
        'Paint a 5-tile gallery mural and display your exact art score at the finish!',
      prompt:
        'Paint all 5 target tiles using My Helper, reach score = 50, and say "Art score: {score}".',
      hint: 'My Helper: Move, Paint, Change score +10. Main: Set score = 0, Repeat 5 { Run My Helper }, Say "Art score: {score}".',
      toolbox: [
        'move_forward',
        'paint_tile',
        'say',
        'repeat',
        'set_var',
        'change_var',
        'call_helper',
      ],
      usesHelper: true,
      maxBlocks: 8,
      passMarks: 60,
      stage: {
        cols: 6,
        rows: 5,
        start: { x: 0, y: 2, dir: 1 },
        goal: { x: 5, y: 2 },
        paintTargets: [
          { x: 1, y: 2 },
          { x: 2, y: 2 },
          { x: 3, y: 2 },
          { x: 4, y: 2 },
          { x: 5, y: 2 },
        ],
      },
      rubric: [
        { id: 'r29_paint', label: 'Paint all 5 mural tiles', maxMarks: 30, type: 'paint_targets' },
        {
          id: 'r29_var',
          label: 'Score equals 50',
          maxMarks: 25,
          type: 'var_exact',
          varTarget: { name: 'score', value: 50 },
        },
        { id: 'r29_help', label: 'Use My Helper', maxMarks: 25, type: 'use_helper' },
        {
          id: 'r29_say',
          label: 'Announce "50"',
          maxMarks: 20,
          type: 'say_message',
          expectedSayKeyword: '50',
        },
      ],
    },
  },
  {
    id: 30,
    chapter: 5,
    chapterTitle: 'Functions & Master Projects',
    title: 'Grand Finale Maze',
    concept: 'Master Coder Capstone',
    estimatedMinutes: 8,
    lesson: {
      headline: 'Session 30! Bring together sequences, loops, logic, variables, and helpers.',
      explanation:
        'You made it to the 30th and final session of CodeSprout! Put everything you mastered into one final expedition: jump puddles, sense gems, track your score, and call a helper block.',
      tip: 'Use My Helper for Move Forward + If On Gem { Paint Tile, Change score +10 }!',
      newBlocks: [],
      exampleBlocks: [
        exBlock('ex30_1', 'set_var', { varName: 'score', varValue: 0 }),
        exBlock('ex30_2', 'jump'),
        exBlock('ex30_3', 'paint_tile', { color: 'amber' }),
        exBlock('ex30_4', 'repeat', {
          count: 2,
          children: [exBlock('ex30_5', 'call_helper')],
        }),
      ],
    },
    exercise: {
      title: 'Warm-Up Expedition',
      prompt: 'Jump the puddle, paint both targets, collect all 3 stars, reach score >= 20, and hit the flag!',
      hint: 'Helper: Move, If On Gem { Paint, Change score +10 }. Main: Set score=0, Jump, Paint, Repeat 2 { Run My Helper }, Turn Left, Repeat 5 { Run My Helper }.',
      toolbox: [
        'move_forward',
        'turn_left',
        'jump',
        'paint_tile',
        'repeat',
        'if_on_gem',
        'set_var',
        'change_var',
        'call_helper',
      ],
      usesHelper: true,
      maxBlocks: 15,
      stage: {
        cols: 7,
        rows: 6,
        start: { x: 0, y: 5, dir: 1 },
        goal: { x: 4, y: 0 },
        puddles: [{ x: 1, y: 5 }],
        stars: [
          { x: 2, y: 5 },
          { x: 4, y: 5 },
          { x: 4, y: 2 },
        ],
        gems: [
          { x: 3, y: 5 },
          { x: 4, y: 3 },
        ],
        paintTargets: [
          { x: 2, y: 5 },
          { x: 4, y: 3 },
        ],
        walls: [{ x: 5, y: 5 }],
      },
      criteria: {
        mustReachGoal: true,
        minStars: 3,
        mustPaintAllTargets: true,
        minVar: { name: 'score', value: 20 },
        requireHelperUsed: true,
      },
    },
    test: {
      title: 'Test 30: Grand Graduation Quest',
      storyContext:
        'This is your final graduation test! Pass it to unlock the CodeSprout Grand Graduate Certificate for completing all 30 sessions.',
      prompt:
        'Jump the puddle, paint the target islands, collect all 3 stars, reach score >= 30 (start at 10 + gems), use My Helper, and say "Graduated!" at the flag.',
      hint: 'Helper: Move, If On Gem { Paint, Change score +10 }. Main: Set score=10, Jump, Paint, Repeat 2 { Run My Helper }, Turn Left, Repeat 5 { Run My Helper }, Say "Graduated!".',
      toolbox: [
        'move_forward',
        'turn_left',
        'jump',
        'paint_tile',
        'say',
        'repeat',
        'if_on_gem',
        'set_var',
        'change_var',
        'call_helper',
      ],
      usesHelper: true,
      maxBlocks: 16,
      passMarks: 60,
      stage: {
        cols: 7,
        rows: 6,
        start: { x: 0, y: 5, dir: 1 },
        goal: { x: 4, y: 0 },
        puddles: [{ x: 1, y: 5 }],
        stars: [
          { x: 2, y: 5 },
          { x: 4, y: 5 },
          { x: 4, y: 1 },
        ],
        gems: [
          { x: 3, y: 5 },
          { x: 4, y: 3 },
        ],
        paintTargets: [
          { x: 2, y: 5 },
          { x: 4, y: 3 },
        ],
        walls: [{ x: 5, y: 5 }],
      },
      rubric: [
        { id: 'r30_goal', label: 'Reach the Graduation Flag', maxMarks: 25, type: 'reach_goal' },
        { id: 'r30_stars', label: 'Collect all 3 stars', maxMarks: 15, type: 'collect_all_stars' },
        { id: 'r30_paint', label: 'Paint both target tiles', maxMarks: 15, type: 'paint_targets' },
        {
          id: 'r30_var',
          label: 'Reach score >= 30',
          maxMarks: 15,
          type: 'var_min',
          varTarget: { name: 'score', value: 30 },
        },
        { id: 'r30_help', label: 'Use My Helper recipe', maxMarks: 15, type: 'use_helper' },
        {
          id: 'r30_say',
          label: 'Say "Graduated!"',
          maxMarks: 15,
          type: 'say_message',
          expectedSayKeyword: 'graduat',
        },
      ],
    },
  },
];
