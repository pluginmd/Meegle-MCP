import { z } from 'zod';
import { McpTool } from '../types';

export type SubtaskToolName =
  | 'meegle.subtask.list'
  | 'meegle.subtask.search'
  | 'meegle.subtask.create'
  | 'meegle.subtask.update'
  | 'meegle.subtask.operate';

export const subtaskList: McpTool = {
  project: 'subtask',
  name: 'meegle.subtask.list',
  description: 'List sub-tasks under a specific workflow node of a work item.',
  path: '/open_api/:project_key/work_item/:work_item_type_key/:work_item_id/workflow/task',
  httpMethod: 'GET',
  accessTokens: ['plugin_with_user_key'],
  schema: {
    path: z.object({
      project_key: z.string().describe('Project/space key'),
      work_item_type_key: z.string().describe('Work item type key'),
      work_item_id: z.number().describe('Work item ID'),
    }),
    params: z.object({
      node_id: z.string().optional().describe('Node ID to filter sub-tasks by'),
    }).optional(),
  },
};

export const subtaskSearch: McpTool = {
  project: 'subtask',
  name: 'meegle.subtask.search',
  description: 'Search sub-tasks across project spaces with filters.',
  path: '/open_api/work_item/subtask/search',
  httpMethod: 'POST',
  accessTokens: ['plugin_with_user_key'],
  schema: {
    data: z.object({
      project_keys: z.array(z.string()).optional().describe('Project keys to search across'),
      name: z.string().optional().describe('Sub-task name (fuzzy match)'),
      user_keys: z.array(z.string()).optional().describe('Assignee user keys'),
      status: z.number().optional().describe('Sub-task status: 0=in progress, 1=completed'),
      page_num: z.number().optional(),
      page_size: z.number().optional(),
    }),
  },
};

export const subtaskCreate: McpTool = {
  project: 'subtask',
  name: 'meegle.subtask.create',
  description: 'Create a sub-task under a workflow node.',
  path: '/open_api/:project_key/work_item/:work_item_type_key/:work_item_id/workflow/task/create',
  httpMethod: 'POST',
  accessTokens: ['plugin_with_user_key'],
  schema: {
    path: z.object({
      project_key: z.string().describe('Project/space key'),
      work_item_type_key: z.string().describe('Work item type key'),
      work_item_id: z.number().describe('Work item ID'),
    }),
    data: z.object({
      node_id: z.string().describe('Node ID to create sub-task under'),
      name: z.string().describe('Sub-task name'),
      assignee: z.array(z.string()).optional().describe('Assignee user keys'),
      role_assignee: z.array(z.object({
        role: z.string(),
        owners: z.array(z.string()),
      })).optional().describe('Role-based assignees'),
      schedule: z.object({
        estimate_start_date: z.number().optional().describe('Start date (ms timestamp)'),
        estimate_end_date: z.number().optional().describe('End date (ms timestamp)'),
        points: z.number().optional().describe('Story points'),
      }).optional().describe('Schedule/estimation'),
      note: z.string().optional().describe('Sub-task note/description'),
      field_value_pairs: z.array(z.object({
        field_key: z.string(),
        field_value: z.any(),
      })).optional().describe('Custom field values'),
    }),
  },
};

export const subtaskUpdate: McpTool = {
  project: 'subtask',
  name: 'meegle.subtask.update',
  description: 'Update a sub-task (name, owners, schedule, note).',
  path: '/open_api/:project_key/work_item/:work_item_type_key/:work_item_id/workflow/task/:task_id',
  httpMethod: 'PUT',
  accessTokens: ['plugin_with_user_key'],
  schema: {
    path: z.object({
      project_key: z.string().describe('Project/space key'),
      work_item_type_key: z.string().describe('Work item type key'),
      work_item_id: z.number().describe('Work item ID'),
      task_id: z.string().describe('Sub-task ID'),
    }),
    data: z.object({
      name: z.string().optional().describe('Sub-task name'),
      assignee: z.array(z.string()).optional().describe('Assignee user keys'),
      role_assignee: z.array(z.object({
        role: z.string(),
        owners: z.array(z.string()),
      })).optional().describe('Role-based assignees'),
      schedule: z.object({
        estimate_start_date: z.number().optional(),
        estimate_end_date: z.number().optional(),
        points: z.number().optional(),
      }).optional(),
      note: z.string().optional().describe('Sub-task note'),
      field_value_pairs: z.array(z.object({
        field_key: z.string(),
        field_value: z.any(),
      })).optional().describe('Custom field values'),
    }),
  },
};

export const subtaskOperate: McpTool = {
  project: 'subtask',
  name: 'meegle.subtask.operate',
  description: 'Operate on a sub-task: confirm (complete) or rollback.',
  path: '/open_api/:project_key/work_item/:work_item_type_key/:work_item_id/workflow/task/:task_id/operate',
  httpMethod: 'POST',
  accessTokens: ['plugin_with_user_key'],
  schema: {
    path: z.object({
      project_key: z.string().describe('Project/space key'),
      work_item_type_key: z.string().describe('Work item type key'),
      work_item_id: z.number().describe('Work item ID'),
      task_id: z.string().describe('Sub-task ID'),
    }),
    data: z.object({
      operate: z.enum(['confirm', 'rollback']).describe('Operation type'),
    }),
  },
};

export const subtaskTools: McpTool[] = [
  subtaskList,
  subtaskSearch,
  subtaskCreate,
  subtaskUpdate,
  subtaskOperate,
];
