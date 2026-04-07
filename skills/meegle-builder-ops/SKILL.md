---
name: meegle-builder-ops
description: Trigger when a task mentions configuring a Meegle space, creating work item types, designing workflow templates, creating custom fields, creating flow roles, managing template nodes, binding fields or roles to nodes, updating predecessor relationships, or setting up state-flow template states. Covers the full Builder persona for space architecture and template configuration.
---

# Meegle Builder Operations

Build and configure Meegle spaces: fields, roles, templates, nodes, relations, and resources.

## Trigger Cues

- "create field", "add custom field", "configure field"
- "create role", "flow role", "assign role to node"
- "create template", "design workflow", "configure template"
- "add node", "bind field to node", "predecessor", "state flow"
- "create relation type", "resource config"
- `config field`, `config role`, `config template`, `config relation`, `config resource`

## Core Rules

1. Prefer MCP tools over hand-editing template JSON.
2. Always confirm scope (project_key, type_key, template_id) before writing.
3. Always re-read template detail after writes to verify.
4. Destructive operations (delete role, delete template, delete field) require explicit user approval.
5. Validate node graph after predecessor changes to detect cycles.

## Full Builder Flow

### Step 1: Confirm Scope

```
meegle.space.list                    → pick project_key
meegle.space.types                   → pick work_item_type_key
meegle.config.template.list          → pick template_id
meegle.config.template.detail        → inspect current structure
```

### Step 2: Create Fields

```
meegle.config.field.create
  path: { project_key, work_item_type_key }
  data: {
    field_name: "Priority Label",
    field_type: "select",           // text, number, select, multi-select, user, date, etc.
    options: [...]                  // for select/multi-select types
  }
```

Field types: `text`, `number`, `select`, `multi-select`, `radio`, `user`, `multi-user`, `date`, `link`, `bool`, `compound_field`, `work_item_related_select`, `work_item_related_multi_select`.

### Step 3: Create Flow Roles

```
meegle.config.flowRole.create
  path: { project_key, work_item_type_key }
  data: { role_name: "RD Lead" }
```

### Step 4: Create Template Nodes

For node-flow templates: create nodes → set predecessors → bind fields → bind roles.

```
meegle.config.template.create
  data: {
    project_key, work_item_type_key,
    template_name: "Standard Dev Flow",
    template_config: { ... }
  }
```

### Step 5: Update Template

```
meegle.config.template.update
  data: {
    project_key, template_id,
    template_config: { ... }       // node configs, field bindings, role bindings
  }
```

### Step 6: Manage Relations

```
meegle.config.relation.list         → see existing relation types
meegle.config.relation.create       → create new relation type
meegle.config.relation.update       → modify relation type
meegle.config.relation.delete       → remove relation type (DANGEROUS)
```

### Step 7: Manage Resources

```
meegle.config.resource.query        → list resources
meegle.config.resource.search       → search resources
meegle.config.resource.createWorkitem → create work item from resource
meegle.config.resource.update       → update resource
meegle.config.resource.createInstance → create instance from resource
```

### Step 8: Verify

After every write, re-read to confirm:

```
meegle.config.template.detail       → verify node structure
meegle.config.field.list             → verify field exists
meegle.config.flowRole.list          → verify role exists
meegle.config.relation.list          → verify relation type
```

## Dangerous Operations

These require explicit user confirmation:

| Tool | Risk |
|------|------|
| `config.flowRole.delete` | Removes role from all nodes using it |
| `config.template.delete` | Destroys entire template |
| `config.relation.delete` | Removes relation type definition |
| `config.workitemType.update` | May break existing work items |

## Boundary

- Template `connections` (transitions between states) are read-only in current API.
- Node-flow relationships are writable through predecessor node configuration.
- State-flow transitions are managed through template state configuration.
