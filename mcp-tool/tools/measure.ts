import { z } from 'zod';
import { McpTool } from '../types';

export type MeasureToolName =
  | 'meegle.measure.charts'
  | 'meegle.measure.chartData';

export const measureCharts: McpTool = {
  project: 'measure',
  name: 'meegle.measure.charts',
  description: 'List available charts/analytics in a project space.',
  path: '/open_api/measure/charts',
  httpMethod: 'POST',
  accessTokens: ['plugin_with_user_key'],
  schema: {
    data: z.object({
      project_key: z.string().describe('Project/space key'),
      view_id: z.string().describe('View ID'),
      page_size: z.number().optional().describe('Page size (max 200)'),
      page_num: z.number().optional().describe('Page number'),
    }),
  },
};

export const measureChartData: McpTool = {
  project: 'measure',
  name: 'meegle.measure.chartData',
  description: 'Get data for a specific chart.',
  path: '/open_api/:project_key/measure/:chart_id',
  httpMethod: 'GET',
  accessTokens: ['plugin_with_user_key'],
  schema: {
    path: z.object({
      project_key: z.string().describe('Project/space key'),
      chart_id: z.string().describe('Chart ID'),
    }),
  },
};

export const measureTools: McpTool[] = [
  measureCharts,
  measureChartData,
];
