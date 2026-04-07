import { z } from 'zod';
import { McpTool } from '../types';

export type SpaceToolName =
  | 'meegle.space.list'
  | 'meegle.space.detail'
  | 'meegle.space.types'
  | 'meegle.space.teamMembers'
  | 'meegle.space.businessLines'
  | 'meegle.space.relation.listRules'
  | 'meegle.space.relation.listItems'
  | 'meegle.space.relation.bind'
  | 'meegle.space.relation.unbind';

export const spaceList: McpTool = {
  project: 'space',
  name: 'meegle.space.list',
  description: 'List all project spaces accessible to the current user. Returns space keys, names, and basic info.',
  path: '/open_api/projects',
  httpMethod: 'POST',
  accessTokens: ['plugin', 'plugin_with_user_key'],
  schema: {
    data: z.object({
      user_key: z.string().describe('User key to query spaces for').optional(),
    }).optional(),
  },
};

export const spaceDetail: McpTool = {
  project: 'space',
  name: 'meegle.space.detail',
  description: 'Get detailed information about specific project spaces by their keys.',
  path: '/open_api/projects/detail',
  httpMethod: 'POST',
  accessTokens: ['plugin', 'plugin_with_user_key'],
  schema: {
    data: z.object({
      project_keys: z.array(z.string()).optional().describe('List of project/space keys to query'),
      simple_names: z.array(z.string()).optional().describe('List of space simple names to query'),
      user_key: z.string().optional().describe('User key to filter spaces by'),
    }),
  },
};

export const spaceTypes: McpTool = {
  project: 'space',
  name: 'meegle.space.types',
  description: 'List all work item types available in a project space (e.g. story, issue, task, custom types).',
  path: '/open_api/:project_key/work_item/all-types',
  httpMethod: 'GET',
  accessTokens: ['plugin', 'plugin_with_user_key'],
  schema: {
    path: z.object({
      project_key: z.string().describe('Project/space key'),
    }),
  },
};

export const spaceTeamMembers: McpTool = {
  project: 'space',
  name: 'meegle.space.teamMembers',
  description: 'Get all team members in a project space.',
  path: '/open_api/:project_key/teams/all',
  httpMethod: 'GET',
  accessTokens: ['plugin', 'plugin_with_user_key'],
  schema: {
    path: z.object({
      project_key: z.string().describe('Project/space key'),
    }),
  },
};

export const spaceBusinessLines: McpTool = {
  project: 'space',
  name: 'meegle.space.businessLines',
  description: 'Get all business lines in a project space.',
  path: '/open_api/:project_key/business/all',
  httpMethod: 'GET',
  accessTokens: ['plugin', 'plugin_with_user_key'],
  schema: {
    path: z.object({
      project_key: z.string().describe('Project/space key'),
    }),
  },
};

export const spaceRelationListRules: McpTool = {
  project: 'space',
  name: 'meegle.space.relation.listRules',
  description: 'List relation rules configured in a project space.',
  path: '/open_api/:project_key/relation/rules',
  httpMethod: 'POST',
  accessTokens: ['plugin', 'plugin_with_user_key'],
  schema: {
    path: z.object({
      project_key: z.string().describe('Project/space key'),
    }),
    data: z.object({}).optional(),
  },
};

export const spaceRelationListItems: McpTool = {
  project: 'space',
  name: 'meegle.space.relation.listItems',
  description: 'List related work items for a specific work item based on relation rules.',
  path: '/open_api/:project_key/relation/:work_item_type_key/:work_item_id/work_item_list',
  httpMethod: 'POST',
  accessTokens: ['plugin_with_user_key'],
  schema: {
    path: z.object({
      project_key: z.string().describe('Project/space key'),
      work_item_type_key: z.string().describe('Work item type key'),
      work_item_id: z.number().describe('Work item ID'),
    }),
    data: z.object({
      relation_type: z.string().describe('Relation type identifier').optional(),
    }).optional(),
  },
};

export const spaceRelationBind: McpTool = {
  project: 'space',
  name: 'meegle.space.relation.bind',
  description: 'Batch bind relations between work items.',
  path: '/open_api/:project_key/relation/:work_item_type_key/:work_item_id/batch_bind',
  httpMethod: 'POST',
  accessTokens: ['plugin_with_user_key'],
  schema: {
    path: z.object({
      project_key: z.string().describe('Project/space key'),
      work_item_type_key: z.string().describe('Work item type key'),
      work_item_id: z.number().describe('Work item ID'),
    }),
    data: z.object({
      relation_items: z.array(z.object({
        project_key: z.string(),
        work_item_type_key: z.string(),
        work_item_id: z.number(),
        relation_type: z.string(),
      })).describe('List of items to bind'),
    }),
  },
};

export const spaceRelationUnbind: McpTool = {
  project: 'space',
  name: 'meegle.space.relation.unbind',
  description: 'Unbind a relation between work items.',
  path: '/open_api/:project_key/relation/:work_item_type_key/:work_item_id',
  httpMethod: 'DELETE',
  accessTokens: ['plugin_with_user_key'],
  schema: {
    path: z.object({
      project_key: z.string().describe('Project/space key'),
      work_item_type_key: z.string().describe('Work item type key'),
      work_item_id: z.number().describe('Work item ID'),
    }),
    data: z.object({
      target_project_key: z.string(),
      target_work_item_type_key: z.string(),
      target_work_item_id: z.number(),
      relation_type: z.string(),
    }),
  },
};

export const spaceTools: McpTool[] = [
  spaceList,
  spaceDetail,
  spaceTypes,
  spaceTeamMembers,
  spaceBusinessLines,
  spaceRelationListRules,
  spaceRelationListItems,
  spaceRelationBind,
  spaceRelationUnbind,
];
