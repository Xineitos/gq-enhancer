export interface PracticeQuestion {
  question: string;
  options: string[];
  correct: number;
  explanation: string;
}

export interface PracticeSet {
  slug: string;
  questions: PracticeQuestion[];
}
