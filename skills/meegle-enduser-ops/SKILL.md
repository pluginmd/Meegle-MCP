---
name: meegle-enduser-ops
description: Trigger when a task mentions creating, updating, or managing work items, transitioning workflow states, operating on nodes, managing subtasks, adding comments, logging work hours, uploading attachments, or aborting/restoring items. Covers the full End User persona for daily project management operations including the complete workflow engine (node flow and state flow).
---

# Meegle End User Operations

Daily PM operations: work item CRUD, workflow transitions, subtasks, comments, workhours, attachments.

## Trigger Cues

- "create story/issue/task", "update work item", "delete item"
- "change status", "move to next stage", "complete node", "rollback"
- "add subtask", "log hours", "upload file", "add comment"
- "abort", "restore", "freeze", "assign to"
- work item IDs, node names, state names

## Work Item Operations

### Create

Always get metadata first:

```
1. meegle.workitem.meta    → get field definitions and option values
2. meegle.workitem.create  → create with correct field_value_pairs
```

```
meegle.workitem.create
  path: { project_key }
  data: {
    work_item_type_key: "story",
    name: "Implement login page",
    field_value_pairs: [
      { field_key: "priority", field_value: { "value": "option_2" } }
    ]
  }
```

CRITICAL: Use real option values from meta, not display labels. See `meegle-field-resolution`.

### Update

```
1. meegle.workitem.get     → verify target exists
2. meegle.workitem.update  → update specific fields
```

```
meegle.workitem.update
  path: { project_key, work_item_type_key, work_item_id }
  data: {
    update_fields: [
      { field_key: "priority", field_value: { "value": "option_1" } }
    ]
  }
```

### Abort / Restore

```
meegle.workitem.abort
  data: {
    is_aborted: true,
    reason_option: "cancel",       // cancel | repeat | test | other
    reason: "No longer needed"     // required when reason_option = "other"
  }

meegle.workitem.restore
  data: {
    is_aborted: false,
    reason_option: "rollback",     // restart | rollback | test | other
    reason: "Aborted by mistake"
  }
```

## Workflow Engine

### Detect Flow Type

```
meegle.workflow.query
  → returns workflow_nodes (node flow) or state_flow_nodes (state flow)
  → flow_type: 0 = node flow, 1 = state flow
  → auto-detected if omitted
```

### Node Flow: Complete Sequence

```
1. meegle.workflow.query          → see all nodes, find active node
2. meegle.agent.planWrite         → pre-check: can_proceed, blockers, metadata
3. meegle.workflow.requiredInfo   → see required fields for transition
4. meegle.workflow.nodeOperate    → confirm or rollback the node
5. → verify via workflow.query readback
```

Node operate request:

```
meegle.workflow.nodeOperate
  path: { project_key, work_item_type_key, work_item_id, node_id }
  data: {
    action: "confirm",             // "confirm" or "rollback"
    rollback_reason: "...",        // required when action = "rollback"
    node_owners: ["user_key_1"],
    role_assignee: [
      { role: "RD", owners: ["user_key_1", "user_key_2"] }
    ],
    schedules: {
      estimate_start_date: 1704067200000,   // ms timestamp
      estimate_end_date: 1704153599999,
      points: 5,
      is_auto: false
    },
    fields: [
      { field_key: "priority", field_value: { "value": "option_1" } }
    ]
  }
```

### State Flow: Complete Sequence

```
1. meegle.workflow.query          → see state_flow_nodes, connections
2. meegle.workflow.requiredInfo   → required fields for target state
3. meegle.workflow.stateChange    → transition with transition_id
```

State change request:

```
meegle.workflow.stateChange
  path: { project_key, work_item_type_key, work_item_id }
  data: {
    transition_id: 12345,          // from workflow.query connections
    fields: [...],
    role_owners: [
      { role: "QA", owners: ["user_key"] }
    ]
  }
```

### Node Update (without transition)

Update node metadata without completing/rolling back:

```
meegle.workflow.nodeUpdate
  path: { project_key, work_item_type_key, work_item_id, node_id }
  data: {
    node_owners: [...],
    role_assignee: [...],
    schedules: { ... },
    fields: [...]
  }
```

### Agent Plan Write

Call BEFORE any write operation for intelligent planning:

```
meegle.agent.planWrite
  → returns: kind (workitem/node/subtask), can_proceed, blockers, suggested_commands
  → read-only, safe to call anytime
```

## Subtask Operations

```
1. meegle.subtask.list      → see existing subtasks per node
2. meegle.subtask.create    → create under a node
3. meegle.subtask.update    → update name, assignee, schedule, note
4. meegle.subtask.operate   → confirm or rollback
```

Create subtask:

```
meegle.subtask.create
  path: { project_key, work_item_type_key, work_item_id }
  data: {
    node_id: "doing",
    name: "Write unit tests",
    assignee: ["user_key_1"],
    role_assignee: [ { role: "RD", owners: ["user_key_1"] } ],
    schedule: {
      estimate_start_date: 1704067200000,
      estimate_end_date: 1704153599999,
      points: 3
    },
    note: "Cover all edge cases",
    field_value_pairs: [...]
  }
```

## Comment Operations

```
meegle.comment.list     → list with pagination (params: page_num, page_size)
meegle.comment.add      → data: { content: "text" } or { rich_text: {...} }
meegle.comment.update   → path includes comment_id
meegle.comment.remove   → path includes comment_id
```

## Work Hour Operations

```
meegle.workhour.list     → data: { project_key, work_item_type_key, work_item_id }
meegle.workhour.create   → data: any (CreateWorkHourRecordRequest body)
meegle.workhour.update   → data: any (UpdateWorkHourRecordRequest body)
meegle.workhour.delete   → data: { working_hour_record_ids: [1, 2, 3] }  // batch
```

## Attachment Operations

```
meegle.attachment.upload     → attach file to work item field
meegle.attachment.download   → data: { uuid: "attachment-uuid" }
meegle.attachment.delete     → data: { project_key, work_item_id, uuids: ["uuid1"] }
```

## Safety Reminders

1. Always `workitem.get` before `workitem.update` or `workitem.remove`
2. Always `workflow.query` before `workflow.nodeOperate` or `workflow.stateChange`
3. Always get user approval before abort, restore, freeze, or delete operations
4. Use `meegle-field-resolution` for correct field values
5. Check `meegle-deadly-pitfalls` before search or view operations
