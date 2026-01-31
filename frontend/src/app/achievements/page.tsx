'use client';
import React from 'react';
import AchievementWall from '@/components/AchievementWall';
import { Achievement } from '@/types';

// 模拟数据
const mockAchievements: Achievement[] = [
  {
    id: '1',
    name: '初心者',
    description: '完成你的第一个番茄钟',
    type: 'time',
    condition: 1,
    unlockedAt: new Date().toISOString(),
    icon: '',
    rarity: 'bronze'
  },
  {
    id: '2',
    name: '专注新手',
    description: '累计专注10小时',
    type: 'time',
    condition: 10,
    unlockedAt: new Date().toISOString(),
    icon: '',
    rarity: 'bronze'
  },
  {
    id: '3',
    name: '连续使用',
    description: '连续使用3天',
    type: 'streak',
    condition: 3,
    unlockedAt: new Date().toISOString(),
    icon: '',
    rarity: 'silver'
  },
  {
    id: '4',
    name: '收集者',
    description: '孵化5种不同等级的动物',
    type: 'collection',
    condition: 5,
    unlockedAt: new Date().toISOString(),
    icon: '',
    rarity: 'silver'
  }
];

const AchievementsPage: React.FC = () => {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-6xl mx-auto">
        {/* 页面标题 */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">成就墙</h1>
          <p className="text-gray-600">查看你的专注成就和里程碑</p>
        </div>

        {/* 成就墙组件 */}
        <AchievementWall achievements={mockAchievements} />
      </div>
    </div>
  );
};

export default AchievementsPage;
