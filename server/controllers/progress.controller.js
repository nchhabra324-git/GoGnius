const LearningProgress = require('../models/LearningProgress');
const Profile = require('../models/Profile');

// Get progress for a specific subject
exports.getProgress = async (req, res) => {
  try {
    const { subject } = req.params;
    const progress = await LearningProgress.findOne({ user: req.user.userId, subject });
    if (!progress) return res.status(404).json({ message: 'Progress not found' });
    res.json(progress);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Record a completed topic and check chapter completion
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

    // Update Streak and XP in Profile
    const profile = await Profile.findOne({ user: req.user.userId });
    if (profile) {
      const now = new Date();
      const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());

      if (!profile.lastStudyDate) {
        profile.streak = profile.streak === 0 ? 1 : profile.streak + 1; // Start streak if 0
      } else {
        const lastDate = new Date(profile.lastStudyDate);
        const lastStudy = new Date(lastDate.getFullYear(), lastDate.getMonth(), lastDate.getDate());
        const diffTime = Math.abs(today - lastStudy);
        const diffDays = Math.round(diffTime / (1000 * 60 * 60 * 24)); 
        
        if (diffDays === 1) {
          profile.streak += 1;
        } else if (diffDays > 1) {
          profile.streak = 1; // missed a day
        }
      }
      profile.lastStudyDate = now;
      profile.totalXP += 10; // Reward XP for completing a topic
      await profile.save();
    }

    res.json(progress);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Submit chapter mastery quiz (Must hit 80%)
exports.submitChapterQuiz = async (req, res) => {
  try {
    const { subject, chapterId, score } = req.body;
    let progress = await LearningProgress.findOne({ user: req.user.userId, subject });
    if (!progress) return res.status(404).json({ message: 'Progress not found' });

    // Find if chapter score already exists
    const scoreIndex = progress.chapterScores.findIndex(c => c.chapterId === chapterId);
    if (scoreIndex > -1) {
      progress.chapterScores[scoreIndex].attempts += 1;
      if (score > progress.chapterScores[scoreIndex].score) {
        progress.chapterScores[scoreIndex].score = score;
      }
    } else {
      progress.chapterScores.push({ chapterId, score, attempts: 1 });
    }

    // If score >= 80%, mark chapter as completed
    let chapterPassed = false;
    if (score >= 80) {
      chapterPassed = true;
      if (!progress.completedChapters.includes(chapterId)) {
        progress.completedChapters.push(chapterId);
        // Clear incorrect questions for this chapter since it's mastered
        progress.incorrectQuestions = progress.incorrectQuestions.filter(q => q.chapterId !== chapterId); 
      }
    }

    await progress.save();
    res.json({ progress, chapterPassed });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get today's study plan (calculates next uncompleted topic)
exports.getStudyPlan = async (req, res) => {
  try {
    const { subject } = req.params;
    const progress = await LearningProgress.findOne({ user: req.user.userId, subject });
    if (!progress) return res.status(404).json({ message: 'Progress not found' });

    // The frontend can fetch the roadmap JSON (or we can store it in DB, 
    // but for now we assume roadmap structure is known in the frontend)
    // The backend just returns the progress document.
    // The frontend logic can use `completedChapters` and `completedTopics`
    // to suggest the next topic. Or the backend can do it if roadmap data is passed.
    
    res.json({
      completedChapters: progress.completedChapters,
      completedTopics: progress.completedTopics,
      incorrectQuestions: progress.incorrectQuestions,
      currentPhase: progress.currentPhase
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
