# 工具预设

预设是为常见场景精选的工具集合。通过 `-t` 选择。

```bash
meegle-mcp mcp -i <ID> -s <SECRET> -t "preset.light"
meegle-mcp mcp -i <ID> -s <SECRET> -t "preset.light,meegle.comment.add"
```

## 预设一览

| 预设 | 数量 | 说明 |
|------|:----:|------|
| `preset.light` | 8 | 只读基础 |
| `preset.default` | 28 | 标准项目管理（默认） |
| `preset.space.default` | 5 | 空间管理 |
| `preset.workitem.default` | 8 | 工作项增删改查 |
| `preset.workflow.default` | 5 | 工作流操作 |
| `preset.view.default` | 3 | 视图查询 |
| `preset.pm.full` | 62 | 完整项目管理 |
| `preset.all` | 102 | 全部功能 |
| `preset.config.default` | 6 | 配置检查 |

## 预设矩阵

| 工具 | light | default | pm.full | all |
|------|:-----:|:-------:|:-------:|:---:|
| meegle.space.list | * | * | * | * |
| meegle.space.detail | * | * | * | * |
| meegle.space.types | * | * | * | * |
| meegle.space.teamMembers | | * | * | * |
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
| meegle.workflow.nodeOperate | | * | * | * |
| meegle.workflow.preflight/wbs | | | | * |
| meegle.view.list | | * | * | * |
| meegle.view.createCondition/updateCondition | | | | * |
| meegle.comment.list | | * | * | * |
| meegle.comment.add | | * | * | * |
| meegle.subtask.list | | * | * | * |
| meegle.user.query | * | * | * | * |
| meegle.user.resolve | | * | * | * |
| meegle.user.enrich/search | | | | * |
| meegle.user.group.* | | | | * |
| meegle.tenant.entitlement | | | | * |
| meegle.agent.planWrite | | * | * | * |
| meegle.workhour.* | | | * | * |
| meegle.attachment.* | | | * | * |
| meegle.measure.* | | | * | * |
| meegle.config.* (读) | | | * | * |
| meegle.config.* (增删改) | | | | * |
| meegle.config.resource.* | | | | * |
