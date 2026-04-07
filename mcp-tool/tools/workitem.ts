import { z } from 'zod';
import { McpTool } from '../types';

export type WorkItemToolName =
  | 'meegle.workitem.get'
  | 'meegle.workitem.meta'
  | 'meegle.workitem.create'
  | 'meegle.workitem.update'
  | 'meegle.workitem.remove'
  | 'meegle.workitem.abort'
  | 'meegle.workitem.restore'
  | 'meegle.workitem.freeze'
  | 'meegle.workitem.unfreeze'
  | 'meegle.workitem.opRecords'
  | 'meegle.workitem.updateCompound'
  | 'meegle.workitem.search.filter'
  | 'meegle.workitem.search.filterAcross'
  | 'meegle.workitem.search.byParams'
  | 'meegle.workitem.search.byRelation'
  | 'meegle.workitem.search.compositive'
  | 'meegle.workitem.search.universal'
  | 'meegle.workitem.batch.update'
  | 'meegle.workitem.batch.taskResult'
  | 'meegle.workitem.batch.deliverables'
  | 'meegle.workitem.review.update'
  | 'meegle.workitem.review.batchQuery'
  | 'meegle.workitem.review.conclusionOptions'
  | 'meegle.workitem.search.smart'
  | 'meegle.workitem.chat.botJoin';

const fieldValuePairSchema = z.object({
  field_key: z.string().describe('Field key'),
  field_value: z.any().describe('Field value'),
});

export const workitemGet: McpTool = {
  project: 'workitem',
  name: 'meegle.workitem.get',
  description: 'Query work items by IDs. Returns full details including fields, workflow state, and metadata.',
  path: '/open_api/:project_key/work_item/:work_item_type_key/query',
  httpMethod: 'POST',
  accessTokens: ['plugin_with_user_key'],
  schema: {
    path: z.object({
      project_key: z.string().describe('Project/space key'),
      work_item_type_key: z.string().describe('Work item type key (e.g. story, issue)'),
    }),
    data: z.object({
      work_item_ids: z.array(z.number()).describe('List of work item IDs to query'),
      fields: z.array(z.string()).optional().describe('Specific field keys to return'),
      expand: z.object({
        need_workflow: z.boolean().optional().describe('Include workflow info'),
        need_multi_text: z.boolean().optional().describe('Include rich text fields'),
        relationship_work_item: z.object({
          need_work_item: z.boolean().optional(),
        }).optional(),
      }).optional(),
    }),
  },
};

export const workitemMeta: McpTool = {
  project: 'workitem',
  name: 'meegle.workitem.meta',
  description: 'Get field metadata for a work item type. Returns all field definitions including options, types, and constraints.',
  path: '/open_api/:project_key/work_item/:work_item_type_key/meta',
  httpMethod: 'GET',
  accessTokens: ['plugin_with_user_key'],
  schema: {
    path: z.object({
      project_key: z.string().describe('Project/space key'),
      work_item_type_key: z.string().describe('Work item type key'),
    }),
  },
};

export const workitemCreate: McpTool = {
  project: 'workitem',
  name: 'meegle.workitem.create',
  description: 'Create a new work item in a Meegle project space.',
  path: '/open_api/:project_key/work_item/create',
  httpMethod: 'POST',
  accessTokens: ['plugin_with_user_key'],
  schema: {
    path: z.object({
      project_key: z.string().describe('Project/space key'),
    }),
    data: z.object({
      work_item_type_key: z.string().describe('Work item type key'),
      name: z.string().describe('Work item name/title'),
      template_id: z.string().optional().describe('Template ID to use'),
      field_value_pairs: z.array(fieldValuePairSchema).optional().describe('Field values to set'),
    }),
  },
};

