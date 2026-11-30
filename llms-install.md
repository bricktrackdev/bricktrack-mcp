# Installing the BrickTrack MCP server

Instructions for AI agents installing this server for a user.

1. Check that Node.js 20 or newer is available (`node --version`).
2. Ask the user for their BrickTrack API key. They can create one at https://www.bricktrack.dev/signup and copy it from https://www.bricktrack.dev/app.
   Never print the key back or commit it to a file in a repository.
3. Prefer the hosted server: add it with URL `https://www.bricktrack.dev/api/mcp` and the header `Authorization: Bearer <key>`:

```json
{
  "mcpServers": {
    "bricktrack": {
      "url": "https://www.bricktrack.dev/api/mcp",
      "headers": {
        "Authorization": "Bearer YOUR_API_KEY"
      }
    }
  }
}
```

Or run it locally over stdio:

```json
{
  "mcpServers": {
    "bricktrack": {
      "command": "npx",
      "args": ["-y", "@bricktrack/mcp"],
      "env": {
        "BRICKTRACK_API_KEY": "YOUR_API_KEY"
      }
    }
  }
}
```

4. Restart the client and check that the `check_product` tool is listed.

The server needs no other configuration. Each tool call that reaches the API consumes BrickTrack credits.
