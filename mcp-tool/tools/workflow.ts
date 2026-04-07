import { z } from 'zod';
import { McpTool } from '../types';

export type WorkflowToolName =
  | 'meegle.workflow.query'
  | 'meegle.workflow.preflight'
  | 'meegle.workflow.requiredInfo'
  | 'meegle.workflow.stateChange'
  | 'meegle.workflow.nodeOperate'
  | 'meegle.workflow.nodeUpdate'
  | 'meegle.workflow.wbs';

export const workflowQuery: McpTool = {
  project: 'workflow',
  name: 'meegle.workflow.query',
  description: 'Query the current workflow state of a work item. Returns all nodes, their states, owners, and transitions.',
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
      flow_type: z.number().optional().describe('Flow type: 0=node flow, 1=state flow. Auto-detected if omitted.'),
    }).optional(),
  },
};

export const workflowPreflight: McpTool = {
  project: 'workflow',
  name: 'meegle.workflow.preflight',
  description: 'Pre-check a workflow node write operation. Returns structured inspection of node state, ownership mode, required fields, and suggested commands. Read-only - does not modify data.',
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
      node_id: z.string().describe('Node ID to preflight'),
      timezone: z.string().optional().describe('IANA timezone for date interpretation'),
    }),
  },
};

export const workflowRequiredInfo: McpTool = {
  project: 'workflow',
  name: 'meegle.workflow.requiredInfo',
  description: 'Get required fields and information needed for a workflow state transition.',
  path: '/open_api/work_item/transition_required_info/get',
  httpMethod: 'POST',
  accessTokens: ['plugin_with_user_key'],
  schema: {
    data: z.object({
      project_key: z.string().describe('Project/space key'),
      work_item_type_key: z.string().optional().describe('Work item type key'),
      work_item_id: z.number().describe('Work item ID'),
      node_id: z.string().optional().describe('Node/state key (node flow=node_key, state flow=target state key)'),
      mode: z.string().optional().describe('Query mode (e.g. "unfinished" for only incomplete required fields)'),
    }),
  },
};

export const workflowStateChange: McpTool = {
  project: 'workflow',
  name: 'meegle.workflow.stateChange',
  description: 'Transition a work item to a new workflow state (state flow mode).',
  path: '/open_api/:project_key/workflow/:work_item_type_key/:work_item_id/node/state_change',
  httpMethod: 'POST',
  accessTokens: ['plugin_with_user_key'],
  schema: {
    path: z.object({
      project_key: z.string().describe('Project/space key'),
      work_item_type_key: z.string().describe('Work item type key'),
      work_item_id: z.number().describe('Work item ID'),
    }),
    data: z.object({
      transition_id: z.number().describe('Transition ID from the workflow connections'),
      fields: z.array(z.object({
        field_key: z.string(),
        field_value: z.any(),
      })).optional().describe('Required fields to fill during transition'),
      role_owners: z.array(z.object({
        role: z.string(),
        owners: z.array(z.string()),
      })).optional().describe('Role assignments for the target state'),
    }),
  },
};

export const workflowNodeOperate: McpTool = {
  project: 'workflow',
  name: 'meegle.workflow.nodeOperate',
  description: 'Operate on a workflow node: confirm (complete) or rollback a node.',
  path: '/open_api/:project_key/workflow/:work_item_type_key/:work_item_id/node/:node_id/operate',
  httpMethod: 'POST',
  accessTokens: ['plugin_with_user_key'],
  schema: {
    path: z.object({
      project_key: z.string().describe('Project/space key'),
      work_item_type_key: z.string().describe('Work item type key'),
      work_item_id: z.number().describe('Work item ID'),
      node_id: z.string().describe('Node ID to operate on'),
    }),
    data: z.object({
      action: z.enum(['confirm', 'rollback']).describe('Operation type: confirm=complete, rollback=revert'),
      rollback_reason: z.string().optional().describe('Rollback reason (required when action=rollback)'),
      node_owners: z.array(z.string()).optional().describe('Node owner user keys'),
      role_assignee: z.array(z.object({
        role: z.string(),
        owners: z.array(z.string()),
      })).optional().describe('Role-based assignees'),
      schedules: z.object({
        estimate_start_date: z.number().optional().describe('Start date (ms timestamp)'),
        estimate_end_date: z.number().optional().describe('End date (ms timestamp)'),
        points: z.number().optional().describe('Story points'),
        is_auto: z.boolean().optional().describe('Auto-calculate schedule from children'),
      }).optional().describe('Schedule/estimation update'),
      fields: z.array(z.object({
        field_key: z.string(),
        field_value: z.any(),
      })).optional().describe('Fields to fill'),
    }),
  },
};

export const workflowNodeUpdate: McpTool = {
  project: 'workflow',
  name: 'meegle.workflow.nodeUpdate',
  description: 'Update node metadata: schedule, owners, fields on a workflow node.',
  path: '/open_api/:project_key/workflow/:work_item_type_key/:work_item_id/node/:node_id',
  httpMethod: 'PUT',
  accessTokens: ['plugin_with_user_key'],
  schema: {
    path: z.object({
      project_key: z.string().describe('Project/space key'),
      work_item_type_key: z.string().describe('Work item type key'),
      work_item_id: z.number().describe('Work item ID'),
      node_id: z.string().describe('Node ID to update'),
    }),
    data: z.object({
      node_owners: z.array(z.string()).optional().describe('Node owner user keys'),
      role_assignee: z.array(z.object({
        role: z.string(),
        owners: z.array(z.string()),
      })).optional().describe('Role-based assignees'),
      schedules: z.object({
        estimate_start_date: z.number().optional().describe('Start date (ms timestamp)'),
        estimate_end_date: z.number().optional().describe('End date (ms timestamp)'),
        points: z.number().optional().describe('Story points'),
        is_auto: z.boolean().optional().describe('Auto-calculate schedule'),
      }).optional().describe('Schedule/estimation update'),
      fields: z.array(z.object({
        field_key: z.string(),
        field_value: z.any(),
      })).optional().describe('Fields to update'),
    }),
  },
};

export const workflowWbs: McpTool = {
  project: 'workflow',
  name: 'meegle.workflow.wbs',
  description: 'Get WBS (Work Breakdown Structure) workflow view for a work item.',
  path: '/open_api/:project_key/work_item/:work_item_type_key/:work_item_id/wbs_view',
  httpMethod: 'GET',
  accessTokens: ['plugin_with_user_key'],
  schema: {
    path: z.object({
      project_key: z.string().describe('Project/space key'),
      work_item_type_key: z.string().describe('Work item type key'),
      work_item_id: z.number().describe('Work item ID'),
    }),
    params: z.object({
      query: z.any().optional().describe('WBS view query params'),
    }).optional(),
  },
};

export const workflowTools: McpTool[] = [
  workflowQuery,
  workflowPreflight,
  workflowRequiredInfo,
  workflowStateChange,
  workflowNodeOperate,
  workflowNodeUpdate,
  workflowWbs,
];
