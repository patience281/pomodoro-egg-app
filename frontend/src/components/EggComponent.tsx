'use client';
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface EggComponentProps {
  totalFocusTime: number; // 总专注时间（分钟）
  onHatch: (level: number) => void;
}

// 蛋的等级配置
interface EggConfig {
  level: number;
  name: string;
  requiredFocusTime: number; // 所需专注时间（小时）
  rarity: 'common' | 'uncommon' | 'rare' | 'epic' | 'legendary';
  color: string;
  hatchTime: number; // 孵化动画时间（毫秒）
  animalName: string;
  animalDescription: string;
}

const eggConfigs: EggConfig[] = [
  { level: 1, name: '普通蛋', requiredFocusTime: 0, rarity: 'common', color: '#F8D7DA', hatchTime: 1000, animalName: '小鸡', animalDescription: '一只可爱的小鸡，是你专注的开始。' },
  { level: 2, name: '斑点蛋', requiredFocusTime: 1, rarity: 'common', color: '#FFF3CD', hatchTime: 1200, animalName: '小鸟', animalDescription: '一只活泼的小鸟，象征着你的进步。' },
  { level: 3, name: '蓝色蛋', requiredFocusTime: 3, rarity: 'uncommon', color: '#CCE5FF', hatchTime: 1500, animalName: '鹦鹉', animalDescription: '一只色彩鲜艳的鹦鹉，代表着你的成长。' },
  { level: 4, name: '绿色蛋', requiredFocusTime: 6, rarity: 'uncommon', color: '#D4EDDA', hatchTime: 1800, animalName: '翠鸟', animalDescription: '一只优雅的翠鸟，象征着你的专注。' },
  { level: 5, name: '紫色蛋', requiredFocusTime: 10, rarity: 'rare', color: '#E2D5F3', hatchTime: 2000, animalName: '凤凰 (幼鸟)', animalDescription: '一只凤凰幼鸟，预示着你的潜力。' },
  { level: 6, name: '金色蛋', requiredFocusTime: 15, rarity: 'rare', color: '#FFF3CD', hatchTime: 2200, animalName: '凤凰 (青年)', animalDescription: '一只青年凤凰，展示着你的坚持。' },
  { level: 7, name: '彩虹蛋', requiredFocusTime: 20, rarity: 'epic', color: '#FFD1DC', hatchTime: 2500, animalName: '凤凰 (成年)', animalDescription: '一只成年凤凰，象征着你的成就。' },
  { level: 8, name: '钻石蛋', requiredFocusTime: 25, rarity: 'epic', color: '#E3F2FD', hatchTime: 2800, animalName: '独角兽 (幼崽)', animalDescription: '一只独角兽幼崽，代表着你的独特。' },
  { level: 9, name: '水晶蛋', requiredFocusTime: 30, rarity: 'legendary', color: '#F3E5F5', hatchTime: 3000, animalName: '独角兽 (成年)', animalDescription: '一只成年独角兽，象征着你的卓越。' },
  { level: 10, name: '神话蛋', requiredFocusTime: 40, rarity: 'legendary', color: '#E0F7FA', hatchTime: 3500, animalName: '神圣独角兽', animalDescription: '一只神圣独角兽，代表着你的传奇。' },
];

