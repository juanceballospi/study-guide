export interface Course {
    name: string;
    code: string;
    color: string;
    teacher: {
        avatar?: string
        name: string;
        email: string;
    };
    semester: string;
    year: string;
}

export type Color = "sky" | "indigo" | "slate" | "emerald" | "rose" | "gray" | "slate"

export interface Question {
  id: number;
  text: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export interface TestObj {
  id: string;
  title: string;
  questions: Question[];
}