export const workitemUpdate: McpTool = {
  project: 'workitem',
  name: 'meegle.workitem.update',
  description: 'Update fields on an existing work item.',
  path: '/open_api/:project_key/work_item/:work_item_type_key/:work_item_id',
  httpMethod: 'PUT',
  accessTokens: ['plugin_with_user_key'],
  schema: {
    path: z.object({
      project_key: z.string().describe('Project/space key'),
      work_item_type_key: z.string().describe('Work item type key'),
      work_item_id: z.number().describe('Work item ID'),
    }),
    data: z.object({
      update_fields: z.array(fieldValuePairSchema).describe('Fields to update'),
    }),
  },
};

export const workitemRemove: McpTool = {
  project: 'workitem',
  name: 'meegle.workitem.remove',
  description: 'Delete a work item permanently. This action cannot be undone.',
  path: '/open_api/:project_key/work_item/:work_item_type_key/:work_item_id',
  httpMethod: 'DELETE',
  accessTokens: ['plugin_with_user_key'],
  schema: {
    path: z.object({
      project_key: z.string().describe('Project/space key'),
      work_item_type_key: z.string().describe('Work item type key'),
      work_item_id: z.number().describe('Work item ID'),
    }),
  },
};

export const workitemAbort: McpTool = {
  project: 'workitem',
  name: 'meegle.workitem.abort',
  description: 'Abort/terminate a work item with a reason option.',
  path: '/open_api/:project_key/work_item/:work_item_type_key/:work_item_id/abort',
  httpMethod: 'PUT',
  accessTokens: ['plugin_with_user_key'],
  schema: {
    path: z.object({
      project_key: z.string().describe('Project/space key'),
      work_item_type_key: z.string().describe('Work item type key'),
      work_item_id: z.number().describe('Work item ID'),
    }),
    data: z.object({
      is_aborted: z.literal(true).describe('Must be true to abort'),
      reason_option: z.enum(['cancel', 'repeat', 'test', 'other']).describe('Abort reason option'),
      reason: z.string().optional().describe('Abort reason text (required when reason_option=other)'),
    }),
  },
};

export const workitemRestore: McpTool = {
  project: 'workitem',
  name: 'meegle.workitem.restore',
  description: 'Restore a previously aborted/terminated work item.',
  path: '/open_api/:project_key/work_item/:work_item_type_key/:work_item_id/abort',
  httpMethod: 'PUT',
  accessTokens: ['plugin_with_user_key'],
  schema: {
    path: z.object({
      project_key: z.string().describe('Project/space key'),
      work_item_type_key: z.string().describe('Work item type key'),
      work_item_id: z.number().describe('Work item ID'),
    }),
    data: z.object({
      is_aborted: z.literal(false).describe('Must be false to restore'),
      reason_option: z.enum(['restart', 'rollback', 'test', 'other']).describe('Restore reason option'),
      reason: z.string().optional().describe('Restore reason text (required when reason_option=other)'),
    }),
  },
};

export const workitemFreeze: McpTool = {
  project: 'workitem',
  name: 'meegle.workitem.freeze',
  description: 'Freeze work items to prevent modifications.',
  path: '/open_api/work_item/freeze',
  httpMethod: 'PUT',
  accessTokens: ['plugin_with_user_key'],
  schema: {
    data: z.object({
      project_key: z.string().describe('Project/space key'),
      work_item_type_key: z.string().describe('Work item type key'),
      work_item_ids: z.array(z.number()).describe('Work item IDs to freeze'),
      is_frozen: z.literal(true).describe('Must be true to freeze'),
    }),
  },
};

export const workitemUnfreeze: McpTool = {
  project: 'workitem',
  name: 'meegle.workitem.unfreeze',
  description: 'Unfreeze previously frozen work items.',
  path: '/open_api/work_item/freeze',
  httpMethod: 'PUT',
  accessTokens: ['plugin_with_user_key'],
  schema: {
    data: z.object({
      project_key: z.string().describe('Project/space key'),
      work_item_type_key: z.string().describe('Work item type key'),
      work_item_ids: z.array(z.number()).describe('Work item IDs to unfreeze'),
      is_frozen: z.literal(false).describe('Must be false to unfreeze'),
    }),
  },
};

