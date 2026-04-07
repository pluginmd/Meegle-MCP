import { z } from 'zod';
import { McpTool } from '../types';

export type ConfigToolName =
  | 'meegle.config.workitemType.get'
  | 'meegle.config.workitemType.update'
  | 'meegle.config.field.list'
  | 'meegle.config.field.create'
  | 'meegle.config.field.update'
  | 'meegle.config.flowRole.list'
  | 'meegle.config.flowRole.create'
  | 'meegle.config.flowRole.update'
  | 'meegle.config.flowRole.delete'
  | 'meegle.config.template.list'
  | 'meegle.config.template.detail'
  | 'meegle.config.template.create'
  | 'meegle.config.template.update'
  | 'meegle.config.template.delete'
  | 'meegle.config.relation.list'
  | 'meegle.config.relation.create'
  | 'meegle.config.relation.update'
  | 'meegle.config.relation.delete'
  | 'meegle.config.resource.query'
  | 'meegle.config.resource.createWorkitem'
  | 'meegle.config.resource.update'
  | 'meegle.config.resource.search'
  | 'meegle.config.resource.createInstance';

export const configWorkitemTypeGet: McpTool = {
  project: 'config',
  name: 'meegle.config.workitemType.get',
  description: 'Get work item type configuration details.',
  path: '/open_api/:project_key/work_item/type/:work_item_type_key',
  httpMethod: 'GET',
  accessTokens: ['plugin_with_user_key'],
  schema: {
    path: z.object({
      project_key: z.string().describe('Project/space key'),
      work_item_type_key: z.string().describe('Work item type key'),
    }),
  },
};

export const configWorkitemTypeUpdate: McpTool = {
  project: 'config',
  name: 'meegle.config.workitemType.update',
  description: 'Update work item type configuration.',
  path: '/open_api/:project_key/work_item/type/:work_item_type_key',
  httpMethod: 'PUT',
  accessTokens: ['plugin_with_user_key'],
  schema: {
    path: z.object({
      project_key: z.string().describe('Project/space key'),
      work_item_type_key: z.string().describe('Work item type key'),
    }),
    data: z.any().describe('Type configuration update payload'),
  },
};

export const configFieldList: McpTool = {
  project: 'config',
  name: 'meegle.config.field.list',
  description: 'List all fields configured for a project space.',
  path: '/open_api/:project_key/field/all',
  httpMethod: 'POST',
  accessTokens: ['plugin_with_user_key'],
  schema: {
    path: z.object({
      project_key: z.string().describe('Project/space key'),
    }),
    data: z.object({
      work_item_type_key: z.string().optional().describe('Filter by type key'),
    }).optional(),
  },
};

export const configFieldCreate: McpTool = {
  project: 'config',
  name: 'meegle.config.field.create',
  description: 'Create a custom field for a work item type.',
  path: '/open_api/:project_key/field/:work_item_type_key/create',
  httpMethod: 'POST',
  accessTokens: ['plugin_with_user_key'],
  schema: {
    path: z.object({
      project_key: z.string().describe('Project/space key'),
      work_item_type_key: z.string().describe('Work item type key'),
    }),
    data: z.object({
      field_name: z.string().describe('Field display name'),
      field_type: z.string().describe('Field type (text, number, select, etc.)'),
      options: z.any().optional().describe('Field options for select/multi-select types'),
    }),
  },
};

export const configFieldUpdate: McpTool = {
  project: 'config',
  name: 'meegle.config.field.update',
  description: 'Update a custom field configuration.',
  path: '/open_api/:project_key/field/:work_item_type_key',
  httpMethod: 'PUT',
  accessTokens: ['plugin_with_user_key'],
  schema: {
    path: z.object({
      project_key: z.string().describe('Project/space key'),
      work_item_type_key: z.string().describe('Work item type key'),
    }),
    data: z.object({
      field_key: z.string().describe('Field key to update'),
      field_name: z.string().optional().describe('Updated field name'),
      options: z.any().optional().describe('Updated field options'),
    }),
  },
};

export const configFlowRoleList: McpTool = {
  project: 'config',
  name: 'meegle.config.flowRole.list',
  description: 'List flow roles configured for a work item type.',
  path: '/open_api/:project_key/flow_roles/:work_item_type_key',
  httpMethod: 'GET',
  accessTokens: ['plugin_with_user_key'],
  schema: {
    path: z.object({
      project_key: z.string().describe('Project/space key'),
      work_item_type_key: z.string().describe('Work item type key'),
    }),
  },
};

