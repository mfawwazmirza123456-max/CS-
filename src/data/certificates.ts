import { CertificateDefinition } from '../types/coding';

export const CERTIFICATES: CertificateDefinition[] = [
  {
    id: 'cert-first-code',
    title: 'First Code Explorer',
    subtitle: 'Session 1 & First Coding Test',
    description:
      'Awarded for completing your very first programming lesson, guiding Pip with block code, and passing the Session 1 Delivery Bot Coding Test.',
    requirementText: 'Pass Session 1 Coding Test',
    requiredSessions: [1],
    tier: 'starter',
    accentColor: 'sky',
  },
  {
    id: 'cert-ch1',
    title: 'Sequence Explorer',
    subtitle: 'Chapter 1 Mastery (Sessions 1–6)',
    description:
      'Awarded for mastering sequential commands, turns, obstacle jumping, and tile painting across the first six programming sessions.',
    requirementText: 'Pass Sessions 1–6 Coding Tests',
    requiredSessions: [1, 2, 3, 4, 5, 6],
    tier: 'chapter',
    accentColor: 'sky',
  },
  {
    id: 'cert-ch2',
    title: 'Loop Builder',
    subtitle: 'Chapter 2 Mastery (Sessions 7–12)',
    description:
      'Awarded for spotting repeating patterns and writing clean, compact loops across Sessions 7 through 12.',
    requirementText: 'Pass Sessions 7–12 Coding Tests',
    requiredSessions: [7, 8, 9, 10, 11, 12],
    tier: 'chapter',
    accentColor: 'amber',
  },
  {
    id: 'cert-ch3',
    title: 'Logic Navigator',
    subtitle: 'Chapter 3 Mastery (Sessions 13–18)',
    description:
      'Awarded for building smart programs that sense walls, open paths, and gems using If and If-Else logic blocks.',
    requirementText: 'Pass Sessions 13–18 Coding Tests',
    requiredSessions: [13, 14, 15, 16, 17, 18],
    tier: 'chapter',
    accentColor: 'teal',
  },
  {
    id: 'cert-ch4',
    title: 'Variable Wizard',
    subtitle: 'Chapter 4 Mastery (Sessions 19–24)',
    description:
      'Awarded for storing, updating, doubling, and looping with numeric variables across Sessions 19 through 24.',
    requirementText: 'Pass Sessions 19–24 Coding Tests',
    requiredSessions: [19, 20, 21, 22, 23, 24],
    tier: 'chapter',
    accentColor: 'indigo',
  },
  {
    id: 'cert-ch5',
    title: 'Function Architect',
    subtitle: 'Chapter 5 Mastery (Sessions 25–30)',
    description:
      'Awarded for designing reusable helper recipes and combining loops, conditions, and variables in complex missions.',
    requirementText: 'Pass Sessions 25–30 Coding Tests',
    requiredSessions: [25, 26, 27, 28, 29, 30],
    tier: 'chapter',
    accentColor: 'rose',
  },
  {
    id: 'cert-graduate',
    title: 'CodeSprout Grand Graduate',
    subtitle: 'Full 30-Session Academy Completion',
    description:
      'Awarded with honors for completing all 30 interactive programming sessions and passing every graded coding test from sequences to custom functions.',
    requirementText: 'Pass All 30 Coding Tests',
    requiredSessions: Array.from({ length: 30 }, (_, i) => i + 1),
    tier: 'graduate',
    accentColor: 'amber',
  },
];
