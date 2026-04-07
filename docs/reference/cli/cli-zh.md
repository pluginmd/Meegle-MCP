# CLI 参考

## meegle-mcp mcp

启动 Meegle MCP 服务。

### 核心参数

| 参数 | 别名 | 说明 | 默认值 |
|------|------|------|--------|
| `--plugin-id <id>` | `-i` | 插件 ID | — |
| `--plugin-secret <secret>` | `-s` | 插件密钥 | — |
| `--domain <url>` | `-d` | API 域名 | `https://project.feishu.cn` |
| `--user-key <key>` | `-u` | 默认操作用户 | — |
| `--token-type <n>` | — | `0` = plugin_access_token，`1` = virtual_plugin_token | `0` |

### 工具参数

| 参数 | 别名 | 说明 | 默认值 |
|------|------|------|--------|
| `--tools <list>` | `-t` | 工具/预设（逗号分隔） | `preset.default` |
| `--tool-name-case <case>` | `-c` | `snake` / `camel` / `kebab` / `dot` | `snake` |
| `--token-mode <mode>` | — | `plugin` / `plugin_with_user_key` | `plugin` |

### 传输参数

| 参数 | 别名 | 说明 | 默认值 |
|------|------|------|--------|
| `--mode <mode>` | `-m` | `stdio` / `sse` / `streamable` | `stdio` |
| `--host <host>` | — | HTTP 监听地址 | `localhost` |
| `--port <port>` | `-p` | HTTP 监听端口 | `3000` |

### 其他参数

| 参数 | 别名 | 说明 | 默认值 |
|------|------|------|--------|
| `--timezone <tz>` | — | IANA 时区（如 `Asia/Shanghai`） | — |
| `--config <path>` | — | JSON 配置文件路径 | — |
| `--debug` | — | 启用调试日志 | `false` |

### 环境变量

| 变量 | 对应参数 |
|------|----------|
| `MEEGLE_PLUGIN_ID` | `--plugin-id` |
| `MEEGLE_PLUGIN_SECRET` | `--plugin-secret` |
| `MEEGLE_USER_KEY` | `--user-key` |
| `MEEGLE_BASE_URL` | `--domain` |
| `MEEGLE_TOOLS` | `--tools` |
| `MEEGLE_TOKEN_TYPE` | `--token-type` |
| `MEEGLE_DEFAULT_TIMEZONE` | `--timezone` |

### 示例

```bash
# 基本 stdio
meegle-mcp mcp -i <ID> -s <SECRET> -u <KEY>

# HTTP 模式
meegle-mcp mcp -i <ID> -s <SECRET> -m streamable -p 8080

# 全部 102 个工具
meegle-mcp mcp -i <ID> -s <SECRET> -t "preset.all"

# 配置文件
meegle-mcp mcp --config ./config.json
```
