# 常见问题

## 1. 无法连接 API

**现象**：连接超时、网络错误

**解决**：
- 检查网络是否能访问 `https://project.feishu.cn`
- 确认 `pluginId` 和 `pluginSecret` 正确
- 如有代理，设置 `HTTP_PROXY` / `HTTPS_PROXY`
- 添加 `--debug` 查看详细日志

---

## 2. 鉴权失败

**现象**：`AUTH_FAILED`，token 相关错误

**解决**：
- 重新检查 `pluginId` 和 `pluginSecret`
- 确认插件已授权目标空间
- 使用 `--token-type 1`（虚拟）时，确认插件支持虚拟 token

---

## 3. USER_KEY_REQUIRED 错误

**现象**：操作失败，提示缺少 userKey

**解决**：
- 大多数写操作需要 `--user-key`
- CLI 传入：`--user-key <KEY>`
- 环境变量：`export MEEGLE_USER_KEY=<KEY>`
- 从空间成员列表获取

---

## 4. 特定操作权限不足

**现象**：部分接口返回权限错误

**解决**：
- 确认插件已被授权访问目标空间
- 部分接口需要 `user_access_token`（如 `user.search`、`user.group.*`），plugin-only 模式不支持
- 检查 `userKey` 对应的用户是否有足够权限

---

## 5. Token 数量超限

**现象**：注册工具过多，MCP 客户端性能下降

**解决**：
- 使用 `-t "preset.light"` 减少工具数（8 个）
- 只启用需要的预设：`-t "preset.workitem.default,preset.workflow.default"`
- `preset.pm.full` 有 62 个工具，`preset.all` 有全部 102 个工具
- 非必要不使用 `preset.all`

---

## 6. 视图类型混淆

**现象**：查询视图内容返回空结果

**解决**：
- 先调 `meegle.view.list` 确认 `view_type`
- `view_type = 1` → 用 `meegle.view.panoramicItems`
- `view_type = 2` → 用 `meegle.view.fixItems`
- 不要从 URL 猜测视图类型

---

## 7. 关联字段筛选返回全量数据

**现象**：按 `planning_version` 筛选无效

**解决**：
- 这些字段类型是 `work_item_related_multi_select`
- 筛选值必须是**工作项实例 ID**，不是名称
- 先按名称搜索获取 ID，再用 ID 筛选

---

## 8. SSE/Streamable 连接问题

**现象**：无法连接 HTTP 端点

**解决**：
- 确认端口未被占用：`lsof -i :3000`
- SSE 端点：`http://host:port/sse`
- Streamable 端点：`http://host:port/mcp`
- SSE 已弃用，推荐 streamable

---

## 9. 安装问题

**现象**：`meegle-mcp: command not found`

**解决**：
- 检查 npm 全局 bin 在 PATH 中：`npm bin -g`
- 用 npx：`npx @anthropic/meegle-mcp mcp ...`
- 需要 Node.js >= 20
