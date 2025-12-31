import type { MatchWordsLevel } from './types'

export const MATCH_WORDS_LEVELS: MatchWordsLevel[] = [
  // Level 1: Simple text matching
  {
    level: 1,
    englishWord: 'Apple',
    options: [
      { id: '1', text: 'سیب', isCorrect: true },
      { id: '2', text: 'موز', isCorrect: false },
      { id: '3', text: 'نارنجی', isCorrect: false },
    ],
    difficulty: 'easy',
    type: 'text',
  },
  // Level 2: Text matching
  {
    level: 2,
    englishWord: 'Book',
    options: [
      { id: '1', text: 'کتاب', isCorrect: true },
      { id: '2', text: 'قلم', isCorrect: false },
      { id: '3', text: 'میز', isCorrect: false },
    ],
    difficulty: 'easy',
    type: 'text',
  },
  // Level 3: Text matching
  {
    level: 3,
    englishWord: 'Water',
    options: [
      { id: '1', text: 'آب', isCorrect: true },
      { id: '2', text: 'آتش', isCorrect: false },
      { id: '3', text: 'هوا', isCorrect: false },
    ],
    difficulty: 'easy',
    type: 'text',
  },
  // Level 4: Mixed difficulty
  {
    level: 4,
    englishWord: 'House',
    options: [
      { id: '1', text: 'خانه', isCorrect: true },
      { id: '2', text: 'ماشین', isCorrect: false },
      { id: '3', text: 'درخت', isCorrect: false },
    ],
    difficulty: 'medium',
    type: 'text',
  },
  // Level 5: Medium difficulty
  {
    level: 5,
    englishWord: 'Beautiful',
    options: [
      { id: '1', text: 'زیبا', isCorrect: true },
      { id: '2', text: 'زشت', isCorrect: false },
      { id: '3', text: 'بزرگ', isCorrect: false },
    ],
    difficulty: 'medium',
    type: 'text',
  },
  // Level 6: Hard difficulty
  {
    level: 6,
    englishWord: 'Knowledge',
    options: [
      { id: '1', text: 'دانش', isCorrect: true },
      { id: '2', text: 'مهارت', isCorrect: false },
      { id: '3', text: 'تجربه', isCorrect: false },
    ],
    difficulty: 'hard',
    type: 'text',
  },
  // Level 7: Hard difficulty
  {
    level: 7,
    englishWord: 'Courage',
    options: [
      { id: '1', text: 'شجاعت', isCorrect: true },
      { id: '2', text: 'ترس', isCorrect: false },
      { id: '3', text: 'امید', isCorrect: false },
    ],
    difficulty: 'hard',
    type: 'text',
  },
  // Level 8: Hard difficulty
  {
    level: 8,
    englishWord: 'Opportunity',
    options: [
      { id: '1', text: 'فرصت', isCorrect: true },
      { id: '2', text: 'مشکل', isCorrect: false },
      { id: '3', text: 'راه حل', isCorrect: false },
    ],
    difficulty: 'hard',
    type: 'text',
  },
  // Level 9: Very hard
  {
    level: 9,
    englishWord: 'Perseverance',
    options: [
      { id: '1', text: 'پشتکار', isCorrect: true },
      { id: '2', text: 'تنبلی', isCorrect: false },
      { id: '3', text: 'عجله', isCorrect: false },
    ],
    difficulty: 'hard',
    type: 'text',
  },
  // Level 10: Final challenge
  {
    level: 10,
    englishWord: 'Achievement',
    options: [
      { id: '1', text: 'دستاورد', isCorrect: true },
      { id: '2', text: 'شکست', isCorrect: false },
      { id: '3', text: 'تلاش', isCorrect: false },
    ],
    difficulty: 'hard',
    type: 'text',
  },
]

export function getLevelByNumber(level: number): MatchWordsLevel | undefined {
  return MATCH_WORDS_LEVELS.find((l) => l.level === level)
}

export function getTotalLevels(): number {
  return MATCH_WORDS_LEVELS.length
}

export function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array]
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
  }
  return shuffled
}

