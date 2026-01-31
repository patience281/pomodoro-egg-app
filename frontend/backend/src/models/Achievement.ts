import mongoose from 'mongoose';

const AchievementSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  name: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  type: {
    type: String,
    enum: ['time', 'streak', 'challenge', 'collection'],
    required: true
  },
  condition: {
    type: Number,
    required: true
  },
  unlockedAt: {
    type: Date,
    required: true
  },
  icon: {
    type: String,
    required: true
  },
  rarity: {
    type: String,
    enum: ['bronze', 'silver', 'gold', 'platinum'],
    required: true
  }
});

export default mongoose.model('Achievement', AchievementSchema);