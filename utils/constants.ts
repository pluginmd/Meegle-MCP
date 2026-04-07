import { cleanEnvArgs } from './clean-env-args';
import { currentVersion } from './version';
import envPaths from 'env-paths';

export const ENV_PATHS = envPaths('meegle-mcp');

const [major] = process.versions.node.split('.').map(Number);

export const USER_AGENT = `meegle-mcp/${currentVersion}`;
export const NODE_VERSION_MAJOR = major;

export const MEEGLE_MCP_DEFAULT_ARGS = {
  domain: 'https://project.feishu.cn',
  toolNameCase: 'snake',
  tokenMode: 'plugin',
  mode: 'stdio',
  host: 'localhost',
  port: '3000',
};

export const MEEGLE_MCP_ENV_ARGS = cleanEnvArgs({
  pluginId: process.env.MEEGLE_PLUGIN_ID,
  pluginSecret: process.env.MEEGLE_PLUGIN_SECRET,
  userKey: process.env.MEEGLE_USER_KEY || process.env.MEEGLE_DEFAULT_USER_KEY,
  domain: process.env.MEEGLE_BASE_URL,
  tools: process.env.MEEGLE_TOOLS,
  tokenType: process.env.MEEGLE_TOKEN_TYPE,
  timezone: process.env.MEEGLE_DEFAULT_TIMEZONE,
});
