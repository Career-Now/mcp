#!/usr/bin/env node
const cmd = process.argv[2];

if (cmd === "init") {
  console.error("init: not yet implemented. Track progress: https://github.com/Career-Now/mcp");
  process.exit(1);
}

if (cmd === "--version" || cmd === "-v") {
  console.log("0.0.1");
  process.exit(0);
}

if (cmd === "--help" || cmd === "-h") {
  console.log(`@career-now/mcp

Usage:
  npx @career-now/mcp init       Set up MCP server in your AI clients
  npx @career-now/mcp            Run MCP server (called by AI clients)

Docs: https://career.now/byoa`);
  process.exit(0);
}

console.error("MCP server: not yet implemented. See https://github.com/Career-Now/mcp");
process.exit(1);
