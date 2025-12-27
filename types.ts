export type ViewMode = 'chat' | 'planner' | 'evaluator' | 'questions';

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
  isError?: boolean;
}

export interface StudyPlanDay {
  day: string;
  focusTopic: string;
  tasks: string[];
  tips: string;
}

export interface EvaluationResult {
  score: number;
  maxMarks: number;
  feedback: string;
  missingKeywords: string[];
  improvedVersion: string;
}

export interface GeneratedQuestion {
  question: string;
  marks: number;
  type: 'Short' | 'Medium' | 'Long';
  hint: string;
}

export interface QuestionSet {
  topic: string;
  questions: GeneratedQuestion[];
}
