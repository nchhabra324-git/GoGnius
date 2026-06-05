const Profile = require('../models/Profile');

exports.getProfile = async (req, res) => {
  try {
    const profile = await Profile.findOne({ user: req.user.userId });
    if (!profile) return res.status(404).json({ message: 'Profile not found' });
    res.json(profile);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.updateProfile = async (req, res) => {
  try {
    const { name, phone, photo } = req.body;
    let profile = await Profile.findOne({ user: req.user.userId });
    if (!profile) return res.status(404).json({ message: 'Profile not found' });

    if (name) profile.name = name;
    if (phone) profile.phone = phone;
    if (photo) profile.photo = photo;

    await profile.save();
    res.json(profile);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.addXP = async (req, res) => {
  try {
    const { xpAmount } = req.body;
    let profile = await Profile.findOne({ user: req.user.userId });
    if (!profile) return res.status(404).json({ message: 'Profile not found' });
    
    profile.totalXP += xpAmount;
    await profile.save();
    res.json({ totalXP: profile.totalXP });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
