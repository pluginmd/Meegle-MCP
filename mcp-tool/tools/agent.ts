import { z } from 'zod';
import { McpTool } from '../types';

export type AgentToolName =
  | 'meegle.agent.planWrite';

export const agentPlanWrite: McpTool = {
  project: 'agent',
  name: 'meegle.agent.planWrite',
  description: 'Plan a write operation on a work item. Returns resource type (workitem/node/subtask), blockers, available fields/roles metadata, and suggested follow-up commands. Read-only - does not modify data.',
  path: '/open_api/:project_key/work_item/:work_item_type_key/:work_item_id/workflow/query',
  httpMethod: 'POST',
  accessTokens: ['plugin_with_user_key'],
  schema: {
    path: z.object({
      project_key: z.string().describe('Project/space key'),
      work_item_type_key: z.string().describe('Work item type key'),
      work_item_id: z.number().describe('Work item ID'),
    }),
    data: z.object({
      resource: z.enum(['workitem', 'node', 'subtask']).optional().describe('Explicit planning target. If omitted, auto-inferred from active nodes.'),
      node_id: z.string().optional().describe('Node ID. If omitted, inferred from active nodes.'),
      task_id: z.number().optional().describe('Sub-task ID. If provided, switches to subtask planning.'),
      timezone: z.string().optional().describe('IANA timezone for date interpretation (e.g., Asia/Shanghai)'),
    }).optional(),
  },
};

export const agentTools: McpTool[] = [
  agentPlanWrite,
];
