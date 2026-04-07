import * as meeglemcp from '../../mcp-tool';
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { initStdioServer, initSSEServer, initStreamableServer } from '../transport';
import { McpServerOptions } from './types';
import { currentVersion } from '../../utils/version';
import { logger } from '../../utils/logger';

/**
 * Initialize Meegle MCP Server - mirrors Lark MCP's initOAPIMcpServer()
 */
export function initMeegMcpServer(options: McpServerOptions) {
  const { pluginId, pluginSecret, userKey, tokenMode, domain, tokenType } = options;

  if (!pluginId || !pluginSecret) {
    console.error('Error: Missing Plugin Credentials (pluginId, pluginSecret)');
    throw new Error('Missing Plugin Credentials');
  }

  let allowTools = options.tools || [];

  // Expand presets - mirrors Lark MCP preset expansion
  for (const [presetName, presetToolList] of Object.entries(meeglemcp.presetTools)) {
    if (allowTools.includes(presetName)) {
      allowTools = [...presetToolList, ...allowTools];
    }
  }

  // Unique
  allowTools = Array.from(new Set(allowTools));

  // Create MCP Server
  const mcpServer = new McpServer({
    name: 'Meegle MCP Server',
    version: currentVersion,
  });

  const toolsOptions = allowTools.length
    ? { allowTools }
    : undefined;

  const meegClient = new meeglemcp.MeegMcpTool({
    pluginId,
    pluginSecret,
    domain,
    tokenType,
    userKey,
    tokenMode,
    toolsOptions,
  });

  meegClient.registerMcpServer(mcpServer, { toolNameCase: options.toolNameCase });

  return { mcpServer, meegClient };
}

/**
 * Initialize MCP Server with transport - mirrors Lark MCP's initMcpServerWithTransport()
 */
export async function initMcpServerWithTransport(options: McpServerOptions) {
  const { mode } = options;

  const getNewServer = (commonOptions?: McpServerOptions) => {
    const { mcpServer } = initMeegMcpServer({ ...options, ...commonOptions });
    return mcpServer;
  };

  switch (mode) {
    case 'stdio':
      await initStdioServer(getNewServer, options);
      break;
    case 'sse':
      await initSSEServer(getNewServer, options);
      break;
    case 'streamable':
      await initStreamableServer(getNewServer, options);
      break;
    default:
      throw new Error('Invalid mode: ' + mode);
  }
}
