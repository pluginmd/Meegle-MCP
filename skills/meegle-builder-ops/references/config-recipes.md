# Configuration Recipes

## List Space Types

```
meegle.space.types
  path: { project_key: "69zyer" }
→ returns all work_item_type_key values
```

## List Templates

```
meegle.config.template.list
  path: { project_key: "69zyer", work_item_type_key: "story" }
→ returns template_id list
```

## Get Template Detail

```
meegle.config.template.detail
  path: { project_key: "69zyer", template_id: "tmpl_001" }
→ returns full template structure: nodes, fields, roles, connections
```

## Create a Custom Field

```
meegle.config.field.create
  path: { project_key: "69zyer", work_item_type_key: "story" }
  data: {
    field_name: "Risk Level",
    field_type: "select",
    options: [
      { label: "High", value: "high" },
      { label: "Medium", value: "medium" },
      { label: "Low", value: "low" }
    ]
  }
```

## Create a Flow Role

```
meegle.config.flowRole.create
  path: { project_key: "69zyer", work_item_type_key: "story" }
  data: { role_name: "Tech Lead" }
```

## Create a Template

```
meegle.config.template.create
  data: {
    project_key: "69zyer",
    work_item_type_key: "story",
    template_name: "Standard Dev Flow",
    template_config: { ... }
  }
```

## Update a Template

```
meegle.config.template.update
  data: {
    project_key: "69zyer",
    template_id: "tmpl_001",
    template_config: { ... }
  }
```

## List Relation Types

```
meegle.config.relation.list
  path: { project_key: "69zyer" }
→ returns relation type definitions
```

## Create Relation Type

```
meegle.config.relation.create
  data: {
    project_key: "69zyer",
    relation_name: "Blocks",
    relation_config: { ... }
  }
```

## List All Fields

```
meegle.config.field.list
  path: { project_key: "69zyer" }
  data: { work_item_type_key: "story" }
→ returns all field definitions
```

## List Flow Roles

```
meegle.config.flowRole.list
  path: { project_key: "69zyer", work_item_type_key: "story" }
→ returns all roles
```

## Verify After Write

After any config write, always re-read:

```
meegle.config.template.detail   → verify template structure
meegle.config.field.list         → verify field exists
meegle.config.flowRole.list      → verify role exists
meegle.config.relation.list      → verify relation type
```