export const workitemOpRecords: McpTool = {
  project: 'workitem',
  name: 'meegle.workitem.opRecords',
  description: 'Get operation history/audit log for work items.',
  path: '/open_api/op_record/work_item/list',
  httpMethod: 'POST',
  accessTokens: ['plugin_with_user_key'],
  schema: {
    data: z.object({
      project_key: z.string().describe('Project/space key'),
      work_item_type_key: z.string().optional().describe('Work item type key'),
      work_item_ids: z.array(z.number()).describe('Work item IDs (max 50)'),
      operation_type: z.array(z.string()).optional().describe('Operation types filter (modify,create,delete,terminate,restore,complete,rollback,add,remove)'),
      op_record_module: z.array(z.string()).optional().describe('Operation modules filter (work_item_mod,node_mod,sub_task_mod,field_mod,role_and_user_mod,baseline_mod)'),
      page_size: z.number().optional().describe('Page size (max 200)'),
    }),
  },
};

export const workitemUpdateCompound: McpTool = {
  project: 'workitem',
  name: 'meegle.workitem.updateCompound',
  description: 'Update compound/composite field values on a work item (add, update, or delete rows).',
  path: '/open_api/work_item/field_value/update_compound_field',
  httpMethod: 'POST',
  accessTokens: ['plugin_with_user_key'],
  schema: {
    data: z.object({
      project_key: z.string().describe('Project/space key'),
      work_item_type_key: z.string().describe('Work item type key'),
      work_item_id: z.number().describe('Work item ID'),
      field_key: z.string().describe('Compound field key'),
      field_value: z.any().describe('Field value payload'),
    }),
  },
};

export const workitemSearchFilter: McpTool = {
  project: 'workitem',
  name: 'meegle.workitem.search.filter',
  description: 'Search work items by name/title filter within a project space.',
  path: '/open_api/:project_key/work_item/filter',
  httpMethod: 'POST',
  accessTokens: ['plugin_with_user_key'],
  schema: {
    path: z.object({
      project_key: z.string().describe('Project/space key'),
    }),
    data: z.object({
      work_item_type_keys: z.array(z.string()).optional().describe('Filter by type keys'),
      work_item_name: z.string().optional().describe('Search by work item name'),
      user_keys: z.array(z.string()).optional().describe('Filter by user keys'),
      page_num: z.number().optional().describe('Page number'),
      page_size: z.number().optional().describe('Page size'),
    }),
  },
};

export const workitemSearchFilterAcross: McpTool = {
  project: 'workitem',
  name: 'meegle.workitem.search.filterAcross',
  description: 'Search work items by name filter across multiple project spaces.',
  path: '/open_api/work_items/filter_across_project',
  httpMethod: 'POST',
  accessTokens: ['plugin_with_user_key'],
  schema: {
    data: z.object({
      project_keys: z.array(z.string()).optional().describe('Project keys to search across'),
      work_item_type_key: z.string().optional().describe('Filter by type key'),
      work_item_name: z.string().optional().describe('Search by work item name'),
      page_num: z.number().optional().describe('Page number'),
      page_size: z.number().optional().describe('Page size'),
    }),
  },
};

export const workitemSearchByParams: McpTool = {
  project: 'workitem',
  name: 'meegle.workitem.search.byParams',
  description: 'Advanced search for work items using field-level filters and conditions within a project space.',
  path: '/open_api/:project_key/work_item/:work_item_type_key/search/params',
  httpMethod: 'POST',
  accessTokens: ['plugin_with_user_key'],
  schema: {
    path: z.object({
      project_key: z.string().describe('Project/space key'),
      work_item_type_key: z.string().describe('Work item type key'),
    }),
    data: z.object({
      search_params: z.any().optional().describe('Search parameters with field conditions'),
      fields: z.array(z.string()).optional().describe('Fields to return'),
      page_num: z.number().optional().describe('Page number'),
      page_size: z.number().optional().describe('Page size'),
    }),
  },
};

