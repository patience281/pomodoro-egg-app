import { Request, Response } from 'express';
import User from '../models/User';
import { userStorage } from '../utils/memoryStorage';

// 获取用户信息
export const getUser = async (req: Request, res: Response) => {
  try {
    // 尝试从数据库获取
    try {
      const user = await User.findById(req.params.id);
      if (user) {
        return res.json(user);
      }
    } catch (dbError) {
      // 数据库错误，尝试从内存存储获取
      console.log('Database error, using memory storage:', (dbError as Error).message);
    }

    // 从内存存储获取
    const user = userStorage.findById(req.params.id as string);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

// 创建用户
export const createUser = async (req: Request, res: Response) => {
  try {
    // 尝试创建数据库用户
    try {
      const user = new User();
      await user.save();
      return res.json(user);
    } catch (dbError) {
      // 数据库错误，使用内存存储
      console.log('Database error, using memory storage:', (dbError as Error).message);
    }

    // 使用内存存储创建用户
    const user = userStorage.create({
      totalFocusTime: 0,
      completedPomodoros: 0,
      currentLevel: 1,
      experience: 0,
      unlockedEggs: [],
      streakDays: 0,
      lastActiveDate: new Date().toISOString().split('T')[0]
    });
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

// 更新用户信息
export const updateUser = async (req: Request, res: Response) => {
  try {
    const { totalFocusTime, completedPomodoros, currentLevel, experience, unlockedEggs, streakDays, lastActiveDate } = req.body;

    // 尝试更新数据库用户
    try {
      const user = await User.findById(req.params.id);
      if (user) {
        if (totalFocusTime !== undefined) user.totalFocusTime = totalFocusTime;
        if (completedPomodoros !== undefined) user.completedPomodoros = completedPomodoros;
        if (currentLevel !== undefined) user.currentLevel = currentLevel;
        if (experience !== undefined) user.experience = experience;
        if (unlockedEggs !== undefined) user.unlockedEggs = unlockedEggs;
        if (streakDays !== undefined) user.streakDays = streakDays;
        if (lastActiveDate !== undefined) user.lastActiveDate = lastActiveDate;

        await user.save();
        return res.json(user);
      }
    } catch (dbError) {
      // 数据库错误，尝试更新内存存储
      console.log('Database error, using memory storage:', (dbError as Error).message);
    }

    // 更新内存存储用户
    const user = userStorage.update(req.params.id as string, {
      totalFocusTime,
      completedPomodoros,
      currentLevel,
      experience,
      unlockedEggs,
      streakDays,
      lastActiveDate
    });

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json(user);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};