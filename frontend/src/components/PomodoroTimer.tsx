'use client';
import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { TimerStatus } from '../types';

interface PomodoroTimerProps {
  onPomodoroComplete: () => void;
}

const PomodoroTimer: React.FC<PomodoroTimerProps> = ({ onPomodoroComplete }) => {
  // 常量定义
  const FOCUS_TIME = 25 * 60; // 25分钟（秒）
  const SHORT_BREAK_TIME = 5 * 60; // 5分钟（秒）
  const LONG_BREAK_TIME = 20 * 60; // 20分钟（秒）

  // 状态管理
  const [status, setStatus] = useState<TimerStatus>('idle');
  const [timeLeft, setTimeLeft] = useState(FOCUS_TIME);
  const [pomodoroCount, setPomodoroCount] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // 引用
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  // 计算总时间和进度
  const getTotalTime = () => {
    switch (status) {
      case 'focus':
        return FOCUS_TIME;
      case 'shortBreak':
        return SHORT_BREAK_TIME;
      case 'longBreak':
        return LONG_BREAK_TIME;
      default:
        return FOCUS_TIME;
    }
  };

  const progress = ((getTotalTime() - timeLeft) / getTotalTime()) * 100;

  // 格式化时间显示
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // 启动计时器
  const startTimer = () => {
    if (intervalRef.current) clearInterval(intervalRef.current);

    setStatus(status === 'idle' ? 'focus' : status);
    setIsPaused(false);

    intervalRef.current = setInterval(() => {
      setTimeLeft((prevTime) => {
        if (prevTime <= 1) {
          clearInterval(intervalRef.current!);
          handleTimerComplete();
          return 0;
        }
        return prevTime - 1;
      });
    }, 1000);
  };

  // 暂停计时器
  const pauseTimer = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      setIsPaused(true);
    }
  };

  // 重置计时器
  const resetTimer = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
    setStatus('idle');
    setTimeLeft(FOCUS_TIME);
    setIsPaused(false);
  };

  // 播放提示音
  const playNotificationSound = () => {
    try {
      const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();

      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);

      oscillator.frequency.setValueAtTime(800, audioContext.currentTime);
      oscillator.frequency.exponentialRampToValueAtTime(400, audioContext.currentTime + 0.5);

      gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);

      oscillator.start(audioContext.currentTime);
      oscillator.stop(audioContext.currentTime + 0.5);
    } catch (error) {
      console.error('Error playing notification sound:', error);
    }
  };

  // 处理计时器完成
  const handleTimerComplete = () => {
    // 播放提示音
    playNotificationSound();

    if (status === 'focus') {
      const newPomodoroCount = pomodoroCount + 1;
      setPomodoroCount(newPomodoroCount);
      onPomodoroComplete();

      // 每4个番茄钟后长休息
      if (newPomodoroCount % 4 === 0) {
        setStatus('longBreak');
        setTimeLeft(LONG_BREAK_TIME);
      } else {
        setStatus('shortBreak');
        setTimeLeft(SHORT_BREAK_TIME);
      }
    } else {
      // 休息结束后回到专注状态
      setStatus('focus');
      setTimeLeft(FOCUS_TIME);
    }

    // 自动开始下一个周期
    setTimeout(startTimer, 2000);
  };

  // 清理函数
  useEffect(() => {
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, []);

  // 获取状态文本
  const getStatusText = () => {
    switch (status) {
      case 'focus':
        return '专注时间';
      case 'shortBreak':
        return '短休息';
      case 'longBreak':
        return '长休息';
      case 'paused':
        return '已暂停';
      default:
        return '准备开始';
    }
  };

  return (
    <div className="w-full max-w-md mx-auto">


      {/* 状态显示 */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-6"
      >
        <h2 className="text-2xl font-bold text-[#FF6B35]">{getStatusText()}</h2>
        <p className="text-gray-600">已完成 {pomodoroCount} 个番茄钟</p>
      </motion.div>

      {/* 环形进度条 */}
      <div className="relative w-64 h-64 mx-auto mb-8">
        <svg className="w-full h-full" viewBox="0 0 100 100">
          {/* 背景圆环 */}
          <circle
            cx="50"
            cy="50"
            r="45"
            fill="none"
            stroke="#E5E7EB"
            strokeWidth="8"
          />
          {/* 进度圆环 */}
          <motion.circle
            cx="50"
            cy="50"
            r="45"
            fill="none"
            stroke="#FF6B35"
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={`${2 * Math.PI * 45}`}
            strokeDashoffset={`${2 * Math.PI * 45 * (1 - progress / 100)}`}
            initial={{ rotate: -90, transformOrigin: '50% 50%' }}
            animate={{ rotate: -90, transformOrigin: '50% 50%' }}
            transition={{ duration: 0.5, ease: 'linear' }}
          />
        </svg>
        {/* 时间显示 */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <motion.div
            key={timeLeft}
            initial={{ scale: 1.2, opacity: 0.8 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.3 }}
            className="text-5xl font-bold text-gray-800"
          >
            {formatTime(timeLeft)}
          </motion.div>
        </div>
      </div>

      {/* 控制按钮 */}
      <div className="flex justify-center gap-4">
        <AnimatePresence>
          {status === 'idle' ? (
            <motion.button
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              onClick={startTimer}
              className="px-8 py-3 bg-[#FF6B35] text-white rounded-full font-medium hover:bg-[#FF8A5B] transition-colors"
            >
              开始
            </motion.button>
          ) : (
            <>
              {!isPaused ? (
                <motion.button
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  onClick={pauseTimer}
                  className="px-6 py-3 bg-gray-200 text-gray-800 rounded-full font-medium hover:bg-gray-300 transition-colors"
                >
                  暂停
                </motion.button>
              ) : (
                <motion.button
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  onClick={startTimer}
                  className="px-6 py-3 bg-[#4ECDC4] text-white rounded-full font-medium hover:bg-[#7BD8D0] transition-colors"
                >
                  继续
                </motion.button>
              )}
              <motion.button
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                onClick={resetTimer}
                className="px-6 py-3 bg-gray-200 text-gray-800 rounded-full font-medium hover:bg-gray-300 transition-colors"
              >
                重置
              </motion.button>
            </>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default PomodoroTimer;
