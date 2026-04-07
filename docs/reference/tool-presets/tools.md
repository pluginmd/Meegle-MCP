# Meegle MCP Tools Reference

Complete list of all 102 MCP tools with API endpoints.

---

## Space (9 tools)

| MCP Tool Name | Method | API Path | Description |
|---------------|--------|----------|-------------|
| `meegle.space.list` | POST | `/open_api/projects` | List accessible project spaces |
| `meegle.space.detail` | POST | `/open_api/projects/detail` | Get space details by keys |
| `meegle.space.types` | GET | `/open_api/:project_key/work_item/all-types` | List work item types in a space |
| `meegle.space.teamMembers` | GET | `/open_api/:project_key/teams/all` | Get team members |
| `meegle.space.businessLines` | GET | `/open_api/:project_key/business/all` | Get business lines |
| `meegle.space.relation.listRules` | POST | `/open_api/:project_key/relation/rules` | List relation rules |
| `meegle.space.relation.listItems` | POST | `/open_api/:project_key/relation/:type_key/:id/work_item_list` | List related items |
| `meegle.space.relation.bind` | POST | `/open_api/:project_key/relation/:type_key/:id/batch_bind` | Batch bind relations |
| `meegle.space.relation.unbind` | DELETE | `/open_api/:project_key/relation/:type_key/:id` | Unbind relation |

## Work Item (25 tools)

| MCP Tool Name | Method | API Path | Description |
|---------------|--------|----------|-------------|
| `meegle.workitem.get` | POST | `/open_api/:project_key/work_item/:type_key/query` | Query work items by IDs |
| `meegle.workitem.meta` | GET | `/open_api/:project_key/work_item/:type_key/meta` | Get field metadata |
| `meegle.workitem.create` | POST | `/open_api/:project_key/work_item/create` | Create work item |
| `meegle.workitem.update` | PUT | `/open_api/:project_key/work_item/:type_key/:id` | Update work item fields |
| `meegle.workitem.remove` | DELETE | `/open_api/:project_key/work_item/:type_key/:id` | Delete work item |
| `meegle.workitem.abort` | PUT | `/open_api/:project_key/work_item/:type_key/:id/abort` | Abort/terminate work item |
| `meegle.workitem.restore` | PUT | `/open_api/:project_key/work_item/:type_key/:id/abort` | Restore aborted work item |
| `meegle.workitem.freeze` | PUT | `/open_api/work_item/freeze` | Freeze work items |
| `meegle.workitem.unfreeze` | PUT | `/open_api/work_item/freeze` | Unfreeze work items |
| `meegle.workitem.opRecords` | POST | `/open_api/op_record/work_item/list` | Get operation history |
| `meegle.workitem.updateCompound` | POST | `/open_api/work_item/field_value/update_compound_field` | Update compound fields |
| `meegle.workitem.search.filter` | POST | `/open_api/:project_key/work_item/filter` | Search by name filter |
| `meegle.workitem.search.filterAcross` | POST | `/open_api/work_items/filter_across_project` | Search across projects |
| `meegle.workitem.search.byParams` | POST | `/open_api/:project_key/work_item/:type_key/search/params` | Advanced field search |
| `meegle.workitem.search.byRelation` | POST | `/open_api/:project_key/work_item/:type_key/:id/search_by_relation` | Search by relation |
| `meegle.workitem.search.compositive` | POST | `/open_api/compositive_search` | Composite search |
| `meegle.workitem.search.smart` | POST | `/open_api/compositive_search` | Smart natural language search |
| `meegle.workitem.search.universal` | POST | `/open_api/view_search/universal_search` | Universal view search |
| `meegle.workitem.batch.update` | POST | `/open_api/work_item/v2/batch/update` | Batch update |
| `meegle.workitem.batch.taskResult` | GET | `/open_api/work_item/batch/task_result` | Get batch task result |
| `meegle.workitem.batch.deliverables` | POST | `/open_api/work_item/deliverables/query` | Query deliverables |
| `meegle.workitem.review.update` | POST | `/open_api/work_item/review/update` | Update review |
| `meegle.workitem.review.batchQuery` | POST | `/open_api/work_item/review/batch_query` | Batch query reviews |
| `meegle.workitem.review.conclusionOptions` | POST | `/open_api/work_item/review/conclusion_options` | Get review options |
| `meegle.workitem.chat.botJoin` | POST | `/open_api/:project_key/work_item/:id/chat/bot_join` | Join bot to chat |

## Workflow (7 tools)

