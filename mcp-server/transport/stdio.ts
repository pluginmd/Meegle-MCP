import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { InitTransportServerFunction } from '../shared';
import { logger } from '../../utils/logger';

/**
 * Stdio transport - mirrors Lark MCP's initStdioServer()
 */
export const initStdioServer: InitTransportServerFunction = async (getNewServer, options) => {
  const transport = new StdioServerTransport();
  const mcpServer = getNewServer(options);

  logger.info(`[StdioServerTransport] Connecting to Meegle MCP Server`);

  mcpServer.connect(transport).catch((error) => {
    logger.error(`[StdioServerTransport] MCP Connect Error: ${error}`);
    process.exit(1);
  });
};
