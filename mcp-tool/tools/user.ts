import { z } from 'zod';
import { McpTool } from '../types';

export type UserToolName =
  | 'meegle.user.query'
  | 'meegle.user.resolve'
  | 'meegle.user.enrich'
  | 'meegle.user.search'
  | 'meegle.user.group.create'
  | 'meegle.user.group.updateMembers'
  | 'meegle.user.group.queryMembers';

export const userQuery: McpTool = {
  project: 'user',
  name: 'meegle.user.query',
  description: 'Query user details by user_key, out_id, or email. Returns full user profile information.',
  path: '/open_api/user/query',
  httpMethod: 'POST',
  accessTokens: ['plugin'],
  schema: {
    data: z.object({
      user_keys: z.array(z.string()).optional().describe('User keys to query'),
      out_ids: z.array(z.string()).optional().describe('External IDs to query'),
      emails: z.array(z.string()).optional().describe('Emails to query'),
      tenant_key: z.string().optional().describe('Tenant key for cross-tenant email lookup'),
    }),
  },
};

export const userResolve: McpTool = {
  project: 'user',
  name: 'meegle.user.resolve',
  description: 'Resolve user identifiers (user_key/out_id/email) to display names. Returns structured resolved user info with display_name.',
  path: '/open_api/user/query',
  httpMethod: 'POST',
  accessTokens: ['plugin'],
  schema: {
    data: z.object({
      user_keys: z.array(z.string()).optional().describe('User keys to resolve'),
      out_ids: z.array(z.string()).optional().describe('External IDs to resolve'),
      emails: z.array(z.string()).optional().describe('Emails to resolve'),
      tenant_key: z.string().optional().describe('Tenant key for cross-tenant email lookup'),
    }),
  },
};

export const userEnrich: McpTool = {
  project: 'user',
  name: 'meegle.user.enrich',
  description: 'Batch enrich user display names in a nested JSON structure. Scans specified fields for user identifiers and replaces/augments with display names.',
  path: '/open_api/user/query',
  httpMethod: 'POST',
  accessTokens: ['plugin'],
  schema: {
    data: z.object({
      body: z.any().describe('The JSON object to enrich with user display names'),
      fields: z.array(z.string()).describe('Field names to scan for user identifiers'),
      id_type: z.enum(['user_key', 'out_id', 'email']).optional().describe('Type of identifier in the fields (default: user_key)'),
      replace: z.boolean().optional().describe('If true, replace original values with display_name. If false, add _display_name suffix fields'),
      tenant_key: z.string().optional().describe('Tenant key for cross-tenant email lookup'),
    }),
  },
};

export const userSearch: McpTool = {
  project: 'user',
  name: 'meegle.user.search',
  description: 'Search users within a tenant by keyword. NOTE: Requires user_access_token, not supported in plugin-only mode.',
  path: '/open_api/user/search',
  httpMethod: 'POST',
  accessTokens: ['plugin_with_user_key'],
  schema: {
    data: z.object({
      query: z.string().describe('Search keyword'),
      project_key: z.string().optional().describe('Project/space key to scope search'),
    }),
  },
};

export const userGroupCreate: McpTool = {
  project: 'user',
  name: 'meegle.user.group.create',
  description: 'Create a user group in a project space. NOTE: Requires user_access_token, not supported in plugin-only mode.',
  path: '/open_api/:project_key/user_group',
  httpMethod: 'POST',
  accessTokens: ['plugin_with_user_key'],
  schema: {
    path: z.object({
      project_key: z.string().describe('Project/space key'),
    }),
    data: z.any().describe('CreateUserGroupRequest body'),
  },
};

export const userGroupUpdateMembers: McpTool = {
  project: 'user',
  name: 'meegle.user.group.updateMembers',
  description: 'Update members of a user group. NOTE: Requires user_access_token, not supported in plugin-only mode.',
  path: '/open_api/:project_key/user_group/members',
  httpMethod: 'PATCH',
  accessTokens: ['plugin_with_user_key'],
  schema: {
    path: z.object({
      project_key: z.string().describe('Project/space key'),
    }),
    data: z.any().describe('UpdateUserGroupMembersRequest body'),
  },
};

export const userGroupQueryMembers: McpTool = {
  project: 'user',
  name: 'meegle.user.group.queryMembers',
  description: 'Query members of user groups with pagination. NOTE: Requires user_access_token, not supported in plugin-only mode.',
  path: '/open_api/:project_key/user_groups/members/page',
  httpMethod: 'POST',
  accessTokens: ['plugin_with_user_key'],
  schema: {
    path: z.object({
      project_key: z.string().describe('Project/space key'),
    }),
    data: z.any().describe('QueryUserGroupMembersRequest body'),
  },
};

export const userTools: McpTool[] = [
  userQuery,
  userResolve,
  userEnrich,
  userSearch,
  userGroupCreate,
  userGroupUpdateMembers,
  userGroupQueryMembers,
];
