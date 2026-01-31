// 内存存储实现，用于MongoDB连接失败时的fallback

interface StorageItem {
  id: string;
  [key: string]: any;
}

class MemoryStorage<T extends StorageItem> {
  private items: T[] = [];

  // 生成唯一ID
  private generateId(): string {
    return Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
  }

  // 创建新项
  create(item: Omit<T, 'id'>): T {
    const newItem = {
      ...item,
      id: this.generateId()
    } as T;
    this.items.push(newItem);
    return newItem;
  }

  // 获取所有项
  findAll(): T[] {
    return this.items;
  }

  // 根据条件查找项
  findOne(condition: Partial<T>): T | undefined {
    return this.items.find(item => {
      return Object.entries(condition).every(([key, value]) => {
        return item[key] === value;
      });
    });
  }

  // 根据条件查找多个项
  find(condition: Partial<T>): T[] {
    return this.items.filter(item => {
      return Object.entries(condition).every(([key, value]) => {
        return item[key] === value;
      });
    });
  }

  // 根据ID查找项
  findById(id: string): T | undefined {
    return this.items.find(item => item.id === id);
  }

  // 根据ID更新项
  update(id: string, updates: Partial<T>): T | undefined {
    const index = this.items.findIndex(item => item.id === id);
    if (index === -1) {
      return undefined;
    }
    this.items[index] = {
      ...this.items[index],
      ...updates
    };
    return this.items[index];
  }

  // 根据ID删除项
  delete(id: string): boolean {
    const initialLength = this.items.length;
    this.items = this.items.filter(item => item.id !== id);
    return this.items.length < initialLength;
  }

  // 根据条件删除项
  deleteMany(condition: Partial<T>): number {
    const initialLength = this.items.length;
    this.items = this.items.filter(item => {
      return !Object.entries(condition).every(([key, value]) => {
        return item[key] === value;
      });
    });
    return initialLength - this.items.length;
  }

  // 清空存储
  clear(): void {
    this.items = [];
  }

  // 获取存储大小
  size(): number {
    return this.items.length;
  }
}

// 导出存储实例
export const userStorage = new MemoryStorage<any>();
export const pomodoroStorage = new MemoryStorage<any>();
export const animalStorage = new MemoryStorage<any>();
export const achievementStorage = new MemoryStorage<any>();

export default MemoryStorage;