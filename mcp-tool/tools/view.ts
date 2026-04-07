import { z } from 'zod';
import { McpTool } from '../types';

export type ViewToolName =
  | 'meegle.view.list'
  | 'meegle.view.fixItems'
  | 'meegle.view.panoramicItems'
  | 'meegle.view.createFix'
  | 'meegle.view.updateFix'
  | 'meegle.view.delete'
  | 'meegle.view.createCondition'
  | 'meegle.view.updateCondition';

export const viewList: McpTool = {
  project: 'view',
  name: 'meegle.view.list',
  description: 'List view configurations in a project space. Returns view_type (1=condition/panoramic, 2=fixed) to determine which items endpoint to use.',
  path: '/open_api/:project_key/view_conf/list',
  httpMethod: 'POST',
  accessTokens: ['plugin_with_user_key'],
  schema: {
    path: z.object({
      project_key: z.string().describe('Project/space key'),
    }),
    data: z.object({
      work_item_type_key: z.string().optional().describe('Filter by work item type'),
    }).optional(),
  },
};

export const viewFixItems: McpTool = {
  project: 'view',
  name: 'meegle.view.fixItems',
  description: 'Get items in a fixed view (view_type=2). Must call view.list first to confirm view_type.',
  path: '/open_api/:project_key/fix_view/:view_id',
  httpMethod: 'GET',
  accessTokens: ['plugin_with_user_key'],
  schema: {
    path: z.object({
      project_key: z.string().describe('Project/space key'),
      view_id: z.string().describe('View ID'),
    }),
    params: z.object({
      page_num: z.number().optional().describe('Page number'),
      page_size: z.number().optional().describe('Page size'),
    }).optional(),
  },
};

export const viewPanoramicItems: McpTool = {
  project: 'view',
  name: 'meegle.view.panoramicItems',
  description: 'Get items in a panoramic/condition view (view_type=1). Must call view.list first to confirm view_type.',
  path: '/open_api/:project_key/view/:view_id',
  httpMethod: 'POST',
  accessTokens: ['plugin_with_user_key'],
  schema: {
    path: z.object({
      project_key: z.string().describe('Project/space key'),
      view_id: z.string().describe('View ID'),
    }),
    data: z.object({
      page_num: z.number().optional(),
      page_size: z.number().optional(),
    }).optional(),
  },
};

export const viewCreateFix: McpTool = {
  project: 'view',
  name: 'meegle.view.createFix',
  description: 'Create a new fixed view in a project space.',
  path: '/open_api/:project_key/:work_item_type_key/fix_view',
  httpMethod: 'POST',
  accessTokens: ['plugin_with_user_key'],
  schema: {
    path: z.object({
      project_key: z.string().describe('Project/space key'),
      work_item_type_key: z.string().describe('Work item type key'),
    }),
    data: z.object({
      name: z.string().describe('View name'),
      work_item_ids: z.array(z.number()).optional().describe('Initial work item IDs'),
    }),
  },
};

export const viewUpdateFix: McpTool = {
  project: 'view',
  name: 'meegle.view.updateFix',
  description: 'Update a fixed view (name, work items).',
  path: '/open_api/:project_key/:work_item_type_key/fix_view/:view_id',
  httpMethod: 'POST',
  accessTokens: ['plugin_with_user_key'],
  schema: {
    path: z.object({
      project_key: z.string().describe('Project/space key'),
      work_item_type_key: z.string().describe('Work item type key'),
      view_id: z.string().describe('View ID'),
    }),
    data: z.object({
      name: z.string().optional().describe('Updated view name'),
      work_item_ids: z.array(z.number()).optional().describe('Updated work item IDs'),
    }),
  },
};

export const viewDelete: McpTool = {
  project: 'view',
  name: 'meegle.view.delete',
  description: 'Delete a fixed view.',
  path: '/open_api/:project_key/fix_view/:view_id',
  httpMethod: 'DELETE',
  accessTokens: ['plugin_with_user_key'],
  schema: {
    path: z.object({
      project_key: z.string().describe('Project/space key'),
      view_id: z.string().describe('View ID'),
    }),
  },
};

export const viewCreateCondition: McpTool = {
  project: 'view',
  name: 'meegle.view.createCondition',
  description: 'Create a new condition/panoramic view.',
  path: '/open_api/view/v1/create_condition_view',
  httpMethod: 'POST',
  accessTokens: ['plugin_with_user_key'],
  schema: {
    data: z.object({
      project_key: z.string().describe('Project/space key'),
      work_item_type_key: z.string().describe('Work item type key'),
      name: z.string().describe('View name'),
      conditions: z.any().optional().describe('View filter conditions'),
    }),
  },
};

export const viewUpdateCondition: McpTool = {
  project: 'view',
  name: 'meegle.view.updateCondition',
  description: 'Update a condition/panoramic view.',
  path: '/open_api/view/v1/update_condition_view',
  httpMethod: 'POST',
  accessTokens: ['plugin_with_user_key'],
  schema: {
    data: z.object({
      project_key: z.string().describe('Project/space key'),
      view_id: z.string().describe('View ID'),
      name: z.string().optional().describe('Updated view name'),
      conditions: z.any().optional().describe('Updated conditions'),
    }),
  },
};

export const viewTools: McpTool[] = [
  viewList,
  viewFixItems,
  viewPanoramicItems,
  viewCreateFix,
  viewUpdateFix,
  viewDelete,
  viewCreateCondition,
  viewUpdateCondition,
];