| MCP Tool Name | Method | API Path | Description |
|---------------|--------|----------|-------------|
| `meegle.workflow.query` | POST | `/open_api/:project_key/work_item/:type_key/:id/workflow/query` | Query workflow state |
| `meegle.workflow.preflight` | POST | `/open_api/:project_key/work_item/:type_key/:id/workflow/query` | Pre-check node write |
| `meegle.workflow.requiredInfo` | POST | `/open_api/work_item/transition_required_info/get` | Get required transition fields |
| `meegle.workflow.stateChange` | POST | `/open_api/:project_key/workflow/:type_key/:id/node/state_change` | Change workflow state |
| `meegle.workflow.nodeOperate` | POST | `/open_api/:project_key/workflow/:type_key/:id/node/:node_id/operate` | Confirm/rollback node |
| `meegle.workflow.nodeUpdate` | PUT | `/open_api/:project_key/workflow/:type_key/:id/node/:node_id` | Update node metadata |
| `meegle.workflow.wbs` | GET | `/open_api/:project_key/work_item/:type_key/:id/wbs_view` | Get WBS view |

## Subtask (5 tools)

| MCP Tool Name | Method | API Path | Description |
|---------------|--------|----------|-------------|
| `meegle.subtask.list` | GET | `/open_api/:project_key/work_item/:type_key/:id/workflow/task` | List sub-tasks |
| `meegle.subtask.search` | POST | `/open_api/work_item/subtask/search` | Search sub-tasks |
| `meegle.subtask.create` | POST | `/open_api/:project_key/work_item/:type_key/:id/workflow/task/create` | Create sub-task |
| `meegle.subtask.update` | PUT | `/open_api/:project_key/work_item/:type_key/:id/workflow/task/:task_id` | Update sub-task |
| `meegle.subtask.operate` | POST | `/open_api/:project_key/work_item/:type_key/:id/workflow/task/:task_id/operate` | Confirm/rollback sub-task |

## Comment (4 tools)

| MCP Tool Name | Method | API Path | Description |
|---------------|--------|----------|-------------|
| `meegle.comment.list` | GET | `/open_api/:project_key/work_item/:type_key/:id/comments` | List comments |
| `meegle.comment.add` | POST | `/open_api/:project_key/work_item/:type_key/:id/comment/create` | Add comment |
| `meegle.comment.update` | PUT | `/open_api/:project_key/work_item/:type_key/:id/comment/:comment_id` | Update comment |
| `meegle.comment.remove` | DELETE | `/open_api/:project_key/work_item/:type_key/:id/comment/:comment_id` | Delete comment |

## View (8 tools)

| MCP Tool Name | Method | API Path | Description |
|---------------|--------|----------|-------------|
| `meegle.view.list` | POST | `/open_api/:project_key/view_conf/list` | List views (check view_type) |
| `meegle.view.fixItems` | GET | `/open_api/:project_key/fix_view/:view_id` | Get fixed view items |
| `meegle.view.panoramicItems` | POST | `/open_api/:project_key/view/:view_id` | Get panoramic view items |
| `meegle.view.createFix` | POST | `/open_api/:project_key/:type_key/fix_view` | Create fixed view |
| `meegle.view.updateFix` | POST | `/open_api/:project_key/:type_key/fix_view/:view_id` | Update fixed view |
| `meegle.view.delete` | DELETE | `/open_api/:project_key/fix_view/:view_id` | Delete fixed view |
| `meegle.view.createCondition` | POST | `/open_api/view/v1/create_condition_view` | Create condition view |
| `meegle.view.updateCondition` | POST | `/open_api/view/v1/update_condition_view` | Update condition view |

## Attachment (4 tools)

| MCP Tool Name | Method | API Path | Description |
|---------------|--------|----------|-------------|
| `meegle.attachment.uploadFile` | POST | `/open_api/:project_key/file/upload` | Upload file to space |
| `meegle.attachment.upload` | POST | `/open_api/:project_key/work_item/:type_key/:id/file/upload` | Attach file to work item |
| `meegle.attachment.download` | POST | `/open_api/:project_key/work_item/:type_key/:id/file/download` | Download attachment |
| `meegle.attachment.delete` | POST | `/open_api/file/delete` | Delete attachment |

## Work Hour (4 tools)

| MCP Tool Name | Method | API Path | Description |
|---------------|--------|----------|-------------|
| `meegle.workhour.list` | POST | `/open_api/work_item/man_hour/records` | List work hour records |
| `meegle.workhour.create` | POST | `/open_api/:project_key/work_item/:type_key/:id/work_hour_record` | Create work hour |
| `meegle.workhour.update` | PUT | `/open_api/:project_key/work_item/:type_key/:id/work_hour_record` | Update work hour |
| `meegle.workhour.delete` | DELETE | `/open_api/:project_key/work_item/:type_key/:id/work_hour_record` | Delete work hours |

