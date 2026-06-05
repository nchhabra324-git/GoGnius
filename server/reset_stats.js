const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Profile = require('./models/Profile');

dotenv.config();

async function reset() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');
    const result = await Profile.updateMany({}, { $set: { streak: 0, totalXP: 0, englishPhase: 'Beginner', mathsPhase: 'Beginner', aptitudePhase: 'Beginner' } });
    console.log(`Updated ${result.modifiedCount} profiles to default stats.`);
    process.exit(0);
  } catch (e) {
    console.error(e);
    process.exit(1);
  }
}
reset();
