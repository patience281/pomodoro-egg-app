import express from 'express';
import cors from 'cors';
import connectDB from './config/db';
import userRoutes from './routes/userRoutes';
import pomodoroRoutes from './routes/pomodoroRoutes';
import nestRoutes from './routes/nestRoutes';
import achievementRoutes from './routes/achievementRoutes';

const app = express();
const PORT = process.env.PORT || 5000;

// 中间件
app.use(cors());
app.use(express.json());

// 路由
app.use('/api/users', userRoutes);
app.use('/api/pomodoros', pomodoroRoutes);
app.use('/api/nest', nestRoutes);
app.use('/api/achievements', achievementRoutes);

// 健康检查
app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

// 启动服务器
const startServer = async () => {
  try {
    await connectDB();
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error('Error starting server:', error);
    // 即使数据库连接失败，也启动服务器
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT} with in-memory storage`);
    });
  }
};

startServer();

export default app;