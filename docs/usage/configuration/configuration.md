# Configuration Guide

## 📋 1. Prerequisites

### Create a Meegle Plugin

1. Go to Feishu Project admin console
2. Create a plugin and obtain `pluginId` and `pluginSecret`
3. Get your `userKey` from the space member list

### Install Node.js

Node.js >= 20 is required. Download from [nodejs.org](https://nodejs.org/).

---

## 🚀 2. Basic Usage (Plugin Identity)

The simplest way to start — uses `plugin_access_token` for authentication.

### Option A: MCP Client Configuration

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

### Option B: Environment Variables

```bash
export MEEGLE_PLUGIN_ID=<PLUGIN_ID>
export MEEGLE_PLUGIN_SECRET=<PLUGIN_SECRET>
export MEEGLE_USER_KEY=<USER_KEY>

npx @anthropic/meegle-mcp mcp
```

---

## 📡 3. Service Deployment (HTTP Mode)

For team sharing or cloud deployment, use streamable HTTP mode.

### Start HTTP Service

```bash
npx @anthropic/meegle-mcp mcp \
  -i <PLUGIN_ID> \
  -s <PLUGIN_SECRET> \
  -u <USER_KEY> \
  -m streamable \
  --host 0.0.0.0 \
  -p 3000
```

### Client Configuration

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

## ⚙️ 4. Advanced Configuration

### Configuration File

Create `config.json`:

```json
{
  "pluginId": "<PLUGIN_ID>",
  "pluginSecret": "<PLUGIN_SECRET>",
  "userKey": "<USER_KEY>",
  "domain": "https://project.feishu.cn",
  "tools": ["preset.default"],
  "toolNameCase": "snake",
  "tokenMode": "plugin",
  "mode": "stdio"
}
```

```bash
npx @anthropic/meegle-mcp mcp --config config.json
```

### Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `MEEGLE_PLUGIN_ID` | Plugin ID | — |
| `MEEGLE_PLUGIN_SECRET` | Plugin Secret | — |
| `MEEGLE_USER_KEY` | Default user key | — |
| `MEEGLE_BASE_URL` | API domain | `https://project.feishu.cn` |
| `MEEGLE_TOOLS` | Tools/presets | `preset.default` |
| `MEEGLE_TOKEN_TYPE` | Token type (0 or 1) | `0` |
| `MEEGLE_DEFAULT_TIMEZONE` | IANA timezone | — |

### Configuration Priority

```
Command line args > Environment variables > Config file > Defaults
```

### Config File Fields

| Field | Type | Default | Description |
|-------|------|---------|-------------|
| `pluginId` | string | — | Plugin ID |
| `pluginSecret` | string | — | Plugin Secret |
| `userKey` | string | — | Default user key |
| `domain` | string | `https://project.feishu.cn` | API domain |
| `tools` | string[] | `["preset.default"]` | Tools/presets |
| `toolNameCase` | string | `snake` | Tool naming: snake/camel/kebab/dot |
| `tokenMode` | string | `plugin` | Token mode |
| `tokenType` | number | `0` | 0=plugin, 1=virtual |
| `timezone` | string | — | IANA timezone |
| `mode` | string | `stdio` | Transport mode |
| `host` | string | `localhost` | HTTP host |
| `port` | number | `3000` | HTTP port |
