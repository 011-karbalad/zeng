import type { WordDashStage } from './types'
import { DEFAULT_TIMERS } from '../constants'

export const WORD_DASH_STAGES: WordDashStage[] = [
  // Stage 1: 2 choices, very common words, no timer
  {
    stage: 1,
    question: 'What is the opposite of "hot"?',
    choices: ['cold', 'warm'],
    correctAnswer: 'cold',
    difficulty: 'easy',
    type: 'basic',
  },
  // Stage 2: 3 choices, simple nouns
  {
    stage: 2,
    question: 'Which word means "a place where you sleep"?',
    choices: ['bed', 'table', 'chair'],
    correctAnswer: 'bed',
    difficulty: 'easy',
    type: 'basic',
  },
  // Stage 3: Add 10s timer
  {
    stage: 3,
    question: 'What do you call a person who teaches?',
    choices: ['teacher', 'student', 'doctor'],
    correctAnswer: 'teacher',
    timer: DEFAULT_TIMERS.WORD_DASH_STAGE_3,
    difficulty: 'easy',
    type: 'basic',
  },
  // Stage 4: Verb vs noun distinction
  {
    stage: 4,
    question: 'Which word is a VERB?',
    choices: ['run', 'runner', 'running'],
    correctAnswer: 'run',
    timer: DEFAULT_TIMERS.WORD_DASH_STAGE_3,
    difficulty: 'medium',
    type: 'verb-noun',
  },
  // Stage 5: Synonym recognition
  {
    stage: 5,
    question: 'Which word means the same as "happy"?',
    choices: ['sad', 'joyful', 'angry'],
    correctAnswer: 'joyful',
    timer: DEFAULT_TIMERS.WORD_DASH_STAGE_3,
    difficulty: 'medium',
    type: 'synonym',
  },
  // Stage 6: Slightly confusing similar words
  {
    stage: 6,
    question: 'Which word means "to look at something carefully"?',
    choices: ['see', 'watch', 'observe'],
    correctAnswer: 'observe',
    timer: DEFAULT_TIMERS.WORD_DASH_STAGE_3,
    difficulty: 'medium',
    type: 'similar',
  },
  // Stage 7: Timer reduced to 7s
  {
    stage: 7,
    question: 'What is the past tense of "go"?',
    choices: ['goed', 'went', 'gone'],
    correctAnswer: 'went',
    timer: DEFAULT_TIMERS.WORD_DASH_STAGE_7,
    difficulty: 'hard',
    type: 'mixed',
  },
  // Stage 8: Mixed difficulty vocabulary
  {
    stage: 8,
    question: 'Which word means "extremely large"?',
    choices: ['big', 'huge', 'enormous'],
    correctAnswer: 'enormous',
    timer: DEFAULT_TIMERS.WORD_DASH_STAGE_7,
    difficulty: 'hard',
    type: 'mixed',
  },
  // Stage 9: Distractor words added
  {
    stage: 9,
    question: 'Which word means "to make something better"?',
    choices: ['improve', 'improvise', 'impress'],
    correctAnswer: 'improve',
    timer: DEFAULT_TIMERS.WORD_DASH_STAGE_7,
    difficulty: 'hard',
    type: 'mixed',
  },
  // Stage 10: Final speed run (5s, combo score)
  {
    stage: 10,
    question: 'Which word means "a feeling of deep sadness"?',
    choices: ['sorrow', 'sorry', 'sore'],
    correctAnswer: 'sorrow',
    timer: DEFAULT_TIMERS.WORD_DASH_STAGE_10,
    difficulty: 'hard',
    type: 'speed',
  },
]

export function getStageByNumber(stage: number): WordDashStage | undefined {
  return WORD_DASH_STAGES.find((s) => s.stage === stage)
}

export function getTotalStages(): number {
  return WORD_DASH_STAGES.length
}

