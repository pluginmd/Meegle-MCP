# Field Type Examples

## text

```json
{ "field_key": "name", "field_value": "Implement login page" }
```

## number

```json
{ "field_key": "story_points", "field_value": 8 }
```

## bool

```json
{ "field_key": "is_urgent", "field_value": true }
```

## select (single)

```json
// WRONG
{ "field_key": "priority", "field_value": "P0" }

// RIGHT — use option value from meta
{ "field_key": "priority", "field_value": { "value": "option_1" } }
```

## multi-select

```json
{ "field_key": "tags", "field_value": [{"value": "frontend"}, {"value": "urgent"}] }
```

## user (single)

```json
{ "field_key": "owner", "field_value": "7455245532160589843" }
```

## multi-user

```json
{ "field_key": "reviewers", "field_value": ["7455245532160589843", "6981271057759993857"] }
```

## date

```json
// Millisecond timestamp
{ "field_key": "due_date", "field_value": 1704067200000 }
```

## schedule

```json
{
  "field_key": "node_schedule",
  "field_value": {
    "estimate_start_date": 1704067200000,
    "estimate_end_date": 1704153599999,
    "points": 5,
    "is_auto": false
  }
}
```

## work_item_related_select

```json
// WRONG — display name
{ "field_key": "parent_story", "field_value": "Login Feature" }

// RIGHT — instance ID
{ "field_key": "parent_story", "field_value": 1234567890 }
```

## work_item_related_multi_select

```json
// WRONG — display names
{ "field_key": "planning_version", "field_value": ["Version 2.0", "Version 3.0"] }

// RIGHT — instance IDs
{ "field_key": "planning_version", "field_value": [1234567890, 9876543210] }
```

## role_assignee (workflow operations)

```json
[
  { "role": "RD", "owners": ["7455245532160589843"] },
  { "role": "QA", "owners": ["6981271057759993857", "1234567890123456789"] }
]
```

## Search Params (NOT field_value_pairs)

```json
// WRONG — field_value_pairs is for create/update only
{ "field_value_pairs": [{ "field_key": "priority", "field_value": "P0" }] }

// RIGHT — use search_group for search
{
  "search_group": {
    "conjunction": "AND",
    "search_params": [
      { "param_key": "priority", "operator": "=", "value": ["option_1"] },
      { "param_key": "owner", "operator": "=", "value": ["7455245532160589843"] }
    ]
  }
}
```

## Array Field Syntax

```
RIGHT:  planning_version=[1234567890,9876543210]
WRONG:  planning_version[]=1234567890
```
