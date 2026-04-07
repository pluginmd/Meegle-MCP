# Tool Presets

Preset là bộ sưu tập tool cho các trường hợp sử dụng phổ biến. Chọn bằng `-t`.

```bash
meegle-mcp mcp -i <ID> -s <SECRET> -t "preset.light"
meegle-mcp mcp -i <ID> -s <SECRET> -t "preset.light,meegle.comment.add"
```

## Tổng quan preset

| Preset | Số lượng | Mô tả |
|--------|:-------:|-------|
| `preset.light` | 8 | Chỉ đọc cơ bản |
| `preset.default` | 28 | Quản lý dự án tiêu chuẩn (mặc định) |
| `preset.space.default` | 5 | Quản lý space |
| `preset.workitem.default` | 8 | CRUD work item |
| `preset.workflow.default` | 5 | Thao tác workflow |
| `preset.view.default` | 3 | Truy vấn view |
| `preset.pm.full` | 62 | Quản lý dự án đầy đủ |
| `preset.all` | 102 | Tất cả |
| `preset.config.default` | 6 | Kiểm tra cấu hình |

## Ma trận preset

| Tool | light | default | pm.full | all |
|------|:-----:|:-------:|:-------:|:---:|
| meegle.space.list | * | * | * | * |
| meegle.space.detail | * | * | * | * |
| meegle.space.types | * | * | * | * |
| meegle.workitem.get | * | * | * | * |
| meegle.workitem.meta | * | * | * | * |
| meegle.workitem.create | | * | * | * |
| meegle.workitem.update | | * | * | * |
| meegle.workitem.freeze/unfreeze | | | | * |
| meegle.workitem.search.filter | * | * | * | * |
| meegle.workitem.search.smart/universal | | | | * |
| meegle.workitem.review.* | | | | * |
| meegle.workflow.query | * | * | * | * |
| meegle.workflow.stateChange | | * | * | * |
| meegle.workflow.preflight/wbs | | | | * |
| meegle.view.list | | * | * | * |
| meegle.view.createCondition/updateCondition | | | | * |
| meegle.comment.list | | * | * | * |
| meegle.subtask.list | | * | * | * |
| meegle.user.query | * | * | * | * |
| meegle.user.enrich/search | | | | * |
| meegle.user.group.* | | | | * |
| meegle.tenant.entitlement | | | | * |
| meegle.agent.planWrite | | * | * | * |
| meegle.workhour.* | | | * | * |
| meegle.attachment.* | | | * | * |
| meegle.config.* (read) | | | * | * |
| meegle.config.* (create/update/delete) | | | | * |
| meegle.config.resource.* | | | | * |
