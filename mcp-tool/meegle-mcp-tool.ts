import axios, { AxiosInstance } from 'axios';
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { MeegMcpToolOptions, McpTool, ToolNameCase, TokenMode } from './types';
import { AllTools } from './tools';
import { defaultToolNames } from './constants';
import { filterTools, meegleApiHandler, caseTransf } from './utils';
import { logger } from '../utils/logger';
import { USER_AGENT } from '../utils/constants';

/**
 * Meegle MCP Tool - mirrors LarkMcpTool class architecture
 */
export class MeegMcpTool {
  // HTTP client for API calls
  private client: AxiosInstance;

  // Plugin credentials
  private pluginId: string;
  private pluginSecret: string;

  // Cached plugin token
  private pluginToken: string | null = null;
  private pluginTokenExpireAt: number = 0;

  // Meegle MCP Tool Options
  private options: MeegMcpToolOptions;

  // All registered tools
  private allTools: McpTool[] = [];

  constructor(options: MeegMcpToolOptions) {
    this.options = options;
    this.pluginId = options.pluginId;
    this.pluginSecret = options.pluginSecret;

    // Create HTTP client - mirrors Lark MCP's httpInstance pattern
    this.client = options.httpInstance || axios.create({
      headers: { 'User-Agent': USER_AGENT },
    });

    // Filter tools - mirrors Lark MCP's tool filtering
    const filterOptions = {
      allowTools: defaultToolNames as string[],
      tokenMode: this.options.tokenMode || TokenMode.PLUGIN,
      ...options.toolsOptions,
    };

    this.allTools = filterTools(AllTools, filterOptions);

    logger.info(`[MeegMcpTool] Initialized with ${this.allTools.length} tools, tokenMode: ${this.options.tokenMode}`);
  }

  /**
   * Get all registered tools
   */
  getTools(): McpTool[] {
    return this.allTools;
  }

  /**
   * Get or refresh plugin access token
   */
  private async getPluginToken(): Promise<string> {
    const now = Date.now();
    if (this.pluginToken && now < this.pluginTokenExpireAt) {
      return this.pluginToken;
    }

    const domain = this.options.domain || 'https://project.feishu.cn';
    const tokenType = this.options.tokenType ?? 0;

    logger.info(`[MeegMcpTool] Requesting plugin token from ${domain}`);

    try {
      const response = await this.client.post(`${domain}/open_api/authen/plugin_token`, {
        plugin_id: this.pluginId,
        plugin_secret: this.pluginSecret,
        type: tokenType,
      });

      const data = response.data?.data || response.data;
      this.pluginToken = data.token;
      // Refresh 5 minutes before expiry
      this.pluginTokenExpireAt = now + (data.expire - 300) * 1000;

      logger.info(`[MeegMcpTool] Plugin token obtained, expires in ${data.expire}s`);
      return this.pluginToken!;
    } catch (error) {
      logger.error(`[MeegMcpTool] Failed to get plugin token: ${error}`);
      throw new Error(`Failed to authenticate: ${(error as any)?.message}`);
    }
  }

  /**
   * Register all tools to MCP Server - mirrors LarkMcpTool.registerMcpServer()
   */
  registerMcpServer(server: McpServer, options?: { toolNameCase?: ToolNameCase }): void {
    for (const tool of this.allTools) {
      server.tool(
        caseTransf(tool.name, options?.toolNameCase),
        tool.description,
        tool.schema,
        async (params: any) => {
          try {
            const handler = tool.customHandler || meegleApiHandler;
            const domain = this.options.domain || 'https://project.feishu.cn';

            // Get fresh token
            const pluginToken = await this.getPluginToken();

            logger.info(`[MeegMcpTool] Calling tool: ${tool.name}`);

            return await handler(this.client, params, {
              tool,
              userKey: this.options.userKey,
              baseURL: domain,
              pluginToken,
            });
          } catch (error) {
            logger.error(`[MeegMcpTool] Failed to call tool: ${tool.name}, error: ${error}`);
            return {
              isError: true,
              content: [{ type: 'text' as const, text: JSON.stringify((error as Error)?.message) }],
            };
          }
        },
      );
    }
  }
}
