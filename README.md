# Personal AI Agent

基于 Next.js 构建的个人 AI Agent，专注于**多轮文字对话**，具备会话记忆与上下文管理。

## 功能特性

- **多轮对话**：流式输出，支持上下文理解
- **会话记忆**：滚动摘要历史消息，长对话自动压缩
- **任务中断**：支持停止生成
- **会话控制**：一键重置会话，清除消息与记忆

## 架构概览

用户发送消息后，`runAgentPipeline` 依次执行：

1. **同步记忆**（Memory）：`MemoryManager` 写入新消息，按需滚动压缩历史
2. **流式回复**：将摘要 + 全量对话上下文送入百炼 LLM，SSE 流式返回

## 技术栈

- **框架**：Next.js 16 · React 19 · TypeScript
- **样式**：Tailwind CSS 4
- **LLM**：阿里云百炼 DashScope（OpenAI 兼容模式）

## 项目结构

```
agent/
├── workflow/          # runAgentPipeline
├── tools/             # textToText
├── memory/            # 记忆与上下文
└── types/             # 领域模型
app/
├── api/
│   ├── text2Text/             # 文生文（流式）
│   └── summarizeConversation/ # 会话摘要
hooks/                 # useChat
views/Agent/           # 主界面
```

## 快速开始

### 1. 安装依赖

```bash
pnpm install
```

### 2. 配置环境变量

```bash
cp .env.example .env.local
```

| 变量                | 说明           |
| ------------------- | -------------- |
| `DASHSCOPE_API_KEY` | 百炼 API Key   |
| `LLM_TEXT_MODEL`    | 对话模型       |

### 3. 启动

```bash
pnpm dev
```

浏览器访问 [http://localhost:3000](http://localhost:3000)。

## 常用命令

| 命令         | 说明           |
| ------------ | -------------- |
| `pnpm dev`   | 启动开发服务器 |
| `pnpm build` | 生产构建       |
| `pnpm start` | 启动生产服务   |
| `pnpm lint`  | 运行 ESLint    |
