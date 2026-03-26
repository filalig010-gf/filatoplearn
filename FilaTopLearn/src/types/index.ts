export interface QuizQuestion {
    question: string;
    options: string[];
    correctAnswer: string;
}

export interface Lesson {
    title: string;
    content: string;
    resources?: string[];
}