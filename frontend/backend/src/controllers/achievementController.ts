import { Request, Response } from 'express';
import Achievement from '../models/Achievement';
import { achievementStorage } from '../utils/memoryStorage';

// 添加成就
export const addAchievement = async (req: Request, res: Response) => {
  try {
    // 尝试保存到数据库
    try {
      const achievement = new Achievement(req.body);
      await achievement.save();
      return res.json(achievement);
    } catch (dbError) {
      // 数据库错误，使用内存存储
      console.log('Database error, using memory storage:', (dbError as Error).message);
    }

    // 使用内存存储
    const achievement = achievementStorage.create(req.body);
    res.json(achievement);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

// 获取用户成就列表
export const getUserAchievements = async (req: Request, res: Response) => {
  try {
    // 尝试从数据库获取
    try {
      const achievements = await Achievement.find({ userId: req.params.userId });
      if (achievements.length > 0) {
        return res.json(achievements);
      }
    } catch (dbError) {
      // 数据库错误，尝试从内存存储获取
      console.log('Database error, using memory storage:', (dbError as Error).message);
    }

    // 从内存存储获取
    const achievements = achievementStorage.find({ userId: req.params.userId });
    res.json(achievements);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};