export const configFlowRoleCreate: McpTool = {
  project: 'config',
  name: 'meegle.config.flowRole.create',
  description: 'Create a flow role for a work item type.',
  path: '/open_api/:project_key/flow_roles/:work_item_type_key/create_role',
  httpMethod: 'POST',
  accessTokens: ['plugin_with_user_key'],
  schema: {
    path: z.object({
      project_key: z.string().describe('Project/space key'),
      work_item_type_key: z.string().describe('Work item type key'),
    }),
    data: z.object({
      role_name: z.string().describe('Role display name'),
    }),
  },
};

export const configFlowRoleUpdate: McpTool = {
  project: 'config',
  name: 'meegle.config.flowRole.update',
  description: 'Update a flow role.',
  path: '/open_api/:project_key/flow_roles/:work_item_type_key/update_role',
  httpMethod: 'POST',
  accessTokens: ['plugin_with_user_key'],
  schema: {
    path: z.object({
      project_key: z.string().describe('Project/space key'),
      work_item_type_key: z.string().describe('Work item type key'),
    }),
    data: z.object({
      role_id: z.string().describe('Role ID'),
      role_name: z.string().describe('Updated role name'),
    }),
  },
};

export const configFlowRoleDelete: McpTool = {
  project: 'config',
  name: 'meegle.config.flowRole.delete',
  description: 'Delete a flow role.',
  path: '/open_api/:project_key/flow_roles/:work_item_type_key/delete_role',
  httpMethod: 'POST',
  accessTokens: ['plugin_with_user_key'],
  schema: {
    path: z.object({
      project_key: z.string().describe('Project/space key'),
      work_item_type_key: z.string().describe('Work item type key'),
    }),
    data: z.object({
      role_id: z.string().describe('Role ID to delete'),
    }),
  },
};

export const configTemplateList: McpTool = {
  project: 'config',
  name: 'meegle.config.template.list',
  description: 'List templates for a work item type.',
  path: '/open_api/:project_key/template_list/:work_item_type_key',
  httpMethod: 'GET',
  accessTokens: ['plugin_with_user_key'],
  schema: {
    path: z.object({
      project_key: z.string().describe('Project/space key'),
      work_item_type_key: z.string().describe('Work item type key'),
    }),
  },
};

export const configTemplateDetail: McpTool = {
  project: 'config',
  name: 'meegle.config.template.detail',
  description: 'Get detailed template configuration.',
  path: '/open_api/:project_key/template_detail/:template_id',
  httpMethod: 'GET',
  accessTokens: ['plugin_with_user_key'],
  schema: {
    path: z.object({
      project_key: z.string().describe('Project/space key'),
      template_id: z.string().describe('Template ID'),
    }),
  },
};

export const configTemplateCreate: McpTool = {
  project: 'config',
  name: 'meegle.config.template.create',
  description: 'Create a new work item template.',
  path: '/open_api/template/v2/create_template',
  httpMethod: 'POST',
  accessTokens: ['plugin_with_user_key'],
  schema: {
    data: z.object({
      project_key: z.string().describe('Project/space key'),
      work_item_type_key: z.string().describe('Work item type key'),
      template_name: z.string().describe('Template name'),
      template_config: z.any().optional().describe('Template configuration'),
    }),
  },
};

export const configTemplateUpdate: McpTool = {
  project: 'config',
  name: 'meegle.config.template.update',
  description: 'Update an existing template.',
  path: '/open_api/template/v2/update_template',
  httpMethod: 'PUT',
  accessTokens: ['plugin_with_user_key'],
  schema: {
    data: z.object({
      project_key: z.string().describe('Project/space key'),
      template_id: z.string().describe('Template ID'),
      template_name: z.string().optional().describe('Updated template name'),
      template_config: z.any().optional().describe('Updated template config'),
    }),
  },
};

export const configTemplateDelete: McpTool = {
  project: 'config',
  name: 'meegle.config.template.delete',
  description: 'Delete a template.',
  path: '/open_api/template/v2/delete_template/:project_key/:template_id',
  httpMethod: 'DELETE',
  accessTokens: ['plugin_with_user_key'],
  schema: {
    path: z.object({
      project_key: z.string().describe('Project/space key'),
      template_id: z.string().describe('Template ID'),
    }),
  },
};

export const configRelationList: McpTool = {
  project: 'config',
  name: 'meegle.config.relation.list',
  description: 'List work item relation type definitions.',
  path: '/open_api/:project_key/work_item/relation',
  httpMethod: 'GET',
  accessTokens: ['plugin_with_user_key'],
  schema: {
    path: z.object({
      project_key: z.string().describe('Project/space key'),
    }),
  },
};

