'use client';
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

interface LevelSystemProps {
  totalFocusTime: number; // 总专注时间（分钟）
  onLevelUp?: () => void;
}

const LevelSystem: React.FC<LevelSystemProps> = ({ totalFocusTime, onLevelUp }) => {
  const [currentLevel, setCurrentLevel] = useState(1);
  const [experience, setExperience] = useState(0);
  const [nextLevelExp, setNextLevelExp] = useState(100);

  // 计算经验值和等级
  useEffect(() => {
    // 每10分钟专注时间 = 1点经验值
    const newExperience = Math.floor(totalFocusTime / 10);
    let newLevel = 1;
    let requiredExp = 100;

    // 计算等级（简单的等级计算公式）
    while (newExperience >= requiredExp) {
      newLevel++;
      requiredExp = Math.floor(requiredExp * 1.5);
    }

    if (newLevel > currentLevel) {
      setCurrentLevel(newLevel);
      if (onLevelUp) {
        onLevelUp();
      }
    } else {
      setCurrentLevel(newLevel);
    }

    setExperience(newExperience);
    setNextLevelExp(requiredExp);
  }, [totalFocusTime, currentLevel, onLevelUp]);

  // 计算当前等级的经验值进度
  const getCurrentLevelExp = () => {
    let exp = experience;
    let level = 1;
    let requiredExp = 100;

    while (exp >= requiredExp) {
      exp -= requiredExp;
      level++;
      requiredExp = Math.floor(requiredExp * 1.5);
    }

    return exp;
  };

  const currentLevelExp = getCurrentLevelExp();
  const progress = (currentLevelExp / nextLevelExp) * 100;

  return (
    <div className="w-full max-w-md mx-auto">
      {/* 等级信息 */}
      <div className="text-center mb-4">
        <h3 className="text-lg font-bold text-gray-800">等级系统</h3>
        <div className="flex items-center justify-center gap-2">
          <span className="text-2xl font-bold text-[#FF6B35]">{currentLevel}</span>
          <span className="text-gray-600">级</span>
        </div>
      </div>

      {/* 经验值进度条 */}
      <div className="mb-6">
        <div className="flex justify-between text-sm text-gray-600 mb-2">
          <span>经验值</span>
          <span>{currentLevelExp} / {nextLevelExp}</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-4">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            style={{ backgroundColor: '#FF6B35' }}
            className="h-full rounded-full"
          />
        </div>
      </div>

      {/* 等级奖励信息 */}
      <div className="bg-gray-50 rounded-lg p-4">
        <h4 className="text-sm font-medium text-gray-700 mb-2">等级奖励</h4>
        <ul className="text-xs text-gray-600 space-y-1">
          <li>• 等级 1: 解锁普通蛋</li>
          <li>• 等级 3: 解锁斑点蛋</li>
          <li>• 等级 5: 解锁蓝色蛋</li>
          <li>• 等级 8: 解锁绿色蛋</li>
          <li>• 等级 12: 解锁紫色蛋</li>
          <li>• 等级 16: 解锁金色蛋</li>
          <li>• 等级 20: 解锁彩虹蛋</li>
          <li>• 等级 25: 解锁钻石蛋</li>
          <li>• 等级 30: 解锁水晶蛋</li>
          <li>• 等级 35: 解锁神话蛋</li>
        </ul>
      </div>
    </div>
  );
};

export default LevelSystem;
