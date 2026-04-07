import { z } from 'zod';
import { McpTool } from '../types';

export type AttachmentToolName =
  | 'meegle.attachment.uploadFile'
  | 'meegle.attachment.upload'
  | 'meegle.attachment.download'
  | 'meegle.attachment.delete';

export const attachmentUploadFile: McpTool = {
  project: 'attachment',
  name: 'meegle.attachment.uploadFile',
  description: 'Upload a file to a project space (general file upload for rich text images, etc.).',
  path: '/open_api/:project_key/file/upload',
  httpMethod: 'POST',
  accessTokens: ['plugin_with_user_key'],
  schema: {
    path: z.object({
      project_key: z.string().describe('Project/space key'),
    }),
    data: z.object({
      file: z.any().describe('File binary data'),
      fileName: z.string().describe('Upload file name'),
    }),
  },
};

export const attachmentUpload: McpTool = {
  project: 'attachment',
  name: 'meegle.attachment.upload',
  description: 'Upload and attach a file to a work item field.',
  path: '/open_api/:project_key/work_item/:work_item_type_key/:work_item_id/file/upload',
  httpMethod: 'POST',
  accessTokens: ['plugin_with_user_key'],
  schema: {
    path: z.object({
      project_key: z.string().describe('Project/space key'),
      work_item_type_key: z.string().describe('Work item type key'),
      work_item_id: z.number().describe('Work item ID'),
    }),
    data: z.object({
      file: z.any().describe('File binary data'),
      fileName: z.string().describe('Upload file name'),
      field_key: z.string().optional().describe('Attachment field key'),
      field_alias: z.string().optional().describe('Attachment field alias'),
      index: z.string().optional().describe('Compound field index'),
    }),
  },
};

export const attachmentDownload: McpTool = {
  project: 'attachment',
  name: 'meegle.attachment.download',
  description: 'Download an attachment from a work item by UUID.',
  path: '/open_api/:project_key/work_item/:work_item_type_key/:work_item_id/file/download',
  httpMethod: 'POST',
  accessTokens: ['plugin_with_user_key'],
  schema: {
    path: z.object({
      project_key: z.string().describe('Project/space key'),
      work_item_type_key: z.string().describe('Work item type key'),
      work_item_id: z.number().describe('Work item ID'),
    }),
    data: z.object({
      uuid: z.string().describe('Attachment UUID'),
    }),
  },
};

export const attachmentDelete: McpTool = {
  project: 'attachment',
  name: 'meegle.attachment.delete',
  description: 'Delete attachments from a work item.',
  path: '/open_api/file/delete',
  httpMethod: 'POST',
  accessTokens: ['plugin_with_user_key'],
  schema: {
    data: z.object({
      project_key: z.string().describe('Project/space key'),
      work_item_id: z.number().describe('Work item ID'),
      field_key: z.string().optional().describe('Attachment field key (mutually exclusive with field_alias)'),
      field_alias: z.string().optional().describe('Attachment field alias (mutually exclusive with field_key)'),
      uuids: z.array(z.string()).describe('Attachment UUIDs to delete'),
    }),
  },
};

export const attachmentTools: McpTool[] = [
  attachmentUploadFile,
  attachmentUpload,
  attachmentDownload,
  attachmentDelete,
];