export const workitemSearchByRelation: McpTool = {
  project: 'workitem',
  name: 'meegle.workitem.search.byRelation',
  description: 'Search work items that are related to a specific work item.',
  path: '/open_api/:project_key/work_item/:work_item_type_key/:work_item_id/search_by_relation',
  httpMethod: 'POST',
  accessTokens: ['plugin_with_user_key'],
  schema: {
    path: z.object({
      project_key: z.string().describe('Project/space key'),
      work_item_type_key: z.string().describe('Work item type key'),
      work_item_id: z.number().describe('Work item ID'),
    }),
    data: z.object({
      relation_type: z.string().optional().describe('Filter by relation type'),
    }).optional(),
  },
};

export const workitemSearchCompositive: McpTool = {
  project: 'workitem',
  name: 'meegle.workitem.search.compositive',
  description: 'Composite search across work items with complex query conditions.',
  path: '/open_api/compositive_search',
  httpMethod: 'POST',
  accessTokens: ['plugin_with_user_key'],
  schema: {
    data: z.object({
      project_key: z.string().describe('Project/space key'),
      work_item_type_key: z.string().describe('Work item type key'),
      query_type: z.string().optional().describe('Query type (e.g. "workitem")'),
      query_sub_type: z.string().optional().describe('Query sub type'),
      search_params: z.any().optional().describe('Search parameters'),
      page_num: z.number().optional(),
      page_size: z.number().optional(),
    }),
  },
};

export const workitemSearchUniversal: McpTool = {
  project: 'workitem',
  name: 'meegle.workitem.search.universal',
  description: 'Universal view-based search for work items.',
  path: '/open_api/view_search/universal_search',
  httpMethod: 'POST',
  accessTokens: ['plugin_with_user_key'],
  schema: {
    data: z.object({
      project_key: z.string().describe('Project/space key'),
      work_item_type_key: z.string().describe('Work item type key'),
      search_params: z.any().optional().describe('Search parameters'),
      page_num: z.number().optional(),
      page_size: z.number().optional(),
    }),
  },
};

export const workitemBatchUpdate: McpTool = {
  project: 'workitem',
  name: 'meegle.workitem.batch.update',
  description: 'Batch update multiple work items at once.',
  path: '/open_api/work_item/v2/batch/update',
  httpMethod: 'POST',
  accessTokens: ['plugin_with_user_key'],
  schema: {
    data: z.object({
      project_key: z.string().describe('Project/space key'),
      work_item_type_key: z.string().describe('Work item type key'),
      work_items: z.array(z.object({
        work_item_id: z.number(),
        update_fields: z.array(fieldValuePairSchema),
      })).describe('Work items to update'),
    }),
  },
};

export const workitemBatchTaskResult: McpTool = {
  project: 'workitem',
  name: 'meegle.workitem.batch.taskResult',
  description: 'Get the result of a batch update task.',
  path: '/open_api/work_item/batch/task_result',
  httpMethod: 'GET',
  accessTokens: ['plugin_with_user_key'],
  schema: {
    params: z.object({
      task_id: z.string().describe('Batch task ID'),
    }),
  },
};

export const workitemBatchDeliverables: McpTool = {
  project: 'workitem',
  name: 'meegle.workitem.batch.deliverables',
  description: 'Query deliverables across multiple work items.',
  path: '/open_api/work_item/deliverables/query',
  httpMethod: 'POST',
  accessTokens: ['plugin_with_user_key'],
  schema: {
    data: z.object({
      project_key: z.string().describe('Project/space key'),
      work_item_type_key: z.string().describe('Work item type key'),
      work_item_ids: z.array(z.number()).describe('Work item IDs'),
    }),
  },
};

