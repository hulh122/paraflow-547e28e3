// Common types for the application
export interface User {
  id: string;
  name: string;
  email: string;
}

// Math Error related types
export interface MathError {
  id: string;
  title: string;
  content: string;
  userAnswer?: string;
  correctAnswer?: string;
  knowledgePoints: string;
  date: string;
  errorNumber: string;
}