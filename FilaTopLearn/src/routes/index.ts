import { Router } from 'express';
import Quiz from '../components/Quiz';
import Lessons from '../components/Lessons';
import Details from '../components/Details';

const router = Router();

const quiz = new Quiz();
const lessons = new Lessons();
const details = new Details();

router.get('/quizzes', (req, res) => {
    res.json(quiz.getQuizzes());
});

router.post('/quizzes/start', (req, res) => {
    const quizId = req.body.quizId;
    const quizData = quiz.startQuiz(quizId);
    res.json(quizData);
});

router.post('/quizzes/submit', (req, res) => {
    const { quizId, answers } = req.body;
    const results = quiz.submitAnswer(quizId, answers);
    res.json(results);
});

router.get('/lessons', (req, res) => {
    res.json(lessons.listLessons());
});

router.get('/lessons/:id', (req, res) => {
    const lessonId = req.params.id;
    const content = lessons.getLessonContent(lessonId);
    res.json(content);
});

router.get('/details', (req, res) => {
    res.json(details.getDetails());
});

router.put('/details', (req, res) => {
    const updatedDetails = req.body;
    details.updateDetails(updatedDetails);
    res.json({ message: 'Details updated successfully' });
});

export default router;