const EggComponent: React.FC<EggComponentProps> = ({ totalFocusTime, onHatch }) => {
  const [isHatching, setIsHatching] = useState(false);
  const [currentLevel, setCurrentLevel] = useState(1);
  const [currentConfig, setCurrentConfig] = useState<EggConfig>(eggConfigs[0]);

  // 计算当前蛋的等级
  useEffect(() => {
    const focusTimeHours = totalFocusTime / 60;
    const sortedConfigs = [...eggConfigs].sort((a, b) => b.requiredFocusTime - a.requiredFocusTime);
    const config = sortedConfigs.find(config => focusTimeHours >= config.requiredFocusTime) || eggConfigs[0];
    
    if (config.level !== currentLevel) {
      setCurrentLevel(config.level);
      setCurrentConfig(config);
    }
  }, [totalFocusTime, currentLevel]);

  // 处理孵化
  const handleHatch = () => {
    if (!isHatching) {
      setIsHatching(true);
      
      // 孵化动画结束后通知父组件
      setTimeout(() => {
        onHatch(currentLevel);
        setIsHatching(false);
      }, currentConfig.hatchTime);
    }
  };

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

  return (
    <div className="w-full max-w-md mx-auto">
      {/* 蛋的信息 */}
      <div className="text-center mb-6">
        <h3 className="text-xl font-bold text-gray-800">{currentConfig.name}</h3>
        <div className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${getRarityColor(currentConfig.rarity)}`}>
          {currentConfig.rarity === 'common' ? '普通' : 
           currentConfig.rarity === 'uncommon' ? ' uncommon' :
           currentConfig.rarity === 'rare' ? '稀有' :
           currentConfig.rarity === 'epic' ? '史诗' : '传说'}
        </div>
      </div>

      {/* 蛋的显示 */}
      <div className="flex justify-center mb-8">
        <AnimatePresence>
          {!isHatching ? (
            <motion.div
              key="egg"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              transition={{ duration: 0.5 }}
              className="relative"
            >
              {/* 蛋的主体 */}
              <motion.div
                animate={{ 
                  y: [0, -5, 0],
                  rotate: [0, 1, 0, -1, 0]
                }}
                transition={{ 
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                style={{ backgroundColor: currentConfig.color }}
                className="w-40 h-56 rounded-full border-4 border-white shadow-lg flex items-center justify-center"
              >
                {/* 蛋的纹理 */}
                <div className="absolute inset-0 rounded-full opacity-20">
                  {currentLevel > 1 && (
                    <div className="w-full h-full bg-gradient-to-br from-transparent to-white rounded-full"></div>
                  )}
                </div>
              </motion.div>

              {/* 蛋的光芒（高级蛋） */}
              {currentLevel >= 5 && (
                <motion.div
                  animate={{ 
                    scale: [1, 1.1, 1],
                    opacity: [0.3, 0.6, 0.3]
                  }}
                  transition={{ 
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                  style={{ 
                    backgroundColor: currentConfig.color,
                    filter: 'blur(20px)'
                  }}
                  className="absolute inset-0 rounded-full"
                ></motion.div>
              )}
            </motion.div>
          ) : (
            <motion.div
              key="hatching"
              initial={{ scale: 1, opacity: 1 }}
              animate={{ scale: [1, 1.1, 0.9, 1.2], opacity: [1, 0.8, 0.6, 0] }}
              transition={{ duration: currentConfig.hatchTime / 1000 }}
              className="relative"
            >
              {/* 蛋的主体 */}
              <div
                style={{ backgroundColor: currentConfig.color }}
                className="w-40 h-56 rounded-full border-4 border-white shadow-lg flex items-center justify-center"
              >
                {/* 破裂效果 */}
                <motion.div
                  animate={{ 
                    scale: [0, 1.5],
                    opacity: [0, 1, 0]
                  }}
                  transition={{ duration: currentConfig.hatchTime / 1000 }}
                  className="absolute inset-0 flex items-center justify-center"
                >
                  <div className="text-6xl font-bold text-white opacity-80">✨</div>
                </motion.div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* 孵化按钮 */}
      <div className="text-center">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleHatch}
          disabled={isHatching}
          className={`px-8 py-3 rounded-full font-medium transition-colors ${isHatching ? 'bg-gray-300 text-gray-500 cursor-not-allowed' : 'bg-[#4ECDC4] text-white hover:bg-[#7BD8D0]'}`}
        >
          {isHatching ? '孵化中...' : '孵化'}
        </motion.button>
      </div>
    </div>
  );
};

export default EggComponent;
