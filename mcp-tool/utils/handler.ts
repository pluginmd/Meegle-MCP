import { AxiosInstance } from 'axios';
import { McpHandler } from '../types';
import { logger } from '../../utils/logger';

/**
 * Resolve path parameters in API URL template.
 * e.g. /open_api/:project_key/work_item/:work_item_type_key -> /open_api/myproject/work_item/story
 */
function resolvePath(pathTemplate: string, pathParams?: Record<string, any>): string {
  if (!pathParams) return pathTemplate;
  let resolved = pathTemplate;
  for (const [key, value] of Object.entries(pathParams)) {
    resolved = resolved.replace(`:${key}`, String(value));
  }
  return resolved;
}

/**
 * Meegle API handler - mirrors Lark MCP's larkOapiHandler pattern.
 * Instead of SDK chain-walk, uses direct HTTP calls via axios.
 */
export const meegleApiHandler: McpHandler = async (client, params, options) => {
  const { tool, userKey, baseURL, pluginToken } = options || {};

  if (!tool) {
    throw new Error('Tool definition is required');
  }

  const { path, httpMethod } = tool;
  const resolvedPath = resolvePath(path, params?.path);

  const headers: Record<string, string> = {};
  if (pluginToken) {
    headers['X-PLUGIN-TOKEN'] = pluginToken;
  }
  if (userKey) {
    headers['X-USER-KEY'] = userKey;
  }

  const url = `${baseURL || ''}${resolvedPath}`;
  const method = httpMethod.toLowerCase();

  logger.info(`[meegleApiHandler] ${method.toUpperCase()} ${url}`);

  try {
    let response;

    if (method === 'get' || method === 'delete') {
      response = await client.request({
        method,
        url,
        params: params?.params,
        data: method === 'delete' ? params?.data : undefined,
        headers,
      });
    } else {
      response = await client.request({
        method,
        url,
        data: params?.data,
        params: params?.params,
        headers,
      });
    }

    return {
      content: [
        {
          type: 'text' as const,
          text: JSON.stringify(response?.data ?? response),
        },
      ],
    };
  } catch (error) {
    return {
      isError: true,
      content: [
        {
          type: 'text' as const,
          text: JSON.stringify((error as any)?.response?.data || (error as any)?.message || error),
        },
      ],
    };
  }
};
