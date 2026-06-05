const User = require('../models/User');
const Profile = require('../models/Profile');
const LearningProgress = require('../models/LearningProgress');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

exports.register = async (req, res) => {
  try {
    const { name, email, phone, password, role } = req.body;
    
    let user = await User.findOne({ email });
    if (user) return res.status(400).json({ message: 'User already exists' });

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    user = new User({
      name, email, phone, password: hashedPassword, role
    });
    await user.save();

    // Create profile
    const profile = new Profile({
      user: user._id,
      name, email, phone
    });
    await profile.save();

    // Create learning progress records
    const subjects = ['English', 'Maths', 'Aptitude'];
    for (let subject of subjects) {
      await new LearningProgress({ user: user._id, subject }).save();
    }

    const payload = { userId: user._id, role: user.role };
    const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '7d' });

    res.status(201).json({ token, user: { id: user._id, name, email, role } });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: 'Invalid credentials' });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: 'Invalid credentials' });

    const payload = { userId: user._id, role: user.role };
    const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '7d' });

    // Update lastLoginDate and daysLoggedIn
    const profile = await Profile.findOne({ user: user._id });
    if (profile) {
      const now = new Date();
      profile.daysLoggedIn += 1;
      profile.lastLoginDate = now;
      await profile.save();
    }

    res.json({ token, user: { id: user._id, name: user.name, email, role: user.role } });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getMe = async (req, res) => {
  try {
    const user = await User.findById(req.user.userId).select('-password');
    res.json(user);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
