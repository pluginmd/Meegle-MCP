# 配置指南

## 📋 1. 使用准备

### 创建飞书项目插件

1. 进入飞书项目管理后台
2. 创建插件，获取 `pluginId` 和 `pluginSecret`
3. 从空间成员列表获取 `userKey`

### 安装 Node.js

需要 Node.js >= 20。下载：[nodejs.org](https://nodejs.org/)

---

## 🚀 2. 基本用法（插件身份）

最简单的启动方式 — 使用 `plugin_access_token` 认证。

### 方式 A：MCP 客户端配置

```json
{
  "mcpServers": {
    "meegle": {
      "command": "npx",
      "args": [
        "-y", "@anthropic/meegle-mcp", "mcp",
        "--plugin-id", "<PLUGIN_ID>",
        "--plugin-secret", "<PLUGIN_SECRET>",
        "--user-key", "<USER_KEY>"
      ]
    }
  }
}
```

### 方式 B：环境变量

```bash
export MEEGLE_PLUGIN_ID=<PLUGIN_ID>
export MEEGLE_PLUGIN_SECRET=<PLUGIN_SECRET>
export MEEGLE_USER_KEY=<USER_KEY>

npx @anthropic/meegle-mcp mcp
```

---

## 📡 3. 服务部署（HTTP 模式）

团队共享或云部署时，使用 streamable HTTP 模式。

### 启动 HTTP 服务

```bash
npx @anthropic/meegle-mcp mcp \
  -i <PLUGIN_ID> \
  -s <PLUGIN_SECRET> \
  -u <USER_KEY> \
  -m streamable \
  --host 0.0.0.0 \
  -p 3000
```

### 客户端配置

```json
{
  "mcpServers": {
    "meegle": {
      "url": "http://your-server:3000/mcp"
    }
  }
}
```

---

## ⚙️ 4. 高级配置

### 配置文件

创建 `config.json`：

```json
{
  "pluginId": "<PLUGIN_ID>",
  "pluginSecret": "<PLUGIN_SECRET>",
  "userKey": "<USER_KEY>",
  "domain": "https://project.feishu.cn",
  "tools": ["preset.default"],
  "toolNameCase": "snake",
  "mode": "stdio"
}
```

```bash
npx @anthropic/meegle-mcp mcp --config config.json
```

### 环境变量

| 变量 | 说明 | 默认值 |
|------|------|--------|
| `MEEGLE_PLUGIN_ID` | 插件 ID | — |
| `MEEGLE_PLUGIN_SECRET` | 插件密钥 | — |
| `MEEGLE_USER_KEY` | 默认用户 Key | — |
| `MEEGLE_BASE_URL` | API 域名 | `https://project.feishu.cn` |
| `MEEGLE_TOOLS` | 工具/预设 | `preset.default` |
| `MEEGLE_TOKEN_TYPE` | Token 类型 | `0` |
| `MEEGLE_DEFAULT_TIMEZONE` | 时区 | — |

### 配置优先级

```
命令行参数 > 环境变量 > 配置文件 > 默认值
```
