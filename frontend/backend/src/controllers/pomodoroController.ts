import { Request, Response } from 'express';
import Pomodoro from '../models/Pomodoro';
import { pomodoroStorage } from '../utils/memoryStorage';

// 记录番茄钟
export const createPomodoro = async (req: Request, res: Response) => {
  try {
    // 尝试保存到数据库
    try {
      const pomodoro = new Pomodoro(req.body);
      await pomodoro.save();
      return res.json(pomodoro);
    } catch (dbError) {
      // 数据库错误，使用内存存储
      console.log('Database error, using memory storage:', (dbError as Error).message);
    }

    // 使用内存存储
    const pomodoro = pomodoroStorage.create(req.body);
    res.json(pomodoro);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

// 获取用户番茄钟记录
export const getUserPomodoros = async (req: Request, res: Response) => {
  try {
    // 尝试从数据库获取
    try {
      const pomodoros = await Pomodoro.find({ userId: req.params.userId });
      if (pomodoros.length > 0) {
        return res.json(pomodoros);
      }
    } catch (dbError) {
      // 数据库错误，尝试从内存存储获取
      console.log('Database error, using memory storage:', (dbError as Error).message);
    }

    // 从内存存储获取
    const pomodoros = pomodoroStorage.find({ userId: req.params.userId });
    res.json(pomodoros);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};