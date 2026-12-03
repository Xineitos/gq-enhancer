export interface TestQuestion {
  question: string;
  code?: string;
  options: string[];
  correct: number;
  explanation: string;
  reviewSlug: string;
}

export interface TopicTestSet {
  slug: string;
  variants: [TestQuestion[], TestQuestion[], TestQuestion[]];
}

export interface MasterTestSet {
  subject: "javascript" | "react" | "combined";
  variants: [TestQuestion[], TestQuestion[], TestQuestion[], TestQuestion[], TestQuestion[]];
}
