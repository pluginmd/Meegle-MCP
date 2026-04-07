import { McpTool } from '../types';
import { spaceTools, SpaceToolName } from './space';
import { workitemTools, WorkItemToolName } from './workitem';
import { workflowTools, WorkflowToolName } from './workflow';
import { subtaskTools, SubtaskToolName } from './subtask';
import { commentTools, CommentToolName } from './comment';
import { viewTools, ViewToolName } from './view';
import { attachmentTools, AttachmentToolName } from './attachment';
import { workhourTools, WorkHourToolName } from './workhour';
import { userTools, UserToolName } from './user';
import { tenantTools, TenantToolName } from './tenant';
import { measureTools, MeasureToolName } from './measure';
import { configTools, ConfigToolName } from './config';
import { agentTools, AgentToolName } from './agent';

export type ToolName =
  | SpaceToolName
  | WorkItemToolName
  | WorkflowToolName
  | SubtaskToolName
  | CommentToolName
  | ViewToolName
  | AttachmentToolName
  | WorkHourToolName
  | UserToolName
  | TenantToolName
  | MeasureToolName
  | ConfigToolName
  | AgentToolName;

export type ProjectName =
  | 'space'
  | 'workitem'
  | 'workflow'
  | 'subtask'
  | 'comment'
  | 'view'
  | 'attachment'
  | 'workhour'
  | 'user'
  | 'tenant'
  | 'measure'
  | 'config'
  | 'agent';

export const AllTools: McpTool[] = [
  ...spaceTools,
  ...workitemTools,
  ...workflowTools,
  ...subtaskTools,
  ...commentTools,
  ...viewTools,
  ...attachmentTools,
  ...workhourTools,
  ...userTools,
  ...tenantTools,
  ...measureTools,
  ...configTools,
  ...agentTools,
];

export {
  spaceTools,
  workitemTools,
  workflowTools,
  subtaskTools,
  commentTools,
  viewTools,
  attachmentTools,
  workhourTools,
  userTools,
  tenantTools,
  measureTools,
  configTools,
  agentTools,
};
