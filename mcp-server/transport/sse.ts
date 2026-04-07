import express, { Request, Response } from 'express';
import { SSEServerTransport } from '@modelcontextprotocol/sdk/server/sse.js';
import { InitTransportServerFunction } from '../shared';
import { logger } from '../../utils/logger';

/**
 * SSE transport - mirrors Lark MCP's initSSEServer()
 */
export const initSSEServer: InitTransportServerFunction = (getNewServer, options) => {
  const { port, host } = options;

  if (!port || !host) {
    throw new Error('[Meegle MCP] Port and host are required for SSE mode');
  }

  const app = express();
  const transports: Map<string, SSEServerTransport> = new Map();

  app.get('/sse', async (_req: Request, res: Response) => {
    logger.info(`[SSEServerTransport] Received GET SSE request`);

    const server = getNewServer(options);
    const transport = new SSEServerTransport('/messages', res);
    transports.set(transport.sessionId, transport);

    res.on('close', () => {
      transport.close();
      server.close();
      transports.delete(transport.sessionId);
    });

    await server.connect(transport);
  });

  app.post('/messages', async (req: Request, res: Response) => {
    logger.info(`[SSEServerTransport] Received POST messages request`);

    const sessionId = req.query.sessionId as string;
    const transport = transports.get(sessionId);
    if (!transport) {
      res.status(400).send('No transport found for sessionId');
      return;
    }
    await transport.handlePostMessage(req, res);
  });

  console.log('Warning: SSE Mode is deprecated. Please use Streamable mode instead.');

  app.listen(Number(port), host, () => {
    console.log(`SSE endpoint: http://${host}:${port}/sse`);
    logger.info(`[SSEServerTransport] SSE endpoint: http://${host}:${port}/sse`);
  });
};
