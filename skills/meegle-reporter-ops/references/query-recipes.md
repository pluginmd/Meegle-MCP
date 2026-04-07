# Query Recipes

## Resolve a View

```
1. meegle.view.list
   data: { work_item_type_key: "story" }

2. Check view_type in response:
   view_type = 2 → meegle.view.fixItems
   view_type = 1 → meegle.view.panoramicItems
```

## Fetch Fixed View Items

```
meegle.view.fixItems
  path: { project_key: "69zyer", view_id: "sypbi-z60" }
  params: { page_num: 1, page_size: 50 }
```

## Find Version by Name

```
meegle.workitem.search.filter
  path: { project_key: "69zyer" }
  data: {
    work_item_type_keys: ["version"],
    work_item_name: "260312"
  }
→ returns version instance with id
```

## Find Stories by Planning Version

```
Step 1: Get version ID (see above) → e.g. 1234567890

Step 2:
meegle.workitem.search.byParams
  path: { project_key: "69zyer", work_item_type_key: "story" }
  data: {
    search_group: {
      conjunction: "AND",
      search_params: [{
        param_key: "planning_version",
        operator: "CONTAINS",
        value: [1234567890]
      }]
    },
    page_size: 200,
    page_num: 1,
    fields: ["name", "owner", "priority", "planning_version", "work_item_status"]
  }
```

## Resolve User IDs

```
meegle.user.resolve
  data: {
    user_keys: ["7455245532160589843", "6981271057759993857"]
  }
→ returns display_name for each user
```

## Batch Enrich JSON Report

```
meegle.user.enrich
  data: {
    body: {
      "rows": [
        { "tech_owner_id": "7455245532160589843", "count": 49 }
      ]
    },
    fields: ["tech_owner_id"],
    id_type: "user_key",
    replace: false
  }
→ adds tech_owner_id_display_name to each row
```

## Operation History

```
meegle.workitem.opRecords
  data: {
    project_key: "69zyer",
    work_item_ids: [6300034462],
    operation_type: ["modify", "create"],
    op_record_module: ["field_mod"],
    page_size: 200
  }
```
