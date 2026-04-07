import { ToolNameCase, TokenMode } from '../../mcp-tool/types';
import { z } from 'zod';
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';

export type McpServerTransport = 'stdio' | 'sse' | 'streamable';

export const mcpServerOptionSchema = z.object({
  tools: z.union([z.string(), z.array(z.string())]).optional(),
  toolNameCase: z.enum(['snake', 'camel', 'kebab', 'dot']).optional(),
  tokenMode: z.enum(['plugin', 'plugin_with_user_key']).optional(),
});

export interface McpServerOptions {
  pluginId?: string;
  pluginSecret?: string;
  domain?: string;
  tokenType?: number;
  userKey?: string;
  timezone?: string;
  tools?: string[];
  toolNameCase?: ToolNameCase;
  tokenMode?: TokenMode;

  mode?: McpServerTransport;
  host?: string;
  port?: number;
}

export type InitTransportServerFunction = (
  getNewServer: (options?: McpServerOptions) => McpServer,
  mcpServerOptions: McpServerOptions,
) => void | Promise<void>;
