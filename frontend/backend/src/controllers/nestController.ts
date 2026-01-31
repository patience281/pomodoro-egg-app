import { Request, Response } from 'express';
import Animal from '../models/Animal';
import { animalStorage } from '../utils/memoryStorage';

// 添加动物到窝
export const addAnimal = async (req: Request, res: Response) => {
  try {
    // 尝试保存到数据库
    try {
      const animal = new Animal(req.body);
      await animal.save();
      return res.json(animal);
    } catch (dbError) {
      // 数据库错误，使用内存存储
      console.log('Database error, using memory storage:', (dbError as Error).message);
    }

    // 使用内存存储
    const animal = animalStorage.create(req.body);
    res.json(animal);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

// 获取用户动物列表
export const getUserAnimals = async (req: Request, res: Response) => {
  try {
    // 尝试从数据库获取
    try {
      const animals = await Animal.find({ userId: req.params.userId });
      if (animals.length > 0) {
        return res.json(animals);
      }
    } catch (dbError) {
      // 数据库错误，尝试从内存存储获取
      console.log('Database error, using memory storage:', (dbError as Error).message);
    }

    // 从内存存储获取
    const animals = animalStorage.find({ userId: req.params.userId });
    res.json(animals);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};