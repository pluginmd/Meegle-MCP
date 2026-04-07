import { z } from 'zod';
import { McpTool } from '../types';

export type TenantToolName =
  | 'meegle.tenant.info'
  | 'meegle.tenant.entitlement'
  | 'meegle.tenant.spaces';

export const tenantInfo: McpTool = {
  project: 'tenant',
  name: 'meegle.tenant.info',
  description: 'Get commercial tenant information.',
  path: '/open_api/commercial/tenant',
  httpMethod: 'GET',
  accessTokens: ['plugin'],
  schema: {
    params: z.object({
      tenant_key: z.string().describe('Tenant key'),
    }),
  },
};

export const tenantEntitlement: McpTool = {
  project: 'tenant',
  name: 'meegle.tenant.entitlement',
  description: 'Query tenant product entitlements.',
  path: '/open_api/commercial/product/tenant_entitlement',
  httpMethod: 'GET',
  accessTokens: ['plugin'],
  schema: {
    params: z.object({
      tenant_key: z.string().describe('Tenant key'),
    }),
  },
};

export const tenantSpaces: McpTool = {
  project: 'tenant',
  name: 'meegle.tenant.spaces',
  description: 'List all project spaces installed in the tenant.',
  path: '/open_api/tenant/projects/install/list',
  httpMethod: 'POST',
  accessTokens: ['plugin'],
  schema: {
    data: z.object({
      tenant_key: z.string().describe('Tenant key'),
      page_num: z.number().optional(),
      page_size: z.number().optional(),
    }),
  },
};

export const tenantTools: McpTool[] = [
  tenantInfo,
  tenantEntitlement,
  tenantSpaces,
];
