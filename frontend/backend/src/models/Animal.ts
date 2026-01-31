import mongoose from 'mongoose';

const AnimalSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  name: {
    type: String,
    required: true
  },
  level: {
    type: Number,
    required: true
  },
  hatchDate: {
    type: Date,
    required: true
  },
  focusTimeRequired: {
    type: Number,
    required: true // 孵化所需专注时间（小时）
  },
  description: {
    type: String,
    required: true
  },
  imageUrl: {
    type: String,
    required: true
  },
  rarity: {
    type: String,
    enum: ['common', 'uncommon', 'rare', 'epic', 'legendary'],
    required: true
  }
});

export default mongoose.model('Animal', AnimalSchema);