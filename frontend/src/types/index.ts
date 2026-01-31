export interface UserData {
  id: string;
  totalFocusTime: number; // 总专注时间（分钟）
  completedPomodoros: number; // 完成的番茄钟数
  currentLevel: number; // 当前等级
  experience: number; // 当前等级经验值
  unlockedEggs: number[]; // 已解锁的蛋的等级
  nest: Animal[]; // 已孵化的动物
  achievements: Achievement[]; // 已获得的成就
  streakDays: number; // 连续使用天数
  lastActiveDate: string; // 最后活跃日期
}

export interface Animal {
  id: string;
  name: string; // 动物名称
  level: number; // 对应蛋的等级
  hatchDate: string; // 孵化日期
  focusTimeRequired: number; // 孵化所需专注时间（小时）
  description: string; // 动物描述
  imageUrl: string; // 动物图片URL
  rarity: 'common' | 'uncommon' | 'rare' | 'epic' | 'legendary'; // 稀有度
}

export interface Achievement {
  id: string;
  name: string; // 成就名称
  description: string; // 成就描述
  type: 'time' | 'streak' | 'challenge' | 'collection'; // 成就类型
  condition: number; // 解锁条件
  unlockedAt: string; // 解锁时间
  icon: string; // 成就图标
  rarity: 'bronze' | 'silver' | 'gold' | 'platinum'; // 稀有度
}

export interface Pomodoro {
  id: string;
  userId: string;
  startTime: string;
  endTime: string;
  duration: number; // 持续时间（分钟）
  type: 'focus' | 'shortBreak' | 'longBreak';
  completed: boolean;
}

export type TimerStatus = 'idle' | 'focus' | 'shortBreak' | 'longBreak' | 'paused';
