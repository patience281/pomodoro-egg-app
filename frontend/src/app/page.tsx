'use client';
import React, { useState, useEffect } from 'react';
import PomodoroTimer from '@/components/PomodoroTimer';
import EggComponent from '@/components/EggComponent';
import LevelSystem from '@/components/LevelSystem';
import { userApi, nestApi, achievementApi } from '@/services/api';
import { storageService } from '@/services/storage';
import { UserData, Animal, Achievement } from '@/types';

const HomePage: React.FC = () => {
  const [userData, setUserData] = useState<UserData>({
    id: '1',
    totalFocusTime: 0,
    completedPomodoros: 0,
    currentLevel: 1,
    experience: 0,
    unlockedEggs: [1],
    nest: [],
    achievements: [],
    streakDays: 0,
    lastActiveDate: new Date().toISOString().split('T')[0]
  });

  // 加载用户数据
  useEffect(() => {
    const loadUserData = async () => {
      // 首先尝试从LocalStorage加载
      const storedData = storageService.getUserData();
      if (storedData) {
        setUserData(storedData);
      } else {
        // 如果LocalStorage中没有数据，从API加载
        const data = await userApi.getCurrentUser();
        setUserData(data);
        // 保存到LocalStorage
        storageService.saveUserData(data);
      }
    };

    loadUserData();
  }, []);

  // 当用户数据变化时保存到LocalStorage
  useEffect(() => {
    storageService.saveUserData(userData);
  }, [userData]);

  // 处理番茄钟完成
  const handlePomodoroComplete = async () => {
    const newFocusTime = userData.totalFocusTime + 25; // 每个番茄钟25分钟
    const newCompletedPomodoros = userData.completedPomodoros + 1;

    // 更新用户数据
    const updatedUserData = {
      ...userData,
      totalFocusTime: newFocusTime,
      completedPomodoros: newCompletedPomodoros
    };

    setUserData(updatedUserData);
    await userApi.updateUser(updatedUserData);
  };

  // 处理孵化
  const handleHatch = async (level: number) => {
    // 蛋的配置
    const eggConfigs = [
      { level: 1, name: '普通蛋', requiredFocusTime: 0, rarity: 'common' as const, animalName: '小鸡', animalDescription: '一只可爱的小鸡，是你专注的开始。' },
      { level: 2, name: '斑点蛋', requiredFocusTime: 1, rarity: 'common' as const, animalName: '小鸟', animalDescription: '一只活泼的小鸟，象征着你的进步。' },
      { level: 3, name: '蓝色蛋', requiredFocusTime: 3, rarity: 'uncommon' as const, animalName: '鹦鹉', animalDescription: '一只色彩鲜艳的鹦鹉，代表着你的成长。' },
      { level: 4, name: '绿色蛋', requiredFocusTime: 6, rarity: 'uncommon' as const, animalName: '翠鸟', animalDescription: '一只优雅的翠鸟，象征着你的专注。' },
      { level: 5, name: '紫色蛋', requiredFocusTime: 10, rarity: 'rare' as const, animalName: '凤凰 (幼鸟)', animalDescription: '一只凤凰幼鸟，预示着你的潜力。' },
      { level: 6, name: '金色蛋', requiredFocusTime: 15, rarity: 'rare' as const, animalName: '凤凰 (青年)', animalDescription: '一只青年凤凰，展示着你的坚持。' },
      { level: 7, name: '彩虹蛋', requiredFocusTime: 20, rarity: 'epic' as const, animalName: '凤凰 (成年)', animalDescription: '一只成年凤凰，象征着你的成就。' },
      { level: 8, name: '钻石蛋', requiredFocusTime: 25, rarity: 'epic' as const, animalName: '独角兽 (幼崽)', animalDescription: '一只独角兽幼崽，代表着你的独特。' },
      { level: 9, name: '水晶蛋', requiredFocusTime: 30, rarity: 'legendary' as const, animalName: '独角兽 (成年)', animalDescription: '一只成年独角兽，象征着你的卓越。' },
      { level: 10, name: '神话蛋', requiredFocusTime: 40, rarity: 'legendary' as const, animalName: '神圣独角兽', animalDescription: '一只神圣独角兽，代表着你的传奇。' },
    ];

    const config = eggConfigs.find(c => c.level === level);
    if (!config) return;

    // 创建新动物
    const newAnimal: Omit<Animal, 'id'> = {
      name: config.animalName,
      level: config.level,
      hatchDate: new Date().toISOString(),
      focusTimeRequired: config.requiredFocusTime,
      description: config.animalDescription,
      imageUrl: '',
      rarity: config.rarity
    };

    // 添加动物到窝
    const addedAnimal = await nestApi.addAnimal(newAnimal);
    const updatedNest = [...userData.nest, addedAnimal];

    // 更新用户数据
    const updatedUserData = {
      ...userData,
      nest: updatedNest
    };

    setUserData(updatedUserData);
    await userApi.updateUser(updatedUserData);

    // 检查是否解锁收集成就
    checkAchievements(updatedNest);
  };

  // 检查成就
  const checkAchievements = async (nest: Animal[]) => {
    // 收集成就：孵化5种不同等级的动物
    if (new Set(nest.map(a => a.level)).size >= 5) {
      const achievementExists = userData.achievements.some(a => a.name === '收集者');
      if (!achievementExists) {
        const newAchievement: Omit<Achievement, 'id'> = {
          name: '收集者',
          description: '孵化5种不同等级的动物',
          type: 'collection',
          condition: 5,
          unlockedAt: new Date().toISOString(),
          icon: '',
          rarity: 'silver'
        };

        const addedAchievement = await achievementApi.addAchievement(newAchievement);
        const updatedAchievements = [...userData.achievements, addedAchievement];

        const updatedUserData = {
          ...userData,
          achievements: updatedAchievements
        };

        setUserData(updatedUserData);
        await userApi.updateUser(updatedUserData);
      }
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-6xl mx-auto">
        {/* 页面标题 */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">番茄钟孵化蛋</h1>
          <p className="text-gray-600">专注时间，孵化未来</p>
        </div>

        {/* 统计信息 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="bg-white rounded-lg shadow-md p-4">
            <h3 className="text-sm font-medium text-gray-600 mb-1">今日番茄钟</h3>
            <p className="text-2xl font-bold text-[#FF6B35]">{userData.completedPomodoros}</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-4">
            <h3 className="text-sm font-medium text-gray-600 mb-1">总专注时间</h3>
            <p className="text-2xl font-bold text-[#FF6B35]">{Math.floor(userData.totalFocusTime / 60)} 小时</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-4">
            <h3 className="text-sm font-medium text-gray-600 mb-1">连续使用</h3>
            <p className="text-2xl font-bold text-[#FF6B35]">{userData.streakDays} 天</p>
          </div>
        </div>

        {/* 主要内容 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* 番茄钟区域 */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <PomodoroTimer onPomodoroComplete={handlePomodoroComplete} />
          </div>

          {/* 孵化蛋区域 */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <EggComponent totalFocusTime={userData.totalFocusTime} onHatch={handleHatch} />
          </div>
        </div>

        {/* 等级系统区域 */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <LevelSystem totalFocusTime={userData.totalFocusTime} />
        </div>

        {/* 快速统计 */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-bold text-gray-800 mb-4">快速统计</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="text-3xl mb-1">{userData.nest.length}</div>
              <div className="text-sm text-gray-600">已孵化动物</div>
            </div>
            <div className="text-center">
              <div className="text-3xl mb-1">{userData.achievements.length}</div>
              <div className="text-sm text-gray-600">已解锁成就</div>
            </div>
            <div className="text-center">
              <div className="text-3xl mb-1">{userData.unlockedEggs.length}</div>
              <div className="text-sm text-gray-600">已解锁蛋</div>
            </div>
            <div className="text-center">
              <div className="text-3xl mb-1">{userData.currentLevel}</div>
              <div className="text-sm text-gray-600">当前等级</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
