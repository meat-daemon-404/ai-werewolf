# AI Werewolf · 多智能体与真人混排狼人杀对战平台

[![Live Demo](https://img.shields.io/badge/Cloudflare_Pages-ai--werewolf.pages.dev-F38020?logo=cloudflare)](https://ai-werewolf.pages.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?logo=typescript&logoColor=white)](https://github.com/meat-daemon-404/ai-werewolf)
[![Tests](https://img.shields.io/badge/Vitest-27%2F27_Passing-2ea44f)](https://github.com/meat-daemon-404/ai-werewolf)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

> **支持全 AI 自博弈（Spectator Arena）与 0–4 名真人混排（Human-in-the-Loop）的在线狼人杀多智能体对战与推理评测平台** —— 基于 React + Cloudflare Pages Functions + D1 数据库构建，支持多模型混战（DeepSeek / OpenAI / Claude / GLM / Gemini）、回合快照与思维链（Decision Log）全量回放、WebCrypto AES-256-GCM 密钥加密存储以及 Cloudflare Turnstile 全写端点防护。

## 在线体验

- **正式站（Cloudflare Pages）**：<https://ai-werewolf.pages.dev>

## 核心特性与架构亮点

1. **标准 9 人 / 12 人局状态机与双通道视野隔离（`server/` & `worker/driver.ts`）**
   - 完整实现狼人（夜间密谋频道 + 刀人）、预言家（查验身份）、女巫（解药/毒药状态锁）、猎人（亡语开枪）、守卫（同守同救规则）与平民角色闭环。
   - **严格信息迷雾（Information Fog）**：每个 AI 智能体的 Prompt 上下文仅注入其角色合法可见的历史发言、死亡公告与自身夜间查验结果，杜绝上帝视角作弊。
2. **回合快照与 AI 心理活动全量回放（`game_runtime.snapshot` & `game_journal`）**
   - 每一阶段自动落盘存活座位快照与 AI 内部推理 JSON（怀疑对象、伪装策略、投票理由、置信度），支持赛后逐回合时间轴回放与复盘导出。
3. **边缘安全加固（AES-256-GCM + Turnstile 全覆盖）**
   - 用户自定义 LLM API Key 采用 WebCrypto **AES-256-GCM**（随机 96-bit IV + `ENCRYPTION_SECRET` 派生密钥）加密存储，前端仅回显脱敏掩码。
   - 全部 8 个写操作端点（创建房间、推进回合、提交行动、保存配置等）均通过 `GuardedAction.tsx` 与服务端 `verifyTurnstile` 实施幂等人机校验。

## 目录结构

```text
ai-werewolf/
├── web/                         # React + Vite 圆桌对战前端
│   └── src/components/          # 头像、弹窗、GuardedAction 等共享组件
├── server/                      # 本地 Express API、SQLite 数据库与游戏状态机
├── worker/
│   ├── schema.ts                # Cloudflare D1 建表语句
│   └── driver.ts                # 多智能体推进驱动器、Prompt 组装器、快照与决策日志持久化
├── functions/api/[[route]].ts   # Cloudflare Pages Functions 边缘路由入口
└── scripts/driver-smoke.ts      # 端到端全局自博弈冒烟测试脚本
```

## 本地开发与验证

建议使用 Node.js 24（本地后端使用 `node:sqlite`）。根目录、`server/` 和 `web/` 分别管理依赖。

```bash
git clone https://github.com/meat-daemon-404/ai-werewolf.git
cd ai-werewolf
npm ci
npm run setup  # 安装 server/ 和 web/ 的依赖

# 1. 运行服务端规则、真人视角、模型适配器和集成测试
npm test

# 2. 启动本地前后端联调服务
npm run dev
```

打开 <http://localhost:5173/>。Vite 会把 `/api` 请求转发到本地 Express 服务，可访问 <http://localhost:5173/api/health> 检查连接。

如果 `tsx watch` 报 `listen EPERM`，可在两个终端分别从仓库根目录启动服务。此时后端不自动重载。

```bash
# 终端 1
cd server
node --import tsx src/index.ts
```

```bash
# 终端 2
npm --prefix web run dev
```

## 许可证

本项目基于 [MIT License](LICENSE) 开源。
