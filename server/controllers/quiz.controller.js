const Quiz = require('../models/Quiz');

exports.uploadQuiz = async (req, res) => {
  try {
    const { subject, chapterId, topic, questions } = req.body;
    let quiz = await Quiz.findOne({ subject, topic });
    if (quiz) {
      quiz.questions = questions;
      quiz.chapterId = chapterId;
      await quiz.save();
    } else {
      quiz = new Quiz({ subject, chapterId, topic, questions });
      await quiz.save();
    }
    res.status(200).json({ message: 'Quiz uploaded successfully', quiz });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getQuiz = async (req, res) => {
  try {
    const { subject, topic } = req.params;
    const quiz = await Quiz.findOne({ subject, topic });
    if (!quiz) return res.status(404).json({ message: 'Quiz not found' });
    res.json(quiz);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