export const workitemReviewUpdate: McpTool = {
  project: 'workitem',
  name: 'meegle.workitem.review.update',
  description: 'Update review conclusion on a work item node.',
  path: '/open_api/work_item/review/update',
  httpMethod: 'POST',
  accessTokens: ['plugin_with_user_key'],
  schema: {
    data: z.object({
      project_key: z.string().describe('Project/space key'),
      work_item_type_key: z.string().describe('Work item type key'),
      work_item_id: z.number().describe('Work item ID'),
      node_id: z.string().describe('Node ID'),
      review_result: z.any().describe('Review result data'),
    }),
  },
};

export const workitemReviewBatchQuery: McpTool = {
  project: 'workitem',
  name: 'meegle.workitem.review.batchQuery',
  description: 'Batch query review statuses for work items.',
  path: '/open_api/work_item/review/batch_query',
  httpMethod: 'POST',
  accessTokens: ['plugin_with_user_key'],
  schema: {
    data: z.object({
      project_key: z.string().describe('Project/space key'),
      work_item_type_key: z.string().describe('Work item type key'),
      work_item_ids: z.array(z.number()).describe('Work item IDs'),
    }),
  },
};

export const workitemReviewConclusionOptions: McpTool = {
  project: 'workitem',
  name: 'meegle.workitem.review.conclusionOptions',
  description: 'Get available review conclusion options for a work item type.',
  path: '/open_api/work_item/review/conclusion_options',
  httpMethod: 'POST',
  accessTokens: ['plugin_with_user_key'],
  schema: {
    data: z.object({
      project_key: z.string().describe('Project/space key'),
      work_item_type_key: z.string().describe('Work item type key'),
    }),
  },
};

export const workitemSearchSmart: McpTool = {
  project: 'workitem',
  name: 'meegle.workitem.search.smart',
  description: 'Smart search for work items by natural language query. Uses compositive search with query_type=workitem.',
  path: '/open_api/compositive_search',
  httpMethod: 'POST',
  accessTokens: ['plugin_with_user_key'],
  schema: {
    data: z.object({
      query_type: z.literal('workitem').describe('Must be "workitem"'),
      query: z.string().describe('Natural language search query'),
      project_keys: z.array(z.string()).optional().describe('Project keys to search within'),
      query_sub_type: z.array(z.string()).optional().describe('Work item type keys to filter'),
      page_num: z.number().optional(),
      page_size: z.number().optional(),
    }),
  },
};

export const workitemChatBotJoin: McpTool = {
  project: 'workitem',
  name: 'meegle.workitem.chat.botJoin',
  description: 'Join a bot to the work item chat group.',
  path: '/open_api/:project_key/work_item/:work_item_id/chat/bot_join',
  httpMethod: 'POST',
  accessTokens: ['plugin_with_user_key'],
  schema: {
    path: z.object({
      project_key: z.string().describe('Project/space key'),
      work_item_id: z.number().describe('Work item ID'),
    }),
    data: z.any().optional().describe('Bot join request body'),
  },
};

export const workitemTools: McpTool[] = [
  workitemGet,
  workitemMeta,
  workitemCreate,
  workitemUpdate,
  workitemRemove,
  workitemAbort,
  workitemRestore,
  workitemFreeze,
  workitemUnfreeze,
  workitemOpRecords,
  workitemUpdateCompound,
  workitemSearchFilter,
  workitemSearchFilterAcross,
  workitemSearchByParams,
  workitemSearchByRelation,
  workitemSearchCompositive,
  workitemSearchSmart,
  workitemSearchUniversal,
  workitemBatchUpdate,
  workitemBatchTaskResult,
  workitemBatchDeliverables,
  workitemReviewUpdate,
  workitemReviewBatchQuery,
  workitemReviewConclusionOptions,
  workitemChatBotJoin,
];
