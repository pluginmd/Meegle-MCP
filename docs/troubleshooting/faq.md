# FAQ

## 1. Cannot connect to API

**Symptoms**: Connection timeout, network errors

**Solutions**:
- Check network connectivity to `https://project.feishu.cn`
- Verify `pluginId` and `pluginSecret` are correct
- If behind a proxy, ensure `HTTP_PROXY` / `HTTPS_PROXY` environment variables are set
- Try with `--debug` flag to see detailed logs

---

## 2. Authentication failed

**Symptoms**: `AUTH_FAILED`, token errors

**Solutions**:
- Re-check `pluginId` and `pluginSecret` — they may have been rotated
- Ensure the plugin has permissions for the target space
- If using `--token-type 1` (virtual), verify the plugin supports virtual tokens

---

## 3. USER_KEY_REQUIRED error

**Symptoms**: Operations fail with "userKey required"

**Solutions**:
- Most write operations require `--user-key`
- Set via CLI: `--user-key <KEY>`
- Set via env: `export MEEGLE_USER_KEY=<KEY>`
- Get your user key from the space member list

---

## 4. Permission denied on specific operations

**Symptoms**: API returns permission errors for certain endpoints

**Solutions**:
- Verify the plugin has been granted access to the target space
- Some endpoints require `user_access_token` (e.g., `user.search`, `user.group.*`) — these are not supported in plugin-only mode
- Check that the `userKey` corresponds to a member with sufficient privileges

---

## 5. Token limit exceeded

**Symptoms**: Too many tools registered, MCP client performance issues

**Solutions**:
- Use `-t "preset.light"` to reduce tool count (8 tools)
- Only enable presets you need: `-t "preset.workitem.default,preset.workflow.default"`
- `preset.pm.full` has 62 tools, `preset.all` has all 102 tools
- Avoid `preset.all` unless you need every tool

---

## 6. View type confusion

**Symptoms**: Empty results when querying view items

**Solutions**:
- Always call `meegle.view.list` first to check `view_type`
- `view_type = 1` → use `meegle.view.panoramicItems`
- `view_type = 2` → use `meegle.view.fixItems`
- Do NOT guess view type from URLs

---

## 7. Related field filtering returns all items

**Symptoms**: Filtering by `planning_version` or `planning_sprint` returns full dataset

**Solutions**:
- These fields are `work_item_related_multi_select` type
- Filter values must be **work item instance IDs**, not names
- First search for the related item by name to get its ID, then use the ID in your filter

---

## 8. SSE/Streamable connection issues

**Symptoms**: Cannot connect to HTTP endpoint

**Solutions**:
- Ensure port is not in use: `lsof -i :3000`
- For SSE: endpoint is `http://host:port/sse`
- For Streamable: endpoint is `http://host:port/mcp`
- SSE is deprecated — prefer streamable mode

---

## 9. Installation issues

**Symptoms**: `meegle-mcp: command not found`

**Solutions**:
- Check npm global bin is in PATH: `npm bin -g`
- Try with `npx`: `npx @anthropic/meegle-mcp mcp ...`
- Requires Node.js >= 20
