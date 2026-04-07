import express, { Request, Response } from 'express';
import { StreamableHTTPServerTransport } from '@modelcontextprotocol/sdk/server/streamableHttp.js';
import { InitTransportServerFunction } from '../shared';
import { logger } from '../../utils/logger';

/**
 * Streamable HTTP transport - mirrors Lark MCP's initStreamableServer()
 */
export const initStreamableServer: InitTransportServerFunction = (getNewServer, options) => {
  const { port, host } = options;

  if (!port || !host) {
    throw new Error('[Meegle MCP] Port and host are required for Streamable mode');
  }

  const app = express();
  app.use(express.json());

  app.post('/mcp', async (req: Request, res: Response) => {
    const server = getNewServer(options);
    const transport = new StreamableHTTPServerTransport({ sessionIdGenerator: undefined });
    res.on('close', () => {
      transport.close();
      server.close();
    });

    await server.connect(transport);
    await transport.handleRequest(req, res, req.body);
  });

  const handleMethodNotAllowed = async (_req: Request, res: Response) => {
    res
      .writeHead(405)
      .end(JSON.stringify({ jsonrpc: '2.0', error: { code: -32000, message: 'Method not allowed.' }, id: null }));
  };

  app.get('/mcp', async (req: Request, res: Response) => {
    logger.info(`[StreamableServerTransport] Received GET MCP request`);
    await handleMethodNotAllowed(req, res);
  });

  app.delete('/mcp', async (req: Request, res: Response) => {
    logger.info(`[StreamableServerTransport] Received DELETE MCP request`);
    await handleMethodNotAllowed(req, res);
  });

  app.listen(Number(port), host, () => {
    console.log(`Streamable endpoint: http://${host}:${port}/mcp`);
    logger.info(`[StreamableServerTransport] Streamable endpoint: http://${host}:${port}/mcp`);
  });
};
