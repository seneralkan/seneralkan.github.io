---
title: Excalidraw MCP Server
summary: MCP server with a live canvas that turns LLM prompts and graphs into editable Excalidraw diagrams.
stack: [TypeScript, MCP, React, Vite, Node.js]
year: 2026
repo: https://github.com/seneralkan/excalidraw-mcp-server
order: 4
---

An MCP stdio server paired with a React canvas, so an LLM client can generate and edit Excalidraw diagrams while you watch them change.

## Features

- MCP tools over stdio for prompt-to-diagram and graph-to-diagram generation.
- A live canvas HTTP server (`/`, `/api/state`, `/events`) that streams updates to the browser.
- Excalidraw JSON validation and canvas sync, so generated scenes stay valid and editable.
