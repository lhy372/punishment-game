# 惩罚者联盟 - 技术架构文档

## 1. 系统概述

**项目名称**: 惩罚者联盟
**项目类型**: 多人在线实时交互网页游戏
**核心架构**: Node.js + Express + Socket.io + 原生前端

---

## 2. 技术架构图

```
┌─────────────────────────────────────────────────────────────┐
│                      客户端浏览器                            │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐         │
│  │  HTML/CSS   │  │    JS       │  │ localStorage │         │
│  │   界面      │  │  游戏逻辑   │  │   数据持久   │         │
│  └─────────────┘  └─────────────┘  └─────────────┘         │
│         │               │                   │               │
│         └───────────────┼───────────────────┘               │
│                         │                                   │
│                    Socket.io Client                         │
└─────────────────────────┼───────────────────────────────────┘
                          │ WebSocket
┌─────────────────────────┼───────────────────────────────────┐
│                    Socket.io Server                         │
│                         │                                    │
│  ┌──────────────────────┼──────────────────────────┐         │
│  │                      │                          │         │
│  │  ┌───────────────────▼────────────────────┐    │         │
│  │  │           游戏状态管理器                │    │         │
│  │  │   - 用户Map管理                         │    │         │
│  │  │   - 惩罚次数统计                        │    │         │
│  │  │   - 阶段计算                            │    │         │
│  │  └─────────────────────────────────────────┘    │         │
│  │                                                     │
│  └─────────────────────────────────────────────────────┘     │
│                         │                                    │
│  ┌──────────────────────▼──────────────────────────┐         │
│  │              Express 静态文件服务                │         │
│  └──────────────────────────────────────────────────┘        │
└─────────────────────────────────────────────────────────────┘
```

---

## 3. 目录结构

```
/workspace
├── server.js           # Node.js 服务端入口
├── package.json        # 项目依赖配置
├── public/             # 静态文件目录
│   ├── index.html      # 游戏主页面
│   ├── css/
│   │   └── style.css   # 样式文件
│   └── js/
│       └── game.js     # 前端游戏逻辑
└── .trae/
    └── documents/
        ├── PRD.md          # 产品需求文档
        └── ARCHITECTURE.md # 本文档
```

---

## 4. 后端设计

### 4.1 依赖项
```json
{
  "express": "^4.18.2",
  "socket.io": "^4.7.2"
}
```

### 4.2 服务器配置
- **端口**: 3000
- **静态文件**: ./public 目录
- **WebSocket**: Socket.io

### 4.3 游戏状态管理

```javascript
// 服务器端游戏状态
const gameState = {
  users: new Map(),        // 用户ID -> 用户数据
  totalPunishments: 0      // 全局总惩罚次数
};

// 阶段计算函数
function calculateStage(count) {
  if (count <= 5) return 1;
  if (count <= 15) return 2;
  if (count <= 30) return 3;
  if (count <= 50) return 4;
  if (count <= 80) return 5;
  return 6;
}
```

### 4.4 Socket.io 事件

| 事件名 | 方向 | 描述 | 数据格式 |
|--------|------|------|----------|
| `connection` | Client→Server | 用户连接 | - |
| `disconnect` | Client→Server | 用户断开 | - |
| `punish` | Client→Server | 点击惩罚 | `{ userId }` |
| `stateUpdate` | Server→Client | 状态同步 | `{ users[], totalPunishments }` |
| `stageChange` | Server→Client | 阶段变更 | `{ userId, newStage, newText }` |
| `initData` | Server→Client | 初始化数据 | `{ userId, userName, state }` |

---

## 5. 前端设计

### 5.1 页面结构

```html
<body>
  <!-- 主题切换按钮 -->
  <button id="theme-toggle">🌙/☀️</button>

  <!-- 阶段提示区 -->
  <div id="stage-indicator">
    <span id="stage-text">阶段1</span>
  </div>

  <!-- 游戏主体区 -->
  <div id="game-container">
    <!-- 角色展示 -->
    <div id="character">
      <div id="character-face">😈</div>
      <div id="character-text">你敢打我！</div>
    </div>

    <!-- 惩罚按钮 -->
    <button id="punish-btn">惩罚</button>
  </div>

  <!-- 数据面板 -->
  <div id="stats-panel">
    <div id="personal-stats">
      <span>我的惩罚: <b id="my-count">0</b></span>
    </div>
    <div id="total-stats">
      <span>总惩罚: <b id="total-count">0</b></span>
    </div>
  </div>

  <!-- 排行榜 -->
  <div id="leaderboard">
    <h3>排行榜</h3>
    <ul id="ranking-list"></ul>
  </div>
</body>
```

### 5.2 样式设计

#### 配色方案（浅色/深色双模式）

**浅色模式**:
- 背景: `#f5f5f7` → `#e8e8ed` 渐变
- 主色: `#667eea` → `#764ba2` 渐变
- 文字: `#1a1a2e`
- 面板: `rgba(255,255,255,0.8)`

**深色模式**:
- 背景: `#1a1a2e` → `#16213e` 渐变
- 主色: `#667eea` → `#764ba2` 渐变
- 文字: `#f5f5f7`
- 面板: `rgba(30,30,50,0.8)`

#### 动画效果
- 背景: 缓慢渐变动画 15s循环
- 按钮: hover缩放1.05, active压缩0.95
- 震动: CSS keyframes震动效果
- 文字: 阶段切换时跳动动画

---

## 6. 数据流

### 6.1 用户连接流程

```
1. 客户端连接Socket.io
2. 服务器生成用户ID和随机用户名
3. 服务器发送initData给该客户端
4. 服务器广播stateUpdate给所有客户端
5. 客户端渲染初始化状态
```

### 6.2 惩罚流程

```
1. 用户点击惩罚按钮
2. 客户端发送punish事件
3. 服务器更新用户count和全局total
4. 服务器计算新阶段
5. 如果阶段变化，发送stageChange事件
6. 服务器广播stateUpdate给所有客户端
7. 所有客户端更新UI
8. 点击客户端播放音效和动画
```

---

## 7. 关键实现细节

### 7.1 用户ID生成
使用Socket.io自动生成的socket.id

### 7.2 用户名生成
服务端生成随机用户名: `玩家` + 随机4位数字

### 7.3 阶段切换检测
每次惩罚后比较旧阶段与新阶段，变化时触发stageChange

### 7.4 音效实现
使用Web Audio API或HTML5 Audio播放预设音效

### 7.5 数据持久化
使用localStorage存储用户ID和名称，刷新页面后恢复

---

## 8. 性能考虑

- WebSocket长连接，实时性好
- 状态同步仅发送增量数据
- 前端使用CSS动画，减少JS计算
- 排行榜仅显示在线用户

---

## 9. 浏览器兼容性

- Chrome 80+
- Firefox 75+
- Safari 13+
- Edge 80+