## User (7 tools)

| MCP Tool Name | Method | API Path | Description |
|---------------|--------|----------|-------------|
| `meegle.user.query` | POST | `/open_api/user/query` | Query user details |
| `meegle.user.resolve` | POST | `/open_api/user/query` | Resolve to display names |
| `meegle.user.enrich` | POST | `/open_api/user/query` | Batch enrich display names |
| `meegle.user.search` | POST | `/open_api/user/search` | Search users (user_token only) |
| `meegle.user.group.create` | POST | `/open_api/:project_key/user_group` | Create user group |
| `meegle.user.group.updateMembers` | PATCH | `/open_api/:project_key/user_group/members` | Update group members |
| `meegle.user.group.queryMembers` | POST | `/open_api/:project_key/user_groups/members/page` | Query group members |

## Tenant (3 tools)

| MCP Tool Name | Method | API Path | Description |
|---------------|--------|----------|-------------|
| `meegle.tenant.info` | GET | `/open_api/commercial/tenant` | Get tenant info |
| `meegle.tenant.entitlement` | GET | `/open_api/commercial/product/tenant_entitlement` | Query entitlements |
| `meegle.tenant.spaces` | POST | `/open_api/tenant/projects/install/list` | List tenant spaces |

## Measure (2 tools)

| MCP Tool Name | Method | API Path | Description |
|---------------|--------|----------|-------------|
| `meegle.measure.charts` | POST | `/open_api/measure/charts` | List charts |
| `meegle.measure.chartData` | GET | `/open_api/:project_key/measure/:chart_id` | Get chart data |

## Config (23 tools)

| MCP Tool Name | Method | API Path | Description |
|---------------|--------|----------|-------------|
| `meegle.config.workitemType.get` | GET | `/open_api/:project_key/work_item/type/:type_key` | Get type config |
| `meegle.config.workitemType.update` | PUT | `/open_api/:project_key/work_item/type/:type_key` | Update type config |
| `meegle.config.field.list` | POST | `/open_api/:project_key/field/all` | List fields |
| `meegle.config.field.create` | POST | `/open_api/:project_key/field/:type_key/create` | Create field |
| `meegle.config.field.update` | PUT | `/open_api/:project_key/field/:type_key` | Update field |
| `meegle.config.flowRole.list` | GET | `/open_api/:project_key/flow_roles/:type_key` | List flow roles |
| `meegle.config.flowRole.create` | POST | `/open_api/:project_key/flow_roles/:type_key/create_role` | Create role |
| `meegle.config.flowRole.update` | POST | `/open_api/:project_key/flow_roles/:type_key/update_role` | Update role |
| `meegle.config.flowRole.delete` | POST | `/open_api/:project_key/flow_roles/:type_key/delete_role` | Delete role |
| `meegle.config.template.list` | GET | `/open_api/:project_key/template_list/:type_key` | List templates |
| `meegle.config.template.detail` | GET | `/open_api/:project_key/template_detail/:template_id` | Get template detail |
| `meegle.config.template.create` | POST | `/open_api/template/v2/create_template` | Create template |
| `meegle.config.template.update` | PUT | `/open_api/template/v2/update_template` | Update template |
| `meegle.config.template.delete` | DELETE | `/open_api/template/v2/delete_template/:project_key/:id` | Delete template |
| `meegle.config.relation.list` | GET | `/open_api/:project_key/work_item/relation` | List relation types |
| `meegle.config.relation.create` | POST | `/open_api/work_item/relation/create` | Create relation type |
| `meegle.config.relation.update` | POST | `/open_api/work_item/relation/update` | Update relation type |
| `meegle.config.relation.delete` | DELETE | `/open_api/work_item/relation/delete` | Delete relation type |
| `meegle.config.resource.query` | POST | `/open_api/work_item/resource/query` | Query resources |
| `meegle.config.resource.createWorkitem` | POST | `/open_api/work_item/resource/create_work_item` | Create from resource |
| `meegle.config.resource.update` | POST | `/open_api/work_item/resource/update` | Update resource |
| `meegle.config.resource.search` | POST | `/open_api/work_item/resource/search/params` | Search resources |
| `meegle.config.resource.createInstance` | POST | `/open_api/work_item/resource/:project_key/:id/create_instance` | Create instance |

## Agent (1 tool)

| MCP Tool Name | Method | API Path | Description |
|---------------|--------|----------|-------------|
| `meegle.agent.planWrite` | POST | `/open_api/:project_key/work_item/:type_key/:id/workflow/query` | Plan write operation (read-only) |
