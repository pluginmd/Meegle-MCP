/**
 * Preset tool collections for Meegle MCP - mirrors Lark MCP preset pattern
 */

import { ToolName, AllTools } from './tools';

export enum PresetName {
  /** Minimal read-only tools */
  LIGHT = 'preset.light',
  /** Default tools for project management */
  DEFAULT = 'preset.default',
  /** Space management tools */
  SPACE_DEFAULT = 'preset.space.default',
  /** Work item CRUD and search */
  WORKITEM_DEFAULT = 'preset.workitem.default',
  /** Workflow operations */
  WORKFLOW_DEFAULT = 'preset.workflow.default',
  /** View management */
  VIEW_DEFAULT = 'preset.view.default',
  /** Full project management suite */
  PM_FULL = 'preset.pm.full',
  /** Configuration management */
  CONFIG_DEFAULT = 'preset.config.default',
  /** All 102 tools */
  ALL = 'preset.all',
}

export const presetLightToolNames: ToolName[] = [
  'meegle.space.list',
  'meegle.space.detail',
  'meegle.space.types',
  'meegle.workitem.get',
  'meegle.workitem.meta',
  'meegle.workitem.search.filter',
  'meegle.workflow.query',
  'meegle.user.query',
];

export const presetSpaceToolNames: ToolName[] = [
  'meegle.space.list',
  'meegle.space.detail',
  'meegle.space.types',
  'meegle.space.teamMembers',
  'meegle.space.businessLines',
];

export const presetWorkitemToolNames: ToolName[] = [
  'meegle.workitem.get',
  'meegle.workitem.meta',
  'meegle.workitem.create',
  'meegle.workitem.update',
  'meegle.workitem.remove',
  'meegle.workitem.search.filter',
  'meegle.workitem.search.byParams',
  'meegle.workitem.opRecords',
];

export const presetWorkflowToolNames: ToolName[] = [
  'meegle.workflow.query',
  'meegle.workflow.requiredInfo',
  'meegle.workflow.stateChange',
  'meegle.workflow.nodeOperate',
  'meegle.workflow.nodeUpdate',
];

export const presetViewToolNames: ToolName[] = [
  'meegle.view.list',
  'meegle.view.fixItems',
  'meegle.view.panoramicItems',
];

export const presetConfigToolNames: ToolName[] = [
  'meegle.config.workitemType.get',
  'meegle.config.field.list',
  'meegle.config.flowRole.list',
  'meegle.config.template.list',
  'meegle.config.template.detail',
  'meegle.config.relation.list',
];

export const defaultToolNames: ToolName[] = [
  ...presetSpaceToolNames,
  ...presetWorkitemToolNames,
  ...presetWorkflowToolNames,
  ...presetViewToolNames,
  'meegle.comment.list',
  'meegle.comment.add',
  'meegle.subtask.list',
  'meegle.subtask.create',
  'meegle.user.query',
  'meegle.user.resolve',
  'meegle.agent.planWrite',
];

export const presetPmFullToolNames: ToolName[] = [
  ...defaultToolNames,
  'meegle.workitem.abort',
  'meegle.workitem.restore',
  'meegle.workitem.search.filterAcross',
  'meegle.workitem.search.byRelation',
  'meegle.workitem.search.compositive',
  'meegle.workitem.batch.update',
  'meegle.comment.update',
  'meegle.comment.remove',
  'meegle.subtask.update',
  'meegle.subtask.operate',
  'meegle.subtask.search',
  'meegle.view.createFix',
  'meegle.view.updateFix',
  'meegle.view.delete',
  'meegle.workhour.list',
  'meegle.workhour.create',
  'meegle.workhour.update',
  'meegle.workhour.delete',
  'meegle.attachment.upload',
  'meegle.attachment.download',
  'meegle.attachment.delete',
  'meegle.measure.charts',
  'meegle.measure.chartData',
  'meegle.space.relation.listRules',
  'meegle.space.relation.listItems',
  'meegle.space.relation.bind',
  'meegle.tenant.info',
  'meegle.tenant.spaces',
  ...presetConfigToolNames,
];

export const presetAllToolNames: ToolName[] = AllTools.map((t) => t.name as ToolName);

export const presetTools: Record<PresetName, ToolName[]> = {
  [PresetName.LIGHT]: presetLightToolNames,
  [PresetName.DEFAULT]: defaultToolNames,
  [PresetName.SPACE_DEFAULT]: presetSpaceToolNames,
  [PresetName.WORKITEM_DEFAULT]: presetWorkitemToolNames,
  [PresetName.WORKFLOW_DEFAULT]: presetWorkflowToolNames,
  [PresetName.VIEW_DEFAULT]: presetViewToolNames,
  [PresetName.PM_FULL]: presetPmFullToolNames,
  [PresetName.CONFIG_DEFAULT]: presetConfigToolNames,
  [PresetName.ALL]: presetAllToolNames,
};
