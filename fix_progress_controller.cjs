const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'server', 'controllers', 'progress.controller.js');
let content = fs.readFileSync(filePath, 'utf-8');

const target = `// Record a completed topic and check chapter completion
exports.completeTopic = async (req, res) => {
  try {
    const { subject, topic, incorrectQuestions } = req.body;
    let progress = await LearningProgress.findOne({ user: req.user.userId, subject });
    
    if (!progress) return res.status(404).json({ message: 'Progress not found' });

    // Add topic to completed if not there
    if (!progress.completedTopics.includes(topic)) {
      progress.completedTopics.push(topic);
    }

    // Save incorrect questions for this topic to review later
    if (incorrectQuestions && incorrectQuestions.length > 0) {
      incorrectQuestions.forEach(q => {
        // Only push if it doesn't already exist to avoid duplicates
        const exists = progress.incorrectQuestions.find(ex => ex.prompt === q.prompt);
        if (!exists) {
          progress.incorrectQuestions.push({ ...q, topic });
        }
      });
    }

    await progress.save();

    // Update Streak and XP in Profile`;

const replacement = `// Record a completed topic and check chapter completion
exports.completeTopic = async (req, res) => {
  try {
    const { subject, topic, score, chapterId, chapterTopics, incorrectQuestions } = req.body;
    let progress = await LearningProgress.findOne({ user: req.user.userId, subject });
    
    if (!progress) return res.status(404).json({ message: 'Progress not found' });

    // 1. Add to attemptedTopics
    if (!progress.attemptedTopics.includes(topic)) {
      progress.attemptedTopics.push(topic);
    }

    // 2. If score >= 80, add to completedTopics
    if (score >= 80) {
      if (!progress.completedTopics.includes(topic)) {
        progress.completedTopics.push(topic);
      }
    }

    // 3. Check chapter completion and retries
    if (chapterTopics && chapterTopics.length > 0) {
      const allAttempted = chapterTopics.every(t => progress.attemptedTopics.includes(t));
      const allPassed = chapterTopics.every(t => progress.completedTopics.includes(t));

      if (allPassed) {
        // Chapter is completed!
        if (!progress.completedChapters.includes(chapterId)) {
          progress.completedChapters.push(chapterId);
        }
      } else if (allAttempted) {
        // All attempted but not all passed -> Retry failed topics
        // We remove the failed topics from attemptedTopics so they appear next
        const failedTopics = chapterTopics.filter(t => !progress.completedTopics.includes(t));
        progress.attemptedTopics = progress.attemptedTopics.filter(t => !failedTopics.includes(t));
      }
    }

    // Save incorrect questions for this topic to review later
    if (incorrectQuestions && incorrectQuestions.length > 0) {
      incorrectQuestions.forEach(q => {
        const exists = progress.incorrectQuestions.find(ex => ex.prompt === q.prompt);
        if (!exists) {
          progress.incorrectQuestions.push({ ...q, topic });
        }
      });
    }

    await progress.save();

    // Update Streak and XP in Profile`;

content = content.replace(target, replacement);

fs.writeFileSync(filePath, content);
console.log('Fixed progress.controller completeTopic');
