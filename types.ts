import { ReactNode } from 'react';

export interface QuizQuestion {
  question: string;
  options: string[];
  correct: number; // Index of the correct answer
}

export interface TopicSection {
  title: string;
  text: string;
  code?: string; // Optional code snippet
}

export interface Topic {
  id: string;
  title: string;
  description: string;
  icon: ReactNode; // SVG Component
  content: TopicSection[];
  quiz: QuizQuestion[];
}

export type ViewState = 'HOME' | string; // 'HOME' or topic ID