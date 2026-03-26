class Quiz {
    private questions: any[];
    private currentQuestionIndex: number;
    private score: number;

    constructor(questions: any[]) {
        this.questions = questions;
        this.currentQuestionIndex = 0;
        this.score = 0;
    }

    startQuiz() {
        this.currentQuestionIndex = 0;
        this.score = 0;
        return this.getCurrentQuestion();
    }

    getCurrentQuestion() {
        return this.questions[this.currentQuestionIndex];
    }

    submitAnswer(answer: string) {
        const currentQuestion = this.getCurrentQuestion();
        if (currentQuestion.correctAnswer === answer) {
            this.score++;
        }
        this.currentQuestionIndex++;
        return this.currentQuestionIndex < this.questions.length ? this.getCurrentQuestion() : null;
    }

    getResults() {
        return {
            score: this.score,
            totalQuestions: this.questions.length,
        };
    }
}

export default Quiz;