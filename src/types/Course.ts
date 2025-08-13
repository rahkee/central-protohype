export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
}

export interface Quiz {
  id: number;
  questions: QuizQuestion[];
}

export interface Lesson {
  id: number;
  title: string;
  content: string;
  quiz: Quiz;
}

export interface TestQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
}

export interface Test {
  id: number;
  title: string;
  questions: TestQuestion[];
}

export interface Objective {
  id: number;
  title: string;
  description: string;
  lessons: Lesson[];
  tests: Test[];
}

export interface FinalTest {
  id: number;
  title: string;
  description: string;
  questions: TestQuestion[];
}

export interface Course {
  id: number;
  title: string;
  description: string;
  objectives: Objective[];
  finalTest: FinalTest;
}

export interface CourseMetadata {
  totalCourses: number;
  totalObjectives: number;
  totalLessons: number;
  totalQuizzes: number;
  totalTests: number;
  finalTests: number;
  lastUpdated: string;
}

export interface CourseDatabase {
  courses: Course[];
  metadata: CourseMetadata;
}
