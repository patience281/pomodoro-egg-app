'use client';
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Animal } from '../types';

interface NestComponentProps {
  animals: Animal[];
}

const NestComponent: React.FC<NestComponentProps> = ({ animals }) => {
  const [sortBy, setSortBy] = useState<'level' | 'time' | 'rarity'>('level');
  const [filterBy, setFilterBy] = useState<string>('all');
  const [selectedAnimal, setSelectedAnimal] = useState<Animal | null>(null);

  // 排序动物
  const sortedAnimals = [...animals].sort((a, b) => {
    switch (sortBy) {
      case 'level':
        return b.level - a.level;
      case 'time':
        return new Date(b.hatchDate).getTime() - new Date(a.hatchDate).getTime();
      case 'rarity':
        const rarityOrder = { 'legendary': 5, 'epic': 4, 'rare': 3, 'uncommon': 2, 'common': 1 };
        return rarityOrder[b.rarity as keyof typeof rarityOrder] - rarityOrder[a.rarity as keyof typeof rarityOrder];
      default:
        return 0;
    }
  });

  // 筛选动物
  const filteredAnimals = filterBy === 'all' 
    ? sortedAnimals 
    : sortedAnimals.filter(animal => animal.rarity === filterBy);

  // 稀有度标签样式
  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case 'common':
        return 'bg-gray-200 text-gray-800';
      case 'uncommon':
        return 'bg-green-200 text-green-800';
      case 'rare':
        return 'bg-blue-200 text-blue-800';
      case 'epic':
        return 'bg-purple-200 text-purple-800';
      case 'legendary':
        return 'bg-yellow-200 text-yellow-800';
      default:
        return 'bg-gray-200 text-gray-800';
    }
  };

  // 稀有度中文名称
  const getRarityName = (rarity: string) => {
    switch (rarity) {
      case 'common':
        return '普通';
      case 'uncommon':
        return 'uncommon';
      case 'rare':
        return '稀有';
      case 'epic':
        return '史诗';
      case 'legendary':
        return '传说';
      default:
        return rarity;
    }
  };

  return (
    <div className="w-full">
      {/* 排序和筛选选项 */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-2">
          <label className="text-sm font-medium text-gray-700">排序：</label>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as 'level' | 'time' | 'rarity')}
            className="px-3 py-1 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-[#FF6B35]"
          >
            <option value="level">按等级</option>
            <option value="time">按时间</option>
            <option value="rarity">按稀有度</option>
          </select>
        </div>
        <div className="flex items-center gap-2">
          <label className="text-sm font-medium text-gray-700">筛选：</label>
          <select
            value={filterBy}
            onChange={(e) => setFilterBy(e.target.value)}
            className="px-3 py-1 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-[#FF6B35]"
          >
            <option value="all">全部</option>
            <option value="common">普通</option>
            <option value="uncommon">uncommon</option>
            <option value="rare">稀有</option>
            <option value="epic">史诗</option>
            <option value="legendary">传说</option>
          </select>
        </div>
      </div>

      {/* 动物网格 */}
      {filteredAnimals.length === 0 ? (
        <div className="text-center py-12">
          <div className="text-6xl mb-4">🥚</div>
          <h3 className="text-xl font-bold text-gray-800 mb-2">你的窝里还没有动物</h3>
          <p className="text-gray-600">完成番茄钟并孵化蛋来收集动物吧！</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          <AnimatePresence>
            {filteredAnimals.map((animal) => (
              <motion.div
                key={animal.id}
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0, opacity: 0 }}
                transition={{ duration: 0.3 }}
                whileHover={{ scale: 1.05, y: -5 }}
                onClick={() => setSelectedAnimal(animal)}
                className="bg-white rounded-lg shadow-md overflow-hidden cursor-pointer transition-all hover:shadow-lg"
              >
                {/* 动物图片 */}
                <div className="h-40 bg-gray-100 flex items-center justify-center">
                  <div className="text-4xl">
                    {animal.level <= 3 ? '🐦' : 
                     animal.level <= 6 ? '🔥' : 
                     animal.level <= 8 ? '🦄' : '✨'}
                  </div>
                </div>

                {/* 动物信息 */}
                <div className="p-4">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-bold text-gray-800">{animal.name}</h4>
                    <div className={`px-2 py-1 rounded-full text-xs font-medium ${getRarityColor(animal.rarity)}`}>
                      {getRarityName(animal.rarity)}
                    </div>
                  </div>
                  <div className="text-sm text-gray-600 mb-1">
                    等级: {animal.level}
                  </div>
                  <div className="text-sm text-gray-600">
                    孵化于: {new Date(animal.hatchDate).toLocaleDateString()}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}

      {/* 动物详情模态框 */}
      <AnimatePresence>
        {selectedAnimal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
            onClick={() => setSelectedAnimal(null)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="bg-white rounded-lg shadow-xl max-w-md w-full"
              onClick={(e) => e.stopPropagation()}
            >
              {/* 模态框头部 */}
              <div className="flex justify-between items-center p-4 border-b">
                <h3 className="text-xl font-bold text-gray-800">动物详情</h3>
                <button
                  onClick={() => setSelectedAnimal(null)}
                  className="text-gray-500 hover:text-gray-700"
                >
                  ✕
                </button>
              </div>

              {/* 模态框内容 */}
              <div className="p-6">
                {/* 动物图片 */}
                <div className="flex justify-center mb-4">
                  <div className="text-8xl">
                    {selectedAnimal.level <= 3 ? '🐦' : 
                     selectedAnimal.level <= 6 ? '🔥' : 
                     selectedAnimal.level <= 8 ? '🦄' : '✨'}
                  </div>
                </div>

                {/* 动物信息 */}
                <div className="space-y-3">
                  <div>
                    <h4 className="text-lg font-bold text-gray-800">{selectedAnimal.name}</h4>
                    <div className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${getRarityColor(selectedAnimal.rarity)}`}>
                      {getRarityName(selectedAnimal.rarity)}
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <span className="text-sm text-gray-600">等级:</span>
                      <span className="font-medium ml-1">{selectedAnimal.level}</span>
                    </div>
                    <div>
                      <span className="text-sm text-gray-600">所需专注时间:</span>
                      <span className="font-medium ml-1">{selectedAnimal.focusTimeRequired} 小时</span>
                    </div>
                    <div className="col-span-2">
                      <span className="text-sm text-gray-600">孵化日期:</span>
                      <span className="font-medium ml-1">{new Date(selectedAnimal.hatchDate).toLocaleString()}</span>
                    </div>
                  </div>
                  <div>
                    <span className="text-sm text-gray-600">描述:</span>
                    <p className="mt-1 text-gray-700">{selectedAnimal.description}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default NestComponent;
