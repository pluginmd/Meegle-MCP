import { AxiosInstance } from 'axios';
import { CallToolResult } from '@modelcontextprotocol/sdk/types.js';

export type ToolNameCase = 'snake' | 'camel' | 'kebab' | 'dot';

export enum TokenMode {
  PLUGIN = 'plugin',
  PLUGIN_WITH_USER_KEY = 'plugin_with_user_key',
}

export interface McpHandlerOptions {
  userKey?: string;
  tool?: McpTool;
  baseURL?: string;
  pluginToken?: string;
}

export type McpHandler = (
  client: AxiosInstance,
  params: any,
  options: McpHandlerOptions,
) => Promise<CallToolResult> | CallToolResult;

/**
 * MCP Tool Definition - mirrors Lark MCP McpTool interface
 */
export interface McpTool {
  // Tool group (space, workitem, workflow, etc.)
  project: string;
  // Tool name (e.g. meegle.space.list)
  name: string;
  // Tool description
  description: string;
  // Tool parameters (Zod schema)
  schema: any;
  // API path (e.g. /open_api/projects)
  path: string;
  // HTTP method
  httpMethod: string;
  // Access token types supported
  accessTokens: ('plugin' | 'plugin_with_user_key')[];
  // Custom handler override
  customHandler?: McpHandler;
}

/**
 * Tools filter options - mirrors Lark MCP ToolsFilterOptions
 */
export interface ToolsFilterOptions {
  // Allowed tool names
  allowTools?: string[];
  // Allowed projects/groups
  allowProjects?: string[];
  // Token mode filter
  tokenMode?: TokenMode;
}

/**
 * Meegle MCP Tool options - mirrors Lark MCP LarkMcpToolOptions
 */
export interface MeegMcpToolOptions {
  // Plugin credentials
  pluginId: string;
  pluginSecret: string;
  // API domain
  domain?: string;
  // Token type: 0 = plugin_access_token, 1 = virtual_plugin_token
  tokenType?: number;
  // Default user key for operations
  userKey?: string;
  // Default timezone
  timezone?: string;
  // Tools filter options
  toolsOptions?: ToolsFilterOptions;
  // Token mode
  tokenMode?: TokenMode;
  // HTTP client override
  httpInstance?: AxiosInstance;
}

/**
 * Plugin token response from Meegle API
 */
export interface PluginTokenResponse {
  data: {
    token: string;
    expire: number;
  };
}
