import { McpTool, ToolsFilterOptions, TokenMode } from '../types';

export function filterTools(tools: McpTool[], options: ToolsFilterOptions) {
  let filteredTools = tools;

  // Filter by allowed tools or projects
  if (options.allowTools?.length || options.allowProjects?.length) {
    filteredTools = tools.filter(
      (tool) =>
        options.allowTools?.includes(tool.name) ||
        options.allowProjects?.includes(tool.project),
    );
  }

  // Filter by token mode
  if (options.tokenMode && options.tokenMode !== TokenMode.PLUGIN) {
    filteredTools = filteredTools.filter((tool) => {
      if (!tool.accessTokens) {
        return false;
      }
      if (options.tokenMode === TokenMode.PLUGIN_WITH_USER_KEY) {
        return tool.accessTokens.includes('plugin_with_user_key');
      }
      return true;
    });
  }

  return filteredTools;
}