export const configRelationCreate: McpTool = {
  project: 'config',
  name: 'meegle.config.relation.create',
  description: 'Create a work item relation type definition.',
  path: '/open_api/work_item/relation/create',
  httpMethod: 'POST',
  accessTokens: ['plugin_with_user_key'],
  schema: {
    data: z.object({
      project_key: z.string().describe('Project/space key'),
      relation_name: z.string().describe('Relation type name'),
      relation_config: z.any().optional().describe('Relation configuration'),
    }),
  },
};

export const configRelationUpdate: McpTool = {
  project: 'config',
  name: 'meegle.config.relation.update',
  description: 'Update a work item relation type definition.',
  path: '/open_api/work_item/relation/update',
  httpMethod: 'POST',
  accessTokens: ['plugin_with_user_key'],
  schema: {
    data: z.object({
      project_key: z.string().describe('Project/space key'),
      relation_id: z.string().describe('Relation ID'),
      relation_name: z.string().optional().describe('Updated name'),
      relation_config: z.any().optional().describe('Updated config'),
    }),
  },
};

export const configRelationDelete: McpTool = {
  project: 'config',
  name: 'meegle.config.relation.delete',
  description: 'Delete a work item relation type definition.',
  path: '/open_api/work_item/relation/delete',
  httpMethod: 'DELETE',
  accessTokens: ['plugin_with_user_key'],
  schema: {
    data: z.object({
      project_key: z.string().describe('Project/space key'),
      relation_id: z.string().describe('Relation ID to delete'),
    }),
  },
};

export const configResourceQuery: McpTool = {
  project: 'config',
  name: 'meegle.config.resource.query',
  description: 'Query resource configurations.',
  path: '/open_api/work_item/resource/query',
  httpMethod: 'POST',
  accessTokens: ['plugin_with_user_key'],
  schema: {
    data: z.object({
      project_key: z.string().describe('Project/space key'),
      work_item_type_key: z.string().optional().describe('Work item type key'),
    }),
  },
};

export const configResourceCreateWorkitem: McpTool = {
  project: 'config',
  name: 'meegle.config.resource.createWorkitem',
  description: 'Create a work item from a resource definition.',
  path: '/open_api/work_item/resource/create_work_item',
  httpMethod: 'POST',
  accessTokens: ['plugin_with_user_key'],
  schema: {
    data: z.object({
      project_key: z.string().describe('Project/space key'),
      resource_type: z.string().describe('Resource type'),
      resource_data: z.any().describe('Resource data'),
    }),
  },
};

export const configResourceUpdate: McpTool = {
  project: 'config',
  name: 'meegle.config.resource.update',
  description: 'Update a resource.',
  path: '/open_api/work_item/resource/update',
  httpMethod: 'POST',
  accessTokens: ['plugin_with_user_key'],
  schema: {
    data: z.object({
      project_key: z.string().describe('Project/space key'),
      resource_id: z.string().describe('Resource ID'),
      resource_data: z.any().describe('Updated resource data'),
    }),
  },
};

export const configResourceSearch: McpTool = {
  project: 'config',
  name: 'meegle.config.resource.search',
  description: 'Search resources with parameters.',
  path: '/open_api/work_item/resource/search/params',
  httpMethod: 'POST',
  accessTokens: ['plugin_with_user_key'],
  schema: {
    data: z.object({
      project_key: z.string().describe('Project/space key'),
      search_params: z.any().optional().describe('Search parameters'),
      page_num: z.number().optional(),
      page_size: z.number().optional(),
    }),
  },
};

export const configResourceCreateInstance: McpTool = {
  project: 'config',
  name: 'meegle.config.resource.createInstance',
  description: 'Create an instance from a resource.',
  path: '/open_api/work_item/resource/:project_key/:work_item_id/create_instance',
  httpMethod: 'POST',
  accessTokens: ['plugin_with_user_key'],
  schema: {
    path: z.object({
      project_key: z.string().describe('Project/space key'),
      work_item_id: z.number().describe('Work item ID'),
    }),
    data: z.any().describe('Instance creation data'),
  },
};

export const configTools: McpTool[] = [
  configWorkitemTypeGet,
  configWorkitemTypeUpdate,
  configFieldList,
  configFieldCreate,
  configFieldUpdate,
  configFlowRoleList,
  configFlowRoleCreate,
  configFlowRoleUpdate,
  configFlowRoleDelete,
  configTemplateList,
  configTemplateDetail,
  configTemplateCreate,
  configTemplateUpdate,
  configTemplateDelete,
  configRelationList,
  configRelationCreate,
  configRelationUpdate,
  configRelationDelete,
  configResourceQuery,
  configResourceCreateWorkitem,
  configResourceUpdate,
  configResourceSearch,
  configResourceCreateInstance,
];
