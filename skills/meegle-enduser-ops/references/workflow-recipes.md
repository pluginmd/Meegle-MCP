# Workflow Recipes

## Query Workflow State

```
meegle.workflow.query
  path: { project_key: "69zyer", work_item_type_key: "story", work_item_id: 123 }
  data: {}   // flow_type auto-detected
```

## Get Required Info Before Transition

```
meegle.workflow.requiredInfo
  data: {
    project_key: "69zyer",
    work_item_id: 123,
    node_id: "doing",
    mode: "unfinished"
  }
```

## Complete a Node (Confirm)

```
meegle.workflow.nodeOperate
  path: { project_key: "69zyer", work_item_type_key: "story", work_item_id: 123, node_id: "doing" }
  data: {
    action: "confirm",
    role_assignee: [
      { role: "RD", owners: ["user_key_1"] }
    ],
    schedules: {
      estimate_start_date: 1704067200000,
      estimate_end_date: 1704153599999,
      points: 5
    },
    fields: [
      { field_key: "priority", field_value: { "value": "option_1" } }
    ]
  }
```

## Rollback a Node

```
meegle.workflow.nodeOperate
  path: { ..., node_id: "doing" }
  data: {
    action: "rollback",
    rollback_reason: "Need rework on edge cases"
  }
```

## State Flow Transition

```
meegle.workflow.stateChange
  path: { project_key: "69zyer", work_item_type_key: "story", work_item_id: 123 }
  data: {
    transition_id: 12345,
    role_owners: [
      { role: "QA", owners: ["user_key_2"] }
    ],
    fields: [
      { field_key: "description", field_value: "Ready for QA" }
    ]
  }
```

## Update Node Without Transition

```
meegle.workflow.nodeUpdate
  path: { project_key: "69zyer", work_item_type_key: "story", work_item_id: 123, node_id: "doing" }
  data: {
    node_owners: ["user_key_1"],
    schedules: {
      estimate_end_date: 1704240000000,
      points: 8
    }
  }
```

## Plan Before Write

```
meegle.agent.planWrite
  path: { project_key: "69zyer", work_item_type_key: "story", work_item_id: 123 }
  data: {
    resource: "node",
    node_id: "doing"
  }
→ returns: can_proceed, kind, resolution, suggested_commands
```

## Create Subtask

```
meegle.subtask.create
  path: { project_key: "69zyer", work_item_type_key: "story", work_item_id: 123 }
  data: {
    node_id: "doing",
    name: "Write unit tests",
    assignee: ["user_key_1"],
    schedule: {
      estimate_start_date: 1704067200000,
      estimate_end_date: 1704153599999,
      points: 3
    },
    note: "Cover all edge cases"
  }
```

## Complete Subtask

```
meegle.subtask.operate
  path: { ..., task_id: "task_001" }
  data: { operate: "confirm" }
```

## Abort Work Item

```
meegle.workitem.abort
  path: { project_key: "69zyer", work_item_type_key: "story", work_item_id: 123 }
  data: {
    is_aborted: true,
    reason_option: "cancel",
    reason: "Deprioritized in sprint planning"
  }
```

## Restore Work Item

```
meegle.workitem.restore
  path: { project_key: "69zyer", work_item_type_key: "story", work_item_id: 123 }
  data: {
    is_aborted: false,
    reason_option: "rollback",
    reason: "Aborted by mistake"
  }
```
