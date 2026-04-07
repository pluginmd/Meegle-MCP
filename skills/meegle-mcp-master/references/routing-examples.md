# Routing Examples

## Example 1: User says "create a story"

```
Persona: End User
Skill: meegle-enduser-ops

Sequence:
1. meegle.space.list → pick project_key
2. meegle.space.types → confirm "story" type_key
3. meegle.workitem.meta → get field definitions
4. Confirm with user: "Creating story in space X with fields Y. Proceed?"
5. meegle.workitem.create → create the story
```

## Example 2: User says "show me sprint completion rate"

```
Persona: Reporter
Skill: meegle-reporter-ops

Sequence:
1. meegle.view.list → find sprint view, check view_type
2. meegle.view.fixItems or panoramicItems → get item IDs
3. meegle.workitem.get → get status for each item
4. meegle.user.resolve → resolve owner IDs
5. Calculate completion rate, build report
```

## Example 3: User says "add a custom field to our workflow"

```
Persona: Builder
Skill: meegle-builder-ops

Sequence:
1. meegle.space.types → confirm type_key
2. meegle.config.field.list → check field doesn't exist already
3. meegle.config.field.create → create the field
4. meegle.config.field.list → verify creation
```

## Example 4: User says "move this story to QA"

```
Persona: End User
Skill: meegle-enduser-ops (workflow section)

Sequence:
1. meegle.workflow.query → detect flow type, find current node
2. meegle.workflow.requiredInfo → check what's needed for transition
3. Confirm with user: "Moving story #123 from Dev to QA. Proceed?"
4. meegle.workflow.nodeOperate → action: confirm
   OR meegle.workflow.stateChange → transition_id from connections
```

## Example 5: User says "which stories are overdue?"

```
Persona: Reporter
Skill: meegle-reporter-ops

Sequence:
1. meegle.workitem.search.byParams → filter by due_date < today AND status != done
2. meegle.user.resolve → resolve owner IDs
3. Build overdue report with owner, days overdue, priority
```

## Error Recovery Example

```
User: "Update priority to P0"
Agent: meegle.workitem.update → err_code 20006

DO NOT guess "P0", "p0", "最高", "highest"

Instead:
1. meegle.workitem.meta → find priority field
2. Read options: [{ value: "option_1", label: "P0" }, ...]
3. Retry with: field_value: { "value": "option_1" }
```
