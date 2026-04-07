# Meegle MCP

飞书项目（Meegle）OpenAPI MCP 服务 — 通过 [Model Context Protocol](https://modelcontextprotocol.io/) 将 AI Agent 连接到飞书项目管理。

> 102 个 MCP 工具，涵盖 13 个分组：空间、工作项、工作流、子任务、评论、视图、附件、工时、用户、租户、度量、配置、Agent。

---

## 📋 使用准备

| 参数 | 说明 | 来源 |
|------|------|------|
| `pluginId` | 插件 ID | 插件配置页 |
| `pluginSecret` | 插件密钥 | 插件配置页 |
| `userKey` | 代表哪个用户操作 | 空间成员列表 |

可选：`domain`（默认 `https://project.feishu.cn`），Node.js >= 20。

---

## 🚀 快速开始

### 安装

```bash
npm install -g @anthropic/meegle-mcp
```

### Cursor / Claude Desktop 配置

在 MCP 配置中添加：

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

### 环境变量方式

```bash
export MEEGLE_PLUGIN_ID=<PLUGIN_ID>
export MEEGLE_PLUGIN_SECRET=<PLUGIN_SECRET>
export MEEGLE_USER_KEY=<USER_KEY>

npx @anthropic/meegle-mcp mcp
```

---

## 🛠 工具预设

通过 `-t` 控制启用的工具集：

| 预设 | 数量 | 使用场景 |
|------|:----:|----------|
| `preset.light` | 8 | 只读基础查询 |
| `preset.default` | 28 | 标准项目管理 |
| `preset.pm.full` | 62 | 完整项目管理 |
| `preset.all` | 102 | 全部工具 |
| `preset.workitem.default` | 8 | 工作项增删改查 |
| `preset.workflow.default` | 5 | 工作流状态管理 |
| `preset.view.default` | 3 | 视图查询 |
| `preset.config.default` | 6 | 配置检查 |

```bash
# 轻量预设
npx @anthropic/meegle-mcp mcp -i <ID> -s <SECRET> -t "preset.light"

# 全部 102 个工具
npx @anthropic/meegle-mcp mcp -i <ID> -s <SECRET> -t "preset.all"

# 混合使用
npx @anthropic/meegle-mcp mcp -i <ID> -s <SECRET> -t "preset.light,meegle.comment.add"
```

详见 [工具预设参考](docs/reference/tool-presets/presets-zh.md) 和 [工具列表](docs/reference/tool-presets/tools.md)。

---

## 🌐 域名配置

```bash
# 默认
npx @anthropic/meegle-mcp mcp -i <ID> -s <SECRET>
# → https://project.feishu.cn

# 自定义域名
npx @anthropic/meegle-mcp mcp -i <ID> -s <SECRET> -d "https://your-domain.com"
```

---

## 📡 传输模式

| 模式 | 参数 | 适用场景 |
|------|------|----------|
| **stdio** | `-m stdio` | Cursor、Claude Desktop、CLI（默认） |
| **streamable** | `-m streamable` | HTTP 部署、团队共享 |
| **sse** | `-m sse` | 旧版 HTTP 轮询（已弃用） |

```bash
# Streamable HTTP 模式
npx @anthropic/meegle-mcp mcp -i <ID> -s <SECRET> -m streamable -p 3000
# → http://localhost:3000/mcp
```

---

## ⚙️ 高级配置

### 配置文件

```bash
npx @anthropic/meegle-mcp mcp --config config.json
```

```json
{
  "pluginId": "<ID>",
  "pluginSecret": "<SECRET>",
  "userKey": "<KEY>",
  "domain": "https://project.feishu.cn",
  "tools": ["preset.default"],
  "toolNameCase": "snake",
  "mode": "stdio"
}
```

### 工具命名风格

| 风格 | 示例 | 参数 |
|------|------|------|
| dot（默认） | `meegle.workitem.create` | `-c dot` |
| snake | `meegle_workitem_create` | `-c snake` |
| camel | `meegleWorkitemCreate` | `-c camel` |
| kebab | `meegle-workitem-create` | `-c kebab` |

### 配置优先级

```
命令行参数 > 环境变量 > 配置文件 > 默认值
```

---

## 📚 文档

| 文档 | 说明 |
|------|------|
| [CLI 参考](docs/reference/cli/cli-zh.md) | 全部命令参数 |
| [工具预设](docs/reference/tool-presets/presets-zh.md) | 预设矩阵 |
| [工具列表](docs/reference/tool-presets/tools.md) | 全部 102 个工具及 API 路径 |
| [配置指南](docs/usage/configuration/configuration-zh.md) | 配置场景说明 |
| [常见问题](docs/troubleshooting/faq-zh.md) | 常见问题与解答 |

---

## 作者

**Nguyen Ngoc Tuan**
Transform Group 创始人兼 CEO
Lark 铂金合作伙伴
邮箱：jimmy@transform.vn

---

## 许可证

MIT
