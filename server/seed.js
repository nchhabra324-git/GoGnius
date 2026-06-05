const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const dotenv = require('dotenv');
const User = require('./models/User');
const Profile = require('./models/Profile');
const LearningProgress = require('./models/LearningProgress');

dotenv.config();

const users = [
  { name: 'Alex Johnson', email: 'alex@guest.com', phone: '555-0101', password: 'password123', role: 'student' },
  { name: 'Maria Garcia', email: 'maria@guest.com', phone: '555-0102', password: 'password123', role: 'student' },
  { name: 'David Chen', email: 'david@guest.com', phone: '555-0103', password: 'password123', role: 'student' },
  { name: 'Sarah Smith', email: 'sarah@guest.com', phone: '555-0104', password: 'password123', role: 'student' },
  { name: 'Admin Master', email: 'admin@gognius.com', phone: '555-9999', password: 'adminpassword', role: 'admin' }
];

async function seed() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');
    
    for (let u of users) {
      const exists = await User.findOne({ email: u.email });
      if (exists) {
        console.log(`User ${u.email} already exists. Skipping.`);
        continue;
      }
      
      const salt = await bcrypt.genSalt(10);
      const hashed = await bcrypt.hash(u.password, salt);
      
      const user = new User({ ...u, password: hashed });
      await user.save();
      
      const profile = new Profile({
        user: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        totalXP: Math.floor(Math.random() * 500),
        streak: Math.floor(Math.random() * 10)
      });
      await profile.save();
      
      for (let sub of ['English', 'Maths', 'Aptitude']) {
        await new LearningProgress({ user: user._id, subject: sub }).save();
      }
      
      console.log(`Seeded user: ${u.email}`);
    }
    console.log('Seeding complete.');
    process.exit(0);
  } catch (e) {
    console.error(e);
    process.exit(1);
  }
}

seed();
