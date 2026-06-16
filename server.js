/**
 * 惩罚者联盟 - 游戏服务器
 * 多人在线惩罚游戏后端服务
 */

const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const path = require('path');

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST']
  }
});

// 静态文件服务
app.use(express.static(path.join(__dirname, 'public')));

// 游戏状态
const gameState = {
  users: new Map(),
  totalPunishments: 0
};

// 惩罚阶段台词
const stageTexts = {
  1: '你敢打我！',
  2: '你再打一个试试！',
  3: '我错了，别打了',
  4: '我有罪，我该死，我不该发火',
  5: '啊 啊 啊，我该死啊！',
  6: '我彻底认错！再也不敢嚣张了！求放过！'
};

// 根据惩罚次数计算阶段
function calculateStage(count) {
  if (count <= 5) return 1;
  if (count <= 15) return 2;
  if (count <= 30) return 3;
  if (count <= 50) return 4;
  if (count <= 80) return 5;
  return 6;
}

// 生成随机用户名
function generateUserName() {
  const num = Math.floor(1000 + Math.random() * 9000);
  return `玩家${num}`;
}

// 获取所有用户数据数组
function getUsersArray() {
  return Array.from(gameState.users.values()).map(u => ({
    id: u.id,
    name: u.name,
    count: u.count,
    stage: u.stage
  }));
}

// Socket.io 连接处理
io.on('connection', (socket) => {
  console.log(`用户连接: ${socket.id}`);

  // 创建新用户
  const user = {
    id: socket.id,
    name: generateUserName(),
    count: 0,
    stage: 1,
    joinTime: Date.now()
  };

  gameState.users.set(socket.id, user);

  // 发送初始化数据给新连接的用户
  socket.emit('initData', {
    userId: user.id,
    userName: user.name,
    stageText: stageTexts[1],
    state: {
      users: getUsersArray(),
      totalPunishments: gameState.totalPunishments
    }
  });

  // 广播新用户加入
  io.emit('stateUpdate', {
    users: getUsersArray(),
    totalPunishments: gameState.totalPunishments
  });

  // 处理惩罚事件
  socket.on('punish', () => {
    const user = gameState.users.get(socket.id);
    if (!user) return;

    // 更新惩罚次数
    user.count += 1;
    gameState.totalPunishments += 1;

    // 计算新阶段
    const oldStage = user.stage;
    const newStage = calculateStage(user.count);

    // 如果阶段变化，发送阶段变更事件
    if (newStage !== oldStage) {
      user.stage = newStage;
      io.emit('stageChange', {
        userId: socket.id,
        userName: user.name,
        newStage: newStage,
        newText: stageTexts[newStage],
        count: user.count
      });
    }

    // 广播状态更新
    io.emit('stateUpdate', {
      users: getUsersArray(),
      totalPunishments: gameState.totalPunishments
    });

    console.log(`${user.name} 惩罚了! 次数: ${user.count}, 阶段: ${newStage}`);
  });

  // 处理用户断开
  socket.on('disconnect', () => {
    const user = gameState.users.get(socket.id);
    if (user) {
      console.log(`用户离开: ${user.name}`);
      gameState.users.delete(socket.id);

      // 广播用户离开
      io.emit('stateUpdate', {
        users: getUsersArray(),
        totalPunishments: gameState.totalPunishments
      });
    }
  });
});

// 启动服务器
const PORT = process.env.PORT || 3002;
server.listen(PORT, () => {
  console.log(`惩罚者联盟服务器已启动: http://localhost:${PORT}`);
});
