import { UserData, Animal, Achievement, Pomodoro } from '../types';

const API_BASE_URL = 'http://localhost:5000/api';

// 用户相关API
export const userApi = {
  async getCurrentUser(): Promise<UserData> {
    try {
      const response = await fetch(`${API_BASE_URL}/users`);
      if (!response.ok) {
        // 如果用户不存在，创建新用户
        if (response.status === 404) {
          return await this.createUser();
        }
        throw new Error('Failed to get user');
      }
      return await response.json();
    } catch (error) {
      // 模拟数据，用于开发测试
      return {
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
      };
    }
  },

  async createUser(): Promise<UserData> {
    try {
      const response = await fetch(`${API_BASE_URL}/users`, {
        method: 'POST'
      });
      if (!response.ok) {
        throw new Error('Failed to create user');
      }
      return await response.json();
    } catch (error) {
      // 模拟数据
      return {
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
      };
    }
  },

  async updateUser(userData: Partial<UserData>): Promise<UserData> {
    try {
      const response = await fetch(`${API_BASE_URL}/users/1`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(userData)
      });
      if (!response.ok) {
        throw new Error('Failed to update user');
      }
      return await response.json();
    } catch (error) {
      // 模拟数据
      return {
        id: '1',
        totalFocusTime: userData.totalFocusTime || 0,
        completedPomodoros: userData.completedPomodoros || 0,
        currentLevel: userData.currentLevel || 1,
        experience: userData.experience || 0,
        unlockedEggs: userData.unlockedEggs || [1],
        nest: userData.nest || [],
        achievements: userData.achievements || [],
        streakDays: userData.streakDays || 0,
        lastActiveDate: userData.lastActiveDate || new Date().toISOString().split('T')[0]
      };
    }
  }
};

// 番茄钟相关API
export const pomodoroApi = {
  async createPomodoro(pomodoro: Omit<Pomodoro, 'id'>): Promise<Pomodoro> {
    try {
      const response = await fetch(`${API_BASE_URL}/pomodoros`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(pomodoro)
      });
      if (!response.ok) {
        throw new Error('Failed to create pomodoro');
      }
      return await response.json();
    } catch (error) {
      // 模拟数据
      return {
        id: Date.now().toString(),
        ...pomodoro
      };
    }
  },

  async getUserPomodoros(userId: string): Promise<Pomodoro[]> {
    try {
      const response = await fetch(`${API_BASE_URL}/pomodoros/user/${userId}`);
      if (!response.ok) {
        throw new Error('Failed to get pomodoros');
      }
      return await response.json();
    } catch (error) {
      // 模拟数据
      return [];
    }
  }
};

// 窝相关API
export const nestApi = {
  async addAnimal(animal: Omit<Animal, 'id'>): Promise<Animal> {
    try {
      const response = await fetch(`${API_BASE_URL}/nest`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(animal)
      });
      if (!response.ok) {
        throw new Error('Failed to add animal');
      }
      return await response.json();
    } catch (error) {
      // 模拟数据
      return {
        id: Date.now().toString(),
        ...animal
      };
    }
  },

  async getUserAnimals(userId: string): Promise<Animal[]> {
    try {
      const response = await fetch(`${API_BASE_URL}/nest/user/${userId}`);
      if (!response.ok) {
        throw new Error('Failed to get animals');
      }
      return await response.json();
    } catch (error) {
      // 模拟数据
      return [];
    }
  }
};

// 成就相关API
export const achievementApi = {
  async addAchievement(achievement: Omit<Achievement, 'id'>): Promise<Achievement> {
    try {
      const response = await fetch(`${API_BASE_URL}/achievements`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(achievement)
      });
      if (!response.ok) {
        throw new Error('Failed to add achievement');
      }
      return await response.json();
    } catch (error) {
      // 模拟数据
      return {
        id: Date.now().toString(),
        ...achievement
      };
    }
  },

  async getUserAchievements(userId: string): Promise<Achievement[]> {
    try {
      const response = await fetch(`${API_BASE_URL}/achievements/user/${userId}`);
      if (!response.ok) {
        throw new Error('Failed to get achievements');
      }
      return await response.json();
    } catch (error) {
      // 模拟数据
      return [];
    }
  }
};
