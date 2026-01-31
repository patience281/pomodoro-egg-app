import { UserData } from '@/types';

const STORAGE_KEY = 'pomodoro-egg-user-data';

export const storageService = {
  // 保存用户数据到LocalStorage
  saveUserData: (userData: UserData): void => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(userData));
    } catch (error) {
      console.error('Error saving user data to localStorage:', error);
    }
  },

  // 从LocalStorage获取用户数据
  getUserData: (): UserData | null => {
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      return data ? JSON.parse(data) : null;
    } catch (error) {
      console.error('Error getting user data from localStorage:', error);
      return null;
    }
  },

  // 清除LocalStorage中的用户数据
  clearUserData: (): void => {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (error) {
      console.error('Error clearing user data from localStorage:', error);
    }
  },

  // 检查LocalStorage是否可用
  isStorageAvailable: (): boolean => {
    try {
      const testKey = '__storage_test__';
      localStorage.setItem(testKey, testKey);
      localStorage.removeItem(testKey);
      return true;
    } catch (error) {
      return false;
    }
  }
};
