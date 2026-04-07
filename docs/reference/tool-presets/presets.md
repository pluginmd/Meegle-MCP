# Tool Presets

Presets are curated tool collections for common use cases. Select with `-t`.

```bash
meegle-mcp mcp -i <ID> -s <SECRET> -t "preset.light"
meegle-mcp mcp -i <ID> -s <SECRET> -t "preset.light,meegle.comment.add"
```

## Preset Overview

| Preset | Count | Description |
|--------|:-----:|-------------|
| `preset.light` | 8 | Read-only basics |
| `preset.default` | 28 | Standard PM (default) |
| `preset.space.default` | 5 | Space management |
| `preset.workitem.default` | 8 | Work item CRUD |
| `preset.workflow.default` | 5 | Workflow operations |
| `preset.view.default` | 3 | View queries |
| `preset.pm.full` | 62 | Full project management |
| `preset.all` | 102 | Everything |
| `preset.config.default` | 6 | Config inspection |

## Preset Matrix

| Tool | light | default | pm.full | all |
|------|:-----:|:-------:|:-------:|:---:|
| meegle.space.list | * | * | * | * |
| meegle.space.detail | * | * | * | * |
| meegle.space.types | * | * | * | * |
| meegle.space.teamMembers | | * | * | * |
| meegle.space.businessLines | | * | * | * |
| meegle.space.relation.* | | | * | * |
| meegle.workitem.get | * | * | * | * |
| meegle.workitem.meta | * | * | * | * |
| meegle.workitem.create | | * | * | * |
| meegle.workitem.update | | * | * | * |
| meegle.workitem.remove | | * | * | * |
| meegle.workitem.abort/restore | | | * | * |
| meegle.workitem.freeze/unfreeze | | | | * |
| meegle.workitem.updateCompound | | | | * |
| meegle.workitem.search.filter | * | * | * | * |
| meegle.workitem.search.byParams | | * | * | * |
| meegle.workitem.search.filterAcross | | | * | * |
| meegle.workitem.search.byRelation | | | * | * |
| meegle.workitem.search.compositive | | | * | * |
| meegle.workitem.search.smart | | | | * |
| meegle.workitem.search.universal | | | | * |
| meegle.workitem.opRecords | | * | * | * |
| meegle.workitem.batch.update | | | * | * |
| meegle.workitem.batch.taskResult | | | | * |
| meegle.workitem.batch.deliverables | | | | * |
| meegle.workitem.review.* | | | | * |
| meegle.workitem.chat.botJoin | | | | * |
| meegle.workflow.query | * | * | * | * |
| meegle.workflow.requiredInfo | | * | * | * |
| meegle.workflow.stateChange | | * | * | * |
| meegle.workflow.nodeOperate | | * | * | * |
| meegle.workflow.nodeUpdate | | * | * | * |
| meegle.workflow.preflight | | | | * |
| meegle.workflow.wbs | | | | * |
| meegle.view.list | | * | * | * |
| meegle.view.fixItems | | * | * | * |
| meegle.view.panoramicItems | | * | * | * |
| meegle.view.createFix/updateFix/delete | | | * | * |
| meegle.view.createCondition/updateCondition | | | | * |
| meegle.comment.list | | * | * | * |
| meegle.comment.add | | * | * | * |
| meegle.comment.update/remove | | | * | * |
| meegle.subtask.list | | * | * | * |
| meegle.subtask.create | | * | * | * |
| meegle.subtask.update/operate/search | | | * | * |
| meegle.workhour.* | | | * | * |
| meegle.attachment.upload/download/delete | | | * | * |
| meegle.attachment.uploadFile | | | | * |
| meegle.user.query | * | * | * | * |
| meegle.user.resolve | | * | * | * |
| meegle.user.enrich/search | | | | * |
| meegle.user.group.* | | | | * |
| meegle.measure.* | | | * | * |
| meegle.tenant.info/spaces | | | * | * |
| meegle.tenant.entitlement | | | | * |
| meegle.config.* (read) | | | * | * |
| meegle.config.* (create/update/delete) | | | | * |
| meegle.config.resource.* | | | | * |
| meegle.agent.planWrite | | * | * | * |
