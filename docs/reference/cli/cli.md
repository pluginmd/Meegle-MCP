# CLI Reference

## meegle-mcp mcp

Start the Meegle MCP Service.

### Core Parameters

| Parameter | Alias | Description | Default |
|-----------|-------|-------------|---------|
| `--plugin-id <id>` | `-i` | Meegle Plugin ID | — |
| `--plugin-secret <secret>` | `-s` | Meegle Plugin Secret | — |
| `--domain <url>` | `-d` | API domain | `https://project.feishu.cn` |
| `--user-key <key>` | `-u` | Default operating user key | — |
| `--token-type <n>` | — | `0` = plugin_access_token, `1` = virtual_plugin_token | `0` |

### Tool Parameters

| Parameter | Alias | Description | Default |
|-----------|-------|-------------|---------|
| `--tools <list>` | `-t` | Tools / presets (comma-separated) | `preset.default` |
| `--tool-name-case <case>` | `-c` | `snake` / `camel` / `kebab` / `dot` | `snake` |
| `--token-mode <mode>` | — | `plugin` / `plugin_with_user_key` | `plugin` |

### Transport Parameters

| Parameter | Alias | Description | Default |
|-----------|-------|-------------|---------|
| `--mode <mode>` | `-m` | `stdio` / `sse` / `streamable` | `stdio` |
| `--host <host>` | — | HTTP listen host | `localhost` |
| `--port <port>` | `-p` | HTTP listen port | `3000` |

### Other Parameters

| Parameter | Alias | Description | Default |
|-----------|-------|-------------|---------|
| `--timezone <tz>` | — | IANA timezone (e.g. `Asia/Shanghai`) | — |
| `--config <path>` | — | JSON config file path | — |
| `--debug` | — | Enable debug logging | `false` |
| `--version` | `-V` | Print version | — |
| `--help` | `-h` | Show help | — |

### Environment Variables

| Variable | Maps to |
|----------|---------|
| `MEEGLE_PLUGIN_ID` | `--plugin-id` |
| `MEEGLE_PLUGIN_SECRET` | `--plugin-secret` |
| `MEEGLE_USER_KEY` | `--user-key` |
| `MEEGLE_BASE_URL` | `--domain` |
| `MEEGLE_TOOLS` | `--tools` |
| `MEEGLE_TOKEN_TYPE` | `--token-type` |
| `MEEGLE_DEFAULT_TIMEZONE` | `--timezone` |

### Examples

```bash
# Basic stdio
meegle-mcp mcp -i <ID> -s <SECRET> -u <KEY>

# Streamable HTTP on port 8080
meegle-mcp mcp -i <ID> -s <SECRET> -m streamable -p 8080

# Light preset + snake_case
meegle-mcp mcp -i <ID> -s <SECRET> -t "preset.light" -c snake

# All 102 tools
meegle-mcp mcp -i <ID> -s <SECRET> -t "preset.all"

# Config file
meegle-mcp mcp --config ./config.json

# Debug mode
meegle-mcp mcp -i <ID> -s <SECRET> --debug
```
