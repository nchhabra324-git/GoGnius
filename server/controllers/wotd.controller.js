const Wotd = require('../models/Wotd');

exports.uploadWotd = async (req, res) => {
  try {
    const { word, phonetic, def, example } = req.body;
    
    // Deactivate previous words
    await Wotd.updateMany({}, { isActive: false }); 

    const newWotd = new Wotd({ word, phonetic, def, example, isActive: true });
    await newWotd.save();

    res.status(200).json({ message: 'Word of the Day updated successfully', wotd: newWotd });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getWotd = async (req, res) => {
  try {
    const wotd = await Wotd.findOne({ isActive: true }).sort({ createdAt: -1 });
    if (!wotd) return res.status(404).json({ message: 'WOTD not found' });
    res.json(wotd);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
