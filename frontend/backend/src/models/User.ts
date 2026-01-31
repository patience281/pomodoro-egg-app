import mongoose from 'mongoose';

const UserSchema = new mongoose.Schema({
  totalFocusTime: {
    type: Number,
    default: 0
  },
  completedPomodoros: {
    type: Number,
    default: 0
  },
  currentLevel: {
    type: Number,
    default: 1
  },
  experience: {
    type: Number,
    default: 0
  },
  unlockedEggs: {
    type: [Number],
    default: []
  },
  streakDays: {
    type: Number,
    default: 0
  },
  lastActiveDate: {
    type: String,
    default: new Date().toISOString().split('T')[0]
  }
});

export default mongoose.model('User', UserSchema);