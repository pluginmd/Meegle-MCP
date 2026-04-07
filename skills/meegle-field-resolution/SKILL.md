---
name: meegle-field-resolution
description: Trigger whenever a Meegle operation involves reading or writing field values. This skill provides the complete field type resolution matrix, the mandatory meta-first discovery path, and exact value formats for all 14 field types. Used by Builder, End User, and Reporter personas.
---

# Meegle Field Resolution

Never write a field value without knowing its type. Always resolve through metadata first.

## Resolution Path

```
Step 1: meegle.workitem.meta
  → path: { project_key, work_item_type_key }
  → returns all field definitions with field_type, options, constraints

Step 2: Find your target field in the response
  → match by field_key or field_name

Step 3: Use the correct value format from the matrix below
```

## Field Type Matrix

| Field Type | Accepts | Example Value | Notes |
|------------|---------|---------------|-------|
| `text` | string | `"Login page bug"` | Direct string |
| `multi-pure-text` | markdown string | `"# Title\nContent"` | Supports markdown |
| `number` | number | `42` | Direct number |
| `bool` | boolean | `true` | Direct boolean |
| `link` | URL string | `"https://example.com"` | Direct string |
| `select` | option object | `{"value": "option_1"}` | Must use option VALUE from meta, not label |
| `radio` | option object | `{"value": "option_2"}` | Same as select |
| `multi-select` | option array | `[{"value":"o1"},{"value":"o2"}]` | Array of option objects |
| `user` | user_key string | `"7455245532160589843"` | Single user key |
| `multi-user` | user_key array | `["key1","key2"]` | Array of user keys |
| `date` | ms timestamp | `1704067200000` | Milliseconds since epoch |
| `schedule` | schedule object | See below | Start/end dates + points |
| `precise_date` | date range object | See below | Start/end with precise times |
| `work_item_related_select` | instance ID | `1234567890` | Work item ID, NOT name |
| `work_item_related_multi_select` | ID array | `[123, 456]` | Work item IDs, NOT names |
| `compound_field` | nested JSON | See below | Complex, use body payload |
| `tree-select` | tree node value | `{"value": "node_id"}` | Hierarchical selection |

## Critical Formats

### select / radio

```json
// WRONG — using display label
{ "field_key": "priority", "field_value": "P0" }

// RIGHT — using option value from meta
{ "field_key": "priority", "field_value": { "value": "option_1" } }
```

How to find the correct value:
1. Call `workitem.meta`
2. Find the field by `field_key`
3. Look at `options` array
4. Each option has `value` (internal) and `label` (display)
5. Use the `value`, never the `label`

### work_item_related_select / work_item_related_multi_select

```json
// WRONG — using display name
{ "param_key": "planning_version", "value": ["Version 2.0"] }

// RIGHT — using instance ID
{ "param_key": "planning_version", "value": [1234567890] }
```

Resolution:
1. `workitem.search.filter` → search by name → get instance ID
2. Use the numeric ID in your filter or field value

### schedule

```json
{
  "estimate_start_date": 1704067200000,
  "estimate_end_date": 1704153599999,
  "points": 5,
  "is_auto": false
}
```

- All dates in millisecond timestamps
- `is_auto`: true = auto-calculate from children, false = explicit values
- `points`: story points / estimation

### precise_date

```json
{
  "start_time": 1704067200000,
  "end_time": 1704153599999
}
```

### compound_field

Complex nested structure. Always use full body payload:

```json
{
  "project_key": "...",
  "work_item_type_key": "...",
  "work_item_id": 123,
  "field_key": "compound_field_name",
  "field_value": { ... }
}
```

## Array Field Syntax

```
RIGHT:  field_key=[1,2,3]
WRONG:  field_key[]=1
```

Array values must be on the right side of the equals sign as a JSON array.

## Common Mistakes

| Mistake | Why it fails | Fix |
|---------|-------------|-----|
| Use label "P0" for select | API expects option value, not label | Get value from `workitem.meta` options |
| Use name "Version 2.0" for related field | API expects numeric instance ID | Search by name first, use returned ID |
| Use `field_value_pairs` in search | That's for create/update, not search | Use `search_params` with `param_key` |
| Use `field_key[]=value` syntax | Invalid format | Use `field_key=[value1,value2]` |
| Skip `workitem.meta` call | Guessing values leads to silent failures | Always call meta first |
| Use string "true" for bool | API expects boolean type | Use `true` not `"true"` |
| Use seconds for date | API expects milliseconds | Multiply by 1000 |

## Role Assignee Format

Used in workflow operations (nodeOperate, nodeUpdate, stateChange, subtask):

```json
[
  {
    "role": "RD",
    "owners": ["user_key_1", "user_key_2"]
  },
  {
    "role": "QA",
    "owners": ["user_key_3"]
  }
]
```

- `role`: role ID, role name, or role alias
- `owners`: array of user_key, email, or out_id
