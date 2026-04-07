---
name: meegle-reporter-ops
description: Trigger when a task mentions reports, statistics, analysis, summaries, baselines, charts, dashboards, sprint reviews, or exporting data from Meegle. Covers the Reporter persona including view-based queries, search patterns, measure/chart tools, user resolution for human-readable output, and PMO baseline workflows.
---

# Meegle Reporter Operations

Query, analyze, and report on Meegle project data. Views, searches, charts, user resolution.

## Trigger Cues

- "report", "statistics", "analyze", "summarize", "baseline"
- "chart", "dashboard", "measure", "completion rate"
- "sprint review", "version report", "owner distribution"
- "export", "breakdown by status/priority/owner"

## Core Rules

1. Never leave raw user IDs in human-facing output. Always resolve to display names.
2. Never guess view type from URL. Always call `view.list` first.
3. Never pass display names for related field filters. Always resolve to instance IDs first.
4. Prefer view-scoped data over full space backlog unless user explicitly asks.

## Pattern 1: View-Based Analysis (PMO Baseline)

```
Step 1: meegle.view.list
  → data: { work_item_type_key: "story" }
  → inspect view_type in response

Step 2: Fetch items based on view_type
  IF view_type = 2 (fixed view):
    → meegle.view.fixItems
      path: { project_key, view_id }
      params: { page_num: 1, page_size: 50 }

  IF view_type = 1 (condition/panoramic view):
    → meegle.view.panoramicItems
      path: { project_key, view_id }
      data: { page_num: 1, page_size: 50 }

Step 3: meegle.workitem.get
  → query full details for returned work_item_ids
  → request specific fields: name, owner, priority, status, due_date

Step 4: meegle.user.resolve
  → collect all user_key values from data
  → deduplicate
  → resolve to display_name

Step 5: Build report
  → state distribution
  → owner distribution
  → priority coverage
  → due date coverage
  → age / stale updates
```

## Pattern 2: Search-Based Report

Choose the right search tool:

| Need | Tool | When |
|------|------|------|
| Quick name search | `workitem.search.filter` | Know part of the name |
| Field-level filter | `workitem.search.byParams` | Filter by priority, owner, status, dates |
| Cross-project | `workitem.search.filterAcross` | Multiple project_keys |
| Related field filter | `workitem.search.byParams` | planning_version, planning_sprint |
| Natural language | `workitem.search.smart` | User gives fuzzy query |
| Complex conditions | `workitem.search.compositive` | Multiple conditions with AND/OR |

### Related Field Search (CRITICAL)

WRONG:
```
search by-params with planning_version = "Version 2.0"
→ silently returns ALL items (condition ignored)
```

RIGHT:
```
Step 1: meegle.workitem.search.filter
  → search for version by name "Version 2.0"
  → get instance ID: 1234567890

Step 2: meegle.workitem.search.byParams
  → data: {
      search_group: {
        conjunction: "AND",
        search_params: [{
          param_key: "planning_version",
          operator: "CONTAINS",
          value: [1234567890]          // instance ID, NOT name
        }]
      }
    }
```

## Pattern 3: Chart / Measure Report

```
Step 1: meegle.measure.charts
  → data: { project_key, view_id }
  → returns list of chart definitions

Step 2: meegle.measure.chartData
  → path: { project_key, chart_id }
  → returns chart data for rendering
```

## Pattern 4: User Resolution for Reports

NEVER show raw user IDs in reports. Always resolve:

```
Step 1: Collect all user_key / user_id values from dataset
Step 2: Deduplicate
Step 3: meegle.user.resolve
  → data: { user_keys: ["key1", "key2", ...] }
Step 4: Map to display_name in output
  → Format: "Chinese Name (email_prefix)" or "Name (last4_of_key)"
```

For batch enrichment of JSON data:

```
meegle.user.enrich
  → data: {
      body: { ... the JSON to enrich ... },
      fields: ["tech_owner_id", "reviewers"],
      id_type: "user_key",
      replace: false               // adds _display_name suffix fields
    }
```

## Pattern 5: Operation History

```
meegle.workitem.opRecords
  → data: {
      project_key: "...",
      work_item_ids: [123, 456],     // array, max 50
      operation_type: ["modify", "create"],
      op_record_module: ["field_mod", "node_mod"],
      page_size: 200
    }
```

## Output Formatting Rules

1. Replace all `user_key` with `display_name`
2. Format dates as human-readable (not ms timestamps)
3. Map option values back to labels when possible (use meta)
4. Group and summarize — don't dump raw JSON to user
5. Include counts, percentages, and distributions
6. Call out anomalies: overdue items, unassigned items, stale items
