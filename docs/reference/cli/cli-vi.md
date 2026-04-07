# Tham chiếu CLI

## meegle-mcp mcp

Khởi động dịch vụ Meegle MCP.

### Tham số chính

| Tham số | Viết tắt | Mô tả | Mặc định |
|---------|----------|-------|----------|
| `--plugin-id <id>` | `-i` | Plugin ID | — |
| `--plugin-secret <secret>` | `-s` | Plugin Secret | — |
| `--domain <url>` | `-d` | API domain | `https://project.feishu.cn` |
| `--user-key <key>` | `-u` | User key mặc định | — |
| `--token-type <n>` | — | `0` = plugin_access_token, `1` = virtual | `0` |

### Tham số tool

| Tham số | Viết tắt | Mô tả | Mặc định |
|---------|----------|-------|----------|
| `--tools <list>` | `-t` | Tools / presets (phẩy) | `preset.default` |
| `--tool-name-case <case>` | `-c` | `snake` / `camel` / `kebab` / `dot` | `snake` |
| `--token-mode <mode>` | — | `plugin` / `plugin_with_user_key` | `plugin` |

### Tham số truyền tải

| Tham số | Viết tắt | Mô tả | Mặc định |
|---------|----------|-------|----------|
| `--mode <mode>` | `-m` | `stdio` / `sse` / `streamable` | `stdio` |
| `--host <host>` | — | HTTP host | `localhost` |
| `--port <port>` | `-p` | HTTP port | `3000` |

### Tham số khác

| Tham số | Viết tắt | Mô tả | Mặc định |
|---------|----------|-------|----------|
| `--timezone <tz>` | — | Múi giờ IANA | — |
| `--config <path>` | — | File cấu hình JSON | — |
| `--debug` | — | Bật debug | `false` |

### Biến môi trường

| Biến | Tương ứng |
|------|-----------|
| `MEEGLE_PLUGIN_ID` | `--plugin-id` |
| `MEEGLE_PLUGIN_SECRET` | `--plugin-secret` |
| `MEEGLE_USER_KEY` | `--user-key` |
| `MEEGLE_BASE_URL` | `--domain` |
| `MEEGLE_TOOLS` | `--tools` |

### Ví dụ

```bash
# Cơ bản
meegle-mcp mcp -i <ID> -s <SECRET> -u <KEY>

# HTTP
meegle-mcp mcp -i <ID> -s <SECRET> -m streamable -p 8080

# Tất cả 102 tools
meegle-mcp mcp -i <ID> -s <SECRET> -t "preset.all"

# File cấu hình
meegle-mcp mcp --config ./config.json
```
