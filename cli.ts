#!/usr/bin/env node

import fs from 'fs';
import dotenv from 'dotenv';
import { Command } from 'commander';
import { currentVersion } from './utils/version';
import { initMcpServerWithTransport } from './mcp-server';
import { NODE_VERSION_MAJOR, MEEGLE_MCP_DEFAULT_ARGS, MEEGLE_MCP_ENV_ARGS } from './utils/constants';
import { parseStringArray } from './utils/parser-string-array';
import { LogLevel, logger } from './utils/logger';

dotenv.config();

const program = new Command();

program.name('meegle-mcp').description('Meegle (Feishu Project) MCP Server').version(currentVersion);

program
  .command('mcp')
  .description('Start Meegle MCP Service')
  .option('-i, --plugin-id <pluginId>', 'Meegle Plugin ID')
  .option('-s, --plugin-secret <pluginSecret>', 'Meegle Plugin Secret')
  .option('-d, --domain <domain>', '(Optional) Meegle API Domain (default: "https://project.feishu.cn")')
  .option('-u, --user-key <userKey>', '(Optional) Default user key for operations')
  .option('--token-type <tokenType>', '(Optional) Token type: 0=plugin_access_token, 1=virtual_plugin_token (default: 0)')
  .option(
    '-t, --tools <tools>',
    '(Optional) List of tools or presets to enable, separated by commas (default: "preset.default")',
  )
  .option(
    '-c, --tool-name-case <toolNameCase>',
    '(Optional) Tool name case: snake, camel, kebab, or dot (default: "snake")',
  )
  .option(
    '--token-mode <tokenMode>',
    '(Optional) Token mode: plugin or plugin_with_user_key (default: "plugin")',
  )
  .option('--timezone <timezone>', '(Optional) Default timezone (e.g., Asia/Shanghai)')
  .option('-m, --mode <mode>', '(Optional) Transport mode: stdio, sse, or streamable (default: "stdio")')
  .option('--host <host>', '(Optional) Host for HTTP transport (default: "localhost")')
  .option('-p, --port <port>', '(Optional) Port for HTTP transport (default: "3000")')
  .option('--config <configPath>', '(Optional) Config file path (JSON)')
  .option('--debug', '(Optional) Enable debug mode')
  .action(async (options) => {
    let fileOptions = {};
    if (options.config) {
      try {
        const configContent = fs.readFileSync(options.config, 'utf-8');
        fileOptions = JSON.parse(configContent);
      } catch (err) {
        logger.error(`Failed to read config file: ${err}`);
        process.exit(1);
      }
    }

    const mergedOptions = { ...MEEGLE_MCP_DEFAULT_ARGS, ...MEEGLE_MCP_ENV_ARGS, ...fileOptions, ...options };

    if (NODE_VERSION_MAJOR < 20) {
      logger.error(
        `This CLI requires Node.js >= 20. You are using v${process.versions.node}.\n` +
          `Please upgrade Node.js: https://nodejs.org/`,
      );
      process.exit(1);
    }

    if (mergedOptions.debug) {
      logger.setLevel(LogLevel.DEBUG);
    }

    await initMcpServerWithTransport({
      ...mergedOptions,
      tools: parseStringArray(mergedOptions.tools),
      port: mergedOptions.port ? Number(mergedOptions.port) : undefined,
      tokenType: mergedOptions.tokenType ? Number(mergedOptions.tokenType) : undefined,
    });
  });

if (process.argv.length === 2) {
  program.help();
}

program.parse(process.argv);

export { program };
