# Câu hỏi thường gặp

## 1. Không thể kết nối API

**Triệu chứng**: Timeout, lỗi mạng

**Giải pháp**:
- Kiểm tra mạng có truy cập được `https://project.feishu.cn`
- Xác nhận `pluginId` và `pluginSecret` đúng
- Nếu dùng proxy, đặt `HTTP_PROXY` / `HTTPS_PROXY`
- Thêm `--debug` để xem log chi tiết

---

## 2. Xác thực thất bại

**Triệu chứng**: `AUTH_FAILED`, lỗi token

**Giải pháp**:
- Kiểm tra lại `pluginId` và `pluginSecret`
- Đảm bảo plugin đã được cấp quyền cho space
- Nếu dùng `--token-type 1` (virtual), xác nhận plugin hỗ trợ

---

## 3. Lỗi USER_KEY_REQUIRED

**Triệu chứng**: Thao tác thất bại, thiếu userKey

**Giải pháp**:
- Hầu hết thao tác ghi cần `--user-key`
- CLI: `--user-key <KEY>`
- Biến môi trường: `export MEEGLE_USER_KEY=<KEY>`
- Lấy user key từ danh sách thành viên

---

## 4. Không đủ quyền cho thao tác cụ thể

**Triệu chứng**: API trả về lỗi quyền

**Giải pháp**:
- Xác nhận plugin đã được cấp quyền space
- Một số endpoint cần `user_access_token` (ví dụ: `user.search`) — không hỗ trợ trong plugin-only mode
- Kiểm tra userKey có đủ quyền

---

## 5. Quá nhiều tools

**Triệu chứng**: MCP client chậm

**Giải pháp**:
- Dùng `-t "preset.light"` (8 tools)
- Chỉ bật preset cần thiết
- `preset.pm.full` có 62 tools, `preset.all` có đủ 102 tools
- Tránh `preset.all` nếu không cần tất cả

---

## 6. Nhầm loại view

**Triệu chứng**: Query view trả về rỗng

**Giải pháp**:
- Luôn gọi `meegle.view.list` trước để kiểm tra `view_type`
- `view_type = 1` → dùng `meegle.view.panoramicItems`
- `view_type = 2` → dùng `meegle.view.fixItems`

---

## 7. Lọc trường liên quan trả về tất cả

**Triệu chứng**: Lọc theo `planning_version` không hiệu quả

**Giải pháp**:
- Trường này loại `work_item_related_multi_select`
- Giá trị lọc phải là **ID instance**, không phải tên
- Tìm ID trước bằng tên, rồi dùng ID để lọc

---

## 8. Lỗi kết nối SSE/Streamable

**Triệu chứng**: Không kết nối được HTTP endpoint

**Giải pháp**:
- Kiểm tra port chưa bị dùng: `lsof -i :3000`
- SSE: `http://host:port/sse`
- Streamable: `http://host:port/mcp`
- SSE đã bỏ — nên dùng streamable

---

## 9. Lỗi cài đặt

**Triệu chứng**: `meegle-mcp: command not found`

**Giải pháp**:
- Kiểm tra npm global bin trong PATH: `npm bin -g`
- Dùng npx: `npx @anthropic/meegle-mcp mcp ...`
- Cần Node.js >= 20
