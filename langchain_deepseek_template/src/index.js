import express from 'express';
import cors from 'cors';
import travelRouter from './routes/travel.js';

const app = express();
const port = process.env.PORT || 3000;

// CORS 配置
app.use(cors({
  origin: ['http://localhost:3000', 'http://localhost:5173', 'http://localhost:5174', 'http://127.0.0.1:5500'],
  methods: ['GET', 'POST', 'OPTIONS'],
  credentials: true,
  allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 静态文件服务
app.use(express.static('public'));

app.get('/api/heartbeat', (req , res) => {
  console.log('heartbeat', req.query, req.body);
  res.json({
    message: '服务正常运行',
    timestamp: new Date().toISOString()
  });
});

app.use("/api/travel", travelRouter);

app.use((err, req, res, next) => {
  console.log(err);
  res.status(500).json({
    message: '服务器内部错误',
    error: err.message
  });
});

app.listen(port, () => {
  console.log(`服务运行地址 http://localhost:${port}`);
});