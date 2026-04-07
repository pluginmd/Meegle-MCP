import { z } from 'zod';
import { McpTool } from '../types';

export type CommentToolName =
  | 'meegle.comment.list'
  | 'meegle.comment.add'
  | 'meegle.comment.update'
  | 'meegle.comment.remove';

export const commentList: McpTool = {
  project: 'comment',
  name: 'meegle.comment.list',
  description: 'List comments on a work item.',
  path: '/open_api/:project_key/work_item/:work_item_type_key/:work_item_id/comments',
  httpMethod: 'GET',
  accessTokens: ['plugin_with_user_key'],
  schema: {
    path: z.object({
      project_key: z.string().describe('Project/space key'),
      work_item_type_key: z.string().describe('Work item type key'),
      work_item_id: z.number().describe('Work item ID'),
    }),
    params: z.object({
      page_num: z.number().optional().describe('Page number'),
      page_size: z.number().optional().describe('Page size'),
    }).optional(),
  },
};

export const commentAdd: McpTool = {
  project: 'comment',
  name: 'meegle.comment.add',
  description: 'Add a comment to a work item. Supports plain text or rich text content.',
  path: '/open_api/:project_key/work_item/:work_item_type_key/:work_item_id/comment/create',
  httpMethod: 'POST',
  accessTokens: ['plugin_with_user_key'],
  schema: {
    path: z.object({
      project_key: z.string().describe('Project/space key'),
      work_item_type_key: z.string().describe('Work item type key'),
      work_item_id: z.number().describe('Work item ID'),
    }),
    data: z.object({
      content: z.string().describe('Comment content (plain text or rich text)'),
      rich_text: z.any().optional().describe('Rich text content structure'),
    }),
  },
};

export const commentUpdate: McpTool = {
  project: 'comment',
  name: 'meegle.comment.update',
  description: 'Update an existing comment on a work item.',
  path: '/open_api/:project_key/work_item/:work_item_type_key/:work_item_id/comment/:comment_id',
  httpMethod: 'PUT',
  accessTokens: ['plugin_with_user_key'],
  schema: {
    path: z.object({
      project_key: z.string().describe('Project/space key'),
      work_item_type_key: z.string().describe('Work item type key'),
      work_item_id: z.number().describe('Work item ID'),
      comment_id: z.string().describe('Comment ID'),
    }),
    data: z.object({
      content: z.string().describe('Updated comment content'),
      rich_text: z.any().optional().describe('Updated rich text content'),
    }),
  },
};

export const commentRemove: McpTool = {
  project: 'comment',
  name: 'meegle.comment.remove',
  description: 'Delete a comment from a work item.',
  path: '/open_api/:project_key/work_item/:work_item_type_key/:work_item_id/comment/:comment_id',
  httpMethod: 'DELETE',
  accessTokens: ['plugin_with_user_key'],
  schema: {
    path: z.object({
      project_key: z.string().describe('Project/space key'),
      work_item_type_key: z.string().describe('Work item type key'),
      work_item_id: z.number().describe('Work item ID'),
      comment_id: z.string().describe('Comment ID'),
    }),
  },
};

export const commentTools: McpTool[] = [
  commentList,
  commentAdd,
  commentUpdate,
  commentRemove,
];
