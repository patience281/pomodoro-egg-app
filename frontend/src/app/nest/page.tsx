'use client';
import React from 'react';
import NestComponent from '@/components/NestComponent';
import { Animal } from '@/types';

// 模拟数据
const mockAnimals: Animal[] = [
  {
    id: '1',
    name: '小鸡',
    level: 1,
    hatchDate: new Date().toISOString(),
    focusTimeRequired: 0,
    description: '一只可爱的小鸡，是你专注的开始。',
    imageUrl: '',
    rarity: 'common'
  },
  {
    id: '2',
    name: '小鸟',
    level: 2,
    hatchDate: new Date().toISOString(),
    focusTimeRequired: 1,
    description: '一只活泼的小鸟，象征着你的进步。',
    imageUrl: '',
    rarity: 'common'
  },
  {
    id: '3',
    name: '鹦鹉',
    level: 3,
    hatchDate: new Date().toISOString(),
    focusTimeRequired: 3,
    description: '一只色彩鲜艳的鹦鹉，代表着你的成长。',
    imageUrl: '',
    rarity: 'uncommon'
  }
];

const NestPage: React.FC = () => {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-6xl mx-auto">
        {/* 页面标题 */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">我的窝</h1>
          <p className="text-gray-600">查看你孵化的所有动物</p>
        </div>

        {/* 窝组件 */}
        <NestComponent animals={mockAnimals} />
      </div>
    </div>
  );
};

export default NestPage;
