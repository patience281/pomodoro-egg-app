import mongoose from 'mongoose';

const PomodoroSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  startTime: {
    type: Date,
    required: true
  },
  endTime: {
    type: Date,
    required: true
  },
  duration: {
    type: Number,
    required: true // 持续时间（分钟）
  },
  type: {
    type: String,
    enum: ['focus', 'shortBreak', 'longBreak'],
    required: true
  },
  completed: {
    type: Boolean,
    default: true
  }
});

export default mongoose.model('Pomodoro', PomodoroSchema);