'use client';
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Achievement } from '../types';

interface AchievementWallProps {
  achievements: Achievement[];
}

const AchievementWall: React.FC<AchievementWallProps> = ({ achievements }) => {
  const [filterBy, setFilterBy] = useState<string>('all');

  // 筛选成就
  const filteredAchievements = filterBy === 'all' 
    ? achievements 
    : achievements.filter(achievement => achievement.type === filterBy);

  // 按解锁时间倒序排序
  const sortedAchievements = [...filteredAchievements].sort((a, b) => {
    return new Date(b.unlockedAt).getTime() - new Date(a.unlockedAt).getTime();
  });

  // 稀有度标签样式
  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case 'bronze':
        return 'bg-amber-200 text-amber-800';
      case 'silver':
        return 'bg-gray-200 text-gray-800';
      case 'gold':
        return 'bg-yellow-200 text-yellow-800';
      case 'platinum':
        return 'bg-blue-200 text-blue-800';
      default:
        return 'bg-gray-200 text-gray-800';
    }
  };

  // 稀有度中文名称
  const getRarityName = (rarity: string) => {
    switch (rarity) {
      case 'bronze':
        return '青铜';
      case 'silver':
        return '白银';
      case 'gold':
        return '黄金';
      case 'platinum':
        return '铂金';
      default:
        return rarity;
    }
  };

  // 成就类型中文名称
  const getTypeName = (type: string) => {
    switch (type) {
      case 'time':
        return '时间成就';
      case 'streak':
        return '连续成就';
      case 'challenge':
        return '挑战成就';
      case 'collection':
        return '收集成就';
      default:
        return type;
    }
  };

  return (
    <div className="w-full">
      {/* 筛选选项 */}
      <div className="flex flex-wrap items-center gap-4 mb-8">
        <div className="flex items-center gap-2">
          <label className="text-sm font-medium text-gray-700">筛选：</label>
          <select
            value={filterBy}
            onChange={(e) => setFilterBy(e.target.value)}
            className="px-3 py-1 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-[#FF6B35]"
          >
            <option value="all">全部</option>
            <option value="time">时间成就</option>
            <option value="streak">连续成就</option>
            <option value="challenge">挑战成就</option>
            <option value="collection">收集成就</option>
          </select>
        </div>
      </div>

      {/* 成就时间线 */}
      {sortedAchievements.length === 0 ? (
        <div className="text-center py-12">
          <div className="text-6xl mb-4">🏆</div>
          <h3 className="text-xl font-bold text-gray-800 mb-2">你还没有解锁任何成就</h3>
          <p className="text-gray-600">继续专注，解锁更多成就！</p>
        </div>
      ) : (
        <div className="relative">
          {/* 时间线 */}
          <div className="absolute left-0 md:left-1/2 h-full w-0.5 bg-gray-200 transform md:translate-x-[-50%]"></div>

          {/* 成就列表 */}
          <div className="space-y-8">
            <AnimatePresence>
              {sortedAchievements.map((achievement, index) => (
                <motion.div
                  key={achievement.id}
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0, opacity: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  className={`relative flex flex-col ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} items-center md:items-start gap-4`}
                >
                  {/* 时间线节点 */}
                  <div className="absolute left-0 md:left-1/2 w-4 h-4 rounded-full bg-[#FF6B35] transform -translate-x-1/2 border-4 border-white shadow-md z-10"></div>

                  {/* 成就卡片 */}
                  <div className={`w-full md:w-[45%] bg-white rounded-lg shadow-md p-4 transition-all hover:shadow-lg`}>
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-bold text-gray-800">{achievement.name}</h4>
                      <div className={`px-2 py-1 rounded-full text-xs font-medium ${getRarityColor(achievement.rarity)}`}>
                        {getRarityName(achievement.rarity)}
                      </div>
                    </div>
                    <div className="text-sm text-gray-600 mb-2">
                      {achievement.description}
                    </div>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-gray-500">
                      <span className={`px-2 py-0.5 rounded-full bg-gray-100`}>
                        {getTypeName(achievement.type)}
                      </span>
                      <span>解锁于: {new Date(achievement.unlockedAt).toLocaleString()}</span>
                    </div>
                  </div>

                  {/* 空白占位（用于时间线布局） */}
                  <div className="w-full md:w-[45%]"></div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      )}
    </div>
  );
};

export default AchievementWall;
