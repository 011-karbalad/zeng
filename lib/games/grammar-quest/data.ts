import type { GrammarQuestStage } from './types'
import { shuffleArray } from '../word-dash/logic'

export const GRAMMAR_QUEST_STAGES: GrammarQuestStage[] = [
  // Stage 1: Present simple
  {
    stage: 1,
    concept: 'Present Simple',
    brokenSentence: 'She go to school every day.',
    correctSentence: 'She goes to school every day.',
    options: ['go', 'goes', 'going', 'went'],
    correctAnswer: 'goes',
    explanation: 'Third person singular requires -s/-es ending',
  },
  // Stage 2: Subject-verb agreement
  {
    stage: 2,
    concept: 'Subject-Verb Agreement',
    brokenSentence: 'The students is studying hard.',
    correctSentence: 'The students are studying hard.',
    options: ['is', 'are', 'was', 'be'],
    correctAnswer: 'are',
    explanation: 'Plural subject "students" requires plural verb "are"',
  },
  // Stage 3: Articles (a/an/the)
  {
    stage: 3,
    concept: 'Articles',
    brokenSentence: 'I need apple and orange.',
    correctSentence: 'I need an apple and an orange.',
    options: ['a', 'an', 'the', 'no article'],
    correctAnswer: 'an',
    explanation: 'Use "an" before words starting with vowels (apple, orange)',
  },
  // Stage 4: Past simple
  {
    stage: 4,
    concept: 'Past Simple',
    brokenSentence: 'Yesterday, I eat pizza for dinner.',
    correctSentence: 'Yesterday, I ate pizza for dinner.',
    options: ['eat', 'eats', 'ate', 'eaten'],
    correctAnswer: 'ate',
    explanation: 'Past tense of "eat" is "ate"',
  },
  // Stage 5: Negatives & questions
  {
    stage: 5,
    concept: 'Negatives & Questions',
    brokenSentence: 'She don\'t like coffee.',
    correctSentence: 'She doesn\'t like coffee.',
    options: ['don\'t', 'doesn\'t', 'isn\'t', 'won\'t'],
    correctAnswer: 'doesn\'t',
    explanation: 'Third person singular uses "doesn\'t" not "don\'t"',
  },
  // Stage 6: Prepositions
  {
    stage: 6,
    concept: 'Prepositions',
    brokenSentence: 'The book is in the table.',
    correctSentence: 'The book is on the table.',
    options: ['in', 'on', 'at', 'by'],
    correctAnswer: 'on',
    explanation: 'Use "on" for surfaces, "in" for containers',
  },
  // Stage 7: Comparatives
  {
    stage: 7,
    concept: 'Comparatives',
    brokenSentence: 'This car is more fast than that one.',
    correctSentence: 'This car is faster than that one.',
    options: ['more fast', 'faster', 'fastest', 'most fast'],
    correctAnswer: 'faster',
    explanation: 'One-syllable adjectives use -er form, not "more"',
  },
  // Stage 8: Conditionals (basic)
  {
    stage: 8,
    concept: 'Conditionals',
    brokenSentence: 'If it will rain, we will stay home.',
    correctSentence: 'If it rains, we will stay home.',
    options: ['will rain', 'rains', 'rained', 'is raining'],
    correctAnswer: 'rains',
    explanation: 'First conditional: if + present simple, will + base form',
  },
  // Stage 9: Complex sentence structure
  {
    stage: 9,
    concept: 'Complex Sentences',
    brokenSentence: 'Although she was tired, but she continued working.',
    correctSentence: 'Although she was tired, she continued working.',
    options: ['but', 'so', 'and', 'remove "but"'],
    correctAnswer: 'remove "but"',
    explanation: 'Don\'t use "but" after "although" - it\'s redundant',
  },
  // Stage 10: Boss level - mixed grammar
  {
    stage: 10,
    concept: 'Mixed Grammar Challenge',
    brokenSentence: 'The children was playing in park when it start raining.',
    correctSentence: 'The children were playing in the park when it started raining.',
    options: ['was / start', 'were / started', 'are / starts', 'is / starting'],
    correctAnswer: 'were / started',
    explanation: 'Plural subject needs "were", past tense needs "started"',
  },
]

export function getStageByNumber(stage: number): GrammarQuestStage | undefined {
  return GRAMMAR_QUEST_STAGES.find((s) => s.stage === stage)
}

export function getTotalStages(): number {
  return GRAMMAR_QUEST_STAGES.length
}

export function getShuffledOptions(stage: GrammarQuestStage): string[] {
  return shuffleArray(stage.options)
}

