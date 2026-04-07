import { z } from 'zod';
import { McpTool } from '../types';

export type WorkHourToolName =
  | 'meegle.workhour.list'
  | 'meegle.workhour.create'
  | 'meegle.workhour.update'
  | 'meegle.workhour.delete';

export const workhourList: McpTool = {
  project: 'workhour',
  name: 'meegle.workhour.list',
  description: 'List work hour records for a work item. Supports pagination.',
  path: '/open_api/work_item/man_hour/records',
  httpMethod: 'POST',
  accessTokens: ['plugin_with_user_key'],
  schema: {
    data: z.object({
      project_key: z.string().describe('Project/space key'),
      work_item_type_key: z.string().describe('Work item type key'),
      work_item_id: z.number().describe('Work item ID'),
      page_num: z.number().optional().describe('Page number'),
      page_size: z.number().optional().describe('Page size'),
    }),
  },
};

export const workhourCreate: McpTool = {
  project: 'workhour',
  name: 'meegle.workhour.create',
  description: 'Create a work hour record to log time spent on a work item.',
  path: '/open_api/:project_key/work_item/:work_item_type_key/:work_item_id/work_hour_record',
  httpMethod: 'POST',
  accessTokens: ['plugin_with_user_key'],
  schema: {
    path: z.object({
      project_key: z.string().describe('Project/space key'),
      work_item_type_key: z.string().describe('Work item type key'),
      work_item_id: z.number().describe('Work item ID'),
    }),
    data: z.any().describe('CreateWorkHourRecordRequest body'),
  },
};

export const workhourUpdate: McpTool = {
  project: 'workhour',
  name: 'meegle.workhour.update',
  description: 'Update an existing work hour record.',
  path: '/open_api/:project_key/work_item/:work_item_type_key/:work_item_id/work_hour_record',
  httpMethod: 'PUT',
  accessTokens: ['plugin_with_user_key'],
  schema: {
    path: z.object({
      project_key: z.string().describe('Project/space key'),
      work_item_type_key: z.string().describe('Work item type key'),
      work_item_id: z.number().describe('Work item ID'),
    }),
    data: z.any().describe('UpdateWorkHourRecordRequest body'),
  },
};

export const workhourDelete: McpTool = {
  project: 'workhour',
  name: 'meegle.workhour.delete',
  description: 'Delete work hour records (supports batch deletion).',
  path: '/open_api/:project_key/work_item/:work_item_type_key/:work_item_id/work_hour_record',
  httpMethod: 'DELETE',
  accessTokens: ['plugin_with_user_key'],
  schema: {
    path: z.object({
      project_key: z.string().describe('Project/space key'),
      work_item_type_key: z.string().describe('Work item type key'),
      work_item_id: z.number().describe('Work item ID'),
    }),
    data: z.object({
      working_hour_record_ids: z.array(z.number()).describe('Work hour record IDs to delete'),
    }),
  },
};

export const workhourTools: McpTool[] = [
  workhourList,
  workhourCreate,
  workhourUpdate,
  workhourDelete,
];
