# Meegle MCP

Meegle (Feishu Project) OpenAPI MCP Server — kết nối AI agent với quản lý dự án Meegle qua [Model Context Protocol](https://modelcontextprotocol.io/).

> 102 MCP tools trên 13 nhóm: space, workitem, workflow, subtask, comment, view, attachment, workhour, user, tenant, measure, config, agent.

---

## 📋 Yêu cầu

| Tham số | Mô tả | Nguồn |
|---------|-------|-------|
| `pluginId` | Plugin ID | Trang cấu hình plugin |
| `pluginSecret` | Plugin secret | Trang cấu hình plugin |
| `userKey` | User thao tác | Danh sách thành viên |

Tùy chọn: `domain` (mặc định `https://project.feishu.cn`), Node.js >= 20.

---

## 🚀 Bắt đầu nhanh

### Cài đặt

```bash
npm install -g @anthropic/meegle-mcp
```

### Cursor / Claude Desktop

Thêm vào cấu hình MCP:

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

### Biến môi trường

```bash
export MEEGLE_PLUGIN_ID=<PLUGIN_ID>
export MEEGLE_PLUGIN_SECRET=<PLUGIN_SECRET>
export MEEGLE_USER_KEY=<USER_KEY>

npx @anthropic/meegle-mcp mcp
```

---

## 🛠 Tool Presets

Điều khiển tools bằng `-t`:

| Preset | Số lượng | Sử dụng |
|--------|:-------:|---------|
| `preset.light` | 8 | Chỉ đọc cơ bản |
| `preset.default` | 28 | Quản lý dự án tiêu chuẩn |
| `preset.pm.full` | 62 | Quản lý dự án đầy đủ |
| `preset.all` | 102 | Tất cả |
| `preset.workitem.default` | 8 | CRUD work item |
| `preset.workflow.default` | 5 | Quản lý trạng thái |
| `preset.view.default` | 3 | Truy vấn view |
| `preset.config.default` | 6 | Kiểm tra cấu hình |

```bash
# Preset nhẹ
npx @anthropic/meegle-mcp mcp -i <ID> -s <SECRET> -t "preset.light"

# Tất cả 102 tools
npx @anthropic/meegle-mcp mcp -i <ID> -s <SECRET> -t "preset.all"

# Kết hợp
npx @anthropic/meegle-mcp mcp -i <ID> -s <SECRET> -t "preset.light,meegle.comment.add"
```

Chi tiết: [Tool Presets](docs/reference/tool-presets/presets-vi.md) và [Danh sách tools](docs/reference/tool-presets/tools.md).

---

## 🌐 Cấu hình domain

```bash
# Mặc định
npx @anthropic/meegle-mcp mcp -i <ID> -s <SECRET>
# → https://project.feishu.cn

# Domain tùy chỉnh
npx @anthropic/meegle-mcp mcp -i <ID> -s <SECRET> -d "https://your-domain.com"
```

---

## 📡 Chế độ truyền tải

| Chế độ | Tham số | Sử dụng |
|--------|---------|---------|
| **stdio** | `-m stdio` | Cursor, Claude Desktop, CLI (mặc định) |
| **streamable** | `-m streamable` | HTTP, chia sẻ nhóm |
| **sse** | `-m sse` | HTTP polling cũ (đã bỏ) |

```bash
# Streamable HTTP
npx @anthropic/meegle-mcp mcp -i <ID> -s <SECRET> -m streamable -p 3000
# → http://localhost:3000/mcp
```

---

## ⚙️ Cấu hình nâng cao

### File cấu hình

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

### Kiểu tên tool

| Kiểu | Ví dụ | Tham số |
|------|-------|---------|
| dot (mặc định) | `meegle.workitem.create` | `-c dot` |
| snake | `meegle_workitem_create` | `-c snake` |
| camel | `meegleWorkitemCreate` | `-c camel` |
| kebab | `meegle-workitem-create` | `-c kebab` |

### Độ ưu tiên

```
Dòng lệnh > Biến môi trường > File cấu hình > Mặc định
```

---

## 📚 Tài liệu

| Tài liệu | Mô tả |
|----------|-------|
| [CLI Reference](docs/reference/cli/cli-vi.md) | Tham số dòng lệnh |
| [Tool Presets](docs/reference/tool-presets/presets-vi.md) | Ma trận preset |
| [Tools List](docs/reference/tool-presets/tools.md) | 102 tools và API paths |
| [Cấu hình](docs/usage/configuration/configuration-vi.md) | Hướng dẫn cấu hình |
| [FAQ](docs/troubleshooting/faq-vi.md) | Câu hỏi thường gặp |

---

## Tác giả

**Nguyen Ngoc Tuan**
Founder & CEO, Transform Group
Lark Platinum Partner
Email: jimmy@transform.vn

---

## Giấy phép

MIT
