# 番茄钟应用后端服务

## 项目简介

本项目是番茄钟应用的后端服务，提供用户管理、番茄钟记录、动物管理和成就管理等功能。支持MongoDB数据库存储，并在数据库连接失败时使用内存存储作为fallback，确保服务的可靠性。

## 技术栈

- Node.js
- Express
- MongoDB
- Mongoose
- TypeScript
- CORS
- JSON Web Token

## 项目结构

```
├── src/
│   ├── config/
│   │   └── db.ts            # 数据库配置
│   ├── controllers/
│   │   ├── userController.ts        # 用户控制器
│   │   ├── pomodoroController.ts    # 番茄钟控制器
│   │   ├── nestController.ts        # 窝控制器
│   │   └── achievementController.ts # 成就控制器
│   ├── models/
│   │   ├── User.ts            # 用户模型
│   │   ├── Pomodoro.ts         # 番茄钟模型
│   │   ├── Animal.ts           # 动物模型
│   │   └── Achievement.ts      # 成就模型
│   ├── routes/
│   │   ├── userRoutes.ts         # 用户路由
│   │   ├── pomodoroRoutes.ts     # 番茄钟路由
│   │   ├── nestRoutes.ts         # 窝路由
│   │   └── achievementRoutes.ts  # 成就路由
│   ├── utils/
│   │   └── memoryStorage.ts      # 内存存储实现
│   └── app.ts                    # 应用入口
├── .env                  # 环境变量配置
├── .env.example          # 环境变量示例
├── package.json          # 项目配置
├── tsconfig.json         # TypeScript配置
└── README.md             # 项目说明
```

## API 文档

### 用户相关API

| API路径 | 方法 | 功能描述 | 请求体 | 响应体 |
|---------|------|----------|--------|--------|
| /api/users | GET | 获取用户信息 | N/A | `{id, totalFocusTime, completedPomodoros, currentLevel, experience, unlockedEggs, streakDays, lastActiveDate}` |
| /api/users | POST | 创建用户 | `{}` | `{id, totalFocusTime, completedPomodoros, currentLevel, experience, unlockedEggs, streakDays, lastActiveDate}` |
| /api/users/:id | PUT | 更新用户信息 | `{totalFocusTime, completedPomodoros, currentLevel, experience, unlockedEggs, streakDays, lastActiveDate}` | `{id, totalFocusTime, completedPomodoros, currentLevel, experience, unlockedEggs, streakDays, lastActiveDate}` |

### 番茄钟相关API

| API路径 | 方法 | 功能描述 | 请求体 | 响应体 |
|---------|------|----------|--------|--------|
| /api/pomodoros | POST | 记录番茄钟 | `{userId, startTime, endTime, duration, type, completed}` | `{id, userId, startTime, endTime, duration, type, completed}` |
| /api/pomodoros/user/:userId | GET | 获取用户番茄钟记录 | N/A | `[{id, userId, startTime, endTime, duration, type, completed}]` |

### 窝相关API

| API路径 | 方法 | 功能描述 | 请求体 | 响应体 |
|---------|------|----------|--------|--------|
| /api/nest | POST | 添加动物到窝 | `{userId, name, level, hatchDate, focusTimeRequired, description, imageUrl, rarity}` | `{id, userId, name, level, hatchDate, focusTimeRequired, description, imageUrl, rarity}` |
| /api/nest/user/:userId | GET | 获取用户动物列表 | N/A | `[{id, userId, name, level, hatchDate, focusTimeRequired, description, imageUrl, rarity}]` |

### 成就相关API

| API路径 | 方法 | 功能描述 | 请求体 | 响应体 |
|---------|------|----------|--------|--------|
| /api/achievements | POST | 添加成就 | `{userId, name, description, type, condition, unlockedAt, icon, rarity}` | `{id, userId, name, description, type, condition, unlockedAt, icon, rarity}` |
| /api/achievements/user/:userId | GET | 获取用户成就列表 | N/A | `[{id, userId, name, description, type, condition, unlockedAt, icon, rarity}]` |

## 环境变量配置

复制 `.env.example` 文件为 `.env`，并根据实际情况修改配置：

```
# 数据库配置
MONGO_URI=mongodb://localhost:27017/pomodoro-app

# 服务器配置
PORT=5000

# JWT配置
JWT_SECRET=your-secret-key
```

## 项目启动

### 安装依赖

```bash
npm install
```

### 开发模式运行

```bash
npm run dev
```

### 构建项目

```bash
npm run build
```

### 生产模式运行

```bash
npm start
```

## 内存存储 fallback

当MongoDB数据库连接失败时，系统会自动切换到内存存储模式，确保服务的正常运行。内存存储会在服务重启后丢失数据，因此仅作为临时解决方案。

## 错误处理

系统实现了基本的错误处理机制，在数据库操作失败时会记录错误并使用内存存储作为fallback，确保API请求能够正常响应。

## 测试

可以使用Postman或其他API测试工具测试各个API端点，确保功能正常运行。

## 部署

可以部署到任何支持Node.js的服务器，如Heroku、Vercel、AWS EC2等。部署时需要确保环境变量配置正确，特别是数据库连接字符串。

## 总结

本后端服务实现了番茄钟应用所需的所有核心功能，支持用户管理、番茄钟记录、动物管理和成就管理。通过MongoDB和内存存储的双重保障，确保了服务的可靠性和稳定性。