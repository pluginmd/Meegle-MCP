# Hướng dẫn cấu hình

## 📋 1. Yêu cầu

### Tạo Plugin Meegle

1. Vào trang quản trị Feishu Project
2. Tạo plugin, lấy `pluginId` và `pluginSecret`
3. Lấy `userKey` từ danh sách thành viên

### Cài đặt Node.js

Cần Node.js >= 20. Tải: [nodejs.org](https://nodejs.org/)

---

## 🚀 2. Sử dụng cơ bản (Plugin Identity)

Cách đơn giản nhất — dùng `plugin_access_token` để xác thực.

### Cách A: Cấu hình MCP Client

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

### Cách B: Biến môi trường

```bash
export MEEGLE_PLUGIN_ID=<PLUGIN_ID>
export MEEGLE_PLUGIN_SECRET=<PLUGIN_SECRET>
export MEEGLE_USER_KEY=<USER_KEY>

npx @anthropic/meegle-mcp mcp
```

---

## 📡 3. Triển khai dịch vụ (HTTP Mode)

Chia sẻ nhóm hoặc triển khai cloud, dùng streamable HTTP.

### Khởi động HTTP Service

```bash
npx @anthropic/meegle-mcp mcp \
  -i <PLUGIN_ID> \
  -s <PLUGIN_SECRET> \
  -u <USER_KEY> \
  -m streamable \
  --host 0.0.0.0 \
  -p 3000
```

### Cấu hình client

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

## ⚙️ 4. Cấu hình nâng cao

### File cấu hình

```json
{
  "pluginId": "<PLUGIN_ID>",
  "pluginSecret": "<PLUGIN_SECRET>",
  "userKey": "<KEY>",
  "domain": "https://project.feishu.cn",
  "tools": ["preset.default"],
  "toolNameCase": "snake",
  "mode": "stdio"
}
```

```bash
npx @anthropic/meegle-mcp mcp --config config.json
```

### Biến môi trường

| Biến | Mô tả | Mặc định |
|------|-------|----------|
| `MEEGLE_PLUGIN_ID` | Plugin ID | — |
| `MEEGLE_PLUGIN_SECRET` | Plugin Secret | — |
| `MEEGLE_USER_KEY` | User key | — |
| `MEEGLE_BASE_URL` | API domain | `https://project.feishu.cn` |
| `MEEGLE_TOOLS` | Tools/presets | `preset.default` |

### Độ ưu tiên

```
Dòng lệnh > Biến môi trường > File cấu hình > Mặc định
```
