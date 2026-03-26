export class Lessons {
    private lessons: { title: string; content: string }[];

    constructor() {
        this.lessons = [
            {
                title: "Introduction to English",
                content: "This lesson covers the basics of English grammar, vocabulary, and pronunciation."
            },
            {
                title: "Fundamentals of Information Technology",
                content: "This lesson introduces key concepts in IT, including hardware, software, and networking."
            },
            {
                title: "Data Analysis Basics",
                content: "Learn the foundational skills required for data analysis, including data collection and interpretation."
            }
        ];
    }

    public getLessonContent(title: string): string | undefined {
        const lesson = this.lessons.find(lesson => lesson.title === title);
        return lesson ? lesson.content : undefined;
    }

    public listLessons(): string[] {
        return this.lessons.map(lesson => lesson.title);
    }
}