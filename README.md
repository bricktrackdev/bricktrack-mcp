# BrickTrack MCP Server

[![bricktrackdev/bricktrack-mcp MCP server](https://glama.ai/mcp/servers/bricktrackdev/bricktrack-mcp/badges/score.svg)](https://glama.ai/mcp/servers/bricktrackdev/bricktrack-mcp)

[![Indexed on TensorBlock MCP Index](https://mcp-index.tensorblock.co/v1/servers/github-bricktrackdev-bricktrack-mcp-8d90d75d/badge.svg)](https://www.tensorblock.co/mcp/servers/github-bricktrackdev-bricktrack-mcp-8d90d75d)

Official [Model Context Protocol](https://modelcontextprotocol.io) server for the [BrickTrack](https://www.bricktrack.dev) LEGO price tracking API.

Track LEGO set prices with a scheduled watchlist, price history and alerts.

It lets Claude, Cursor, VS Code, Windsurf and any MCP client call the API as tools. Runs over **stdio** (local) or **Streamable HTTP** (self-hosted).

## Requirements

- Node.js 20 or newer
- a BrickTrack API key — [sign up](https://www.bricktrack.dev/signup), then copy it from the [dashboard](https://www.bricktrack.dev/app)

## Hosted server (recommended)

BrickTrack runs this server for you at **`https://www.bricktrack.dev/api/mcp`** (Streamable HTTP). Send your API key as a Bearer token in the `Authorization` header; nothing to install.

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

The hosted server and this package expose the same tools; run the package locally when you want stdio, your own network egress, or to self-host it.

## Run it locally

### Claude Desktop, Cursor, Windsurf and other clients

Add the server to the client's MCP configuration (`claude_desktop_config.json`, `.cursor/mcp.json`…):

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

### VS Code

```json
{
  "servers": {
    "bricktrack": {
      "type": "stdio",
      "command": "npx",
      "args": ["-y", "@bricktrack/mcp"],
      "env": {
        "BRICKTRACK_API_KEY": "${input:bricktrack-api-key}"
      }
    }
  },
  "inputs": [
    {
      "type": "promptString",
      "id": "bricktrack-api-key",
      "description": "BrickTrack API key",
      "password": true
    }
  ]
}
```

### Claude Desktop extension

Download the `.mcpb` bundle from the releases page and open it; Claude Desktop asks for your API key.

### Docker

```sh
docker build -t bricktrack-mcp .
docker run -i --rm -e BRICKTRACK_API_KEY=YOUR_API_KEY bricktrack-mcp
```

## Tools

| Tool                | Description                                                                                                                                                                                              |
| ------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `check_product`     | Asks for a check right away (1 credit), at most once per 5 minutes; earlier calls return the product unchanged. A paused product has to be resumed first. The check runs in the background; with wait=t… |
| `untrack_product`   | Removes the product and its price history.                                                                                                                                                               |
| `get_account`       | Your plan, the credits left (monthly allowance and packs), how many products you track and the credits they use per month, the credits each alert email costs, the days of history you can read and, on… |
| `get_price_history` | The product's latest state and every price read of the period, oldest first. The history covers every read of this set number on this marketplace, including those made before you added it, so a produ… |
| `get_set_history`   | Every price BrickTrack read for a set number on a marketplace over the period, whoever tracks it, oldest first, with the lowest, highest and average of those prices. A price the store gave in another… |
| `list_products`     | Your watchlist, newest first, with each product's latest state and its recent prices (trend). Filter with set_number (and marketplace) to know if a product is tracked, or with filter to get the same…  |
| `search_sets`       | LEGO sets matching a name, a theme or the start of a set number (up to 20, the biggest first), from BrickTrack's catalog of official sets, to find the set number to track. price is null: a set's pric… |
| `track_product`     | Adds a set number or a LEGO link to your watchlist. The first check runs in the background within seconds (checking is true until then): poll GET /products/{id}, or send wait: true to get the answer…  |
| `update_product`    | Target price, drop alerts, check interval, or pause. Send only what changes. On the free plan, alerts (price drop, back in stock, target price) email for the first 5 products added among the active o… |

Every tool that calls the API consumes credits. JSON results are returned as text; images are returned inline and other files (PDF…) as embedded resources, up to 4 MB.

## Streamable HTTP

```sh
npx @bricktrack/mcp --http --port 3000
```

The endpoint is `POST /mcp` (stateless, JSON responses). Each client sends its own key in the `x-api-key` header (or `Authorization: Bearer <key>`); the server never uses a key of its own. It binds to `127.0.0.1` by default and rejects browser origins unless you allow them — put it behind TLS before exposing it.

`createHttpHandler()` is exported for Fetch-compatible runtimes (Cloudflare Workers, Deno, Bun):

```ts
import { createHttpHandler } from "@bricktrack/mcp";

export default { fetch: createHttpHandler({ allowedOrigins: [] }) };
```

## Security

- The API key is read from `BRICKTRACK_API_KEY` (stdio) or the request headers (HTTP) and removed from error messages.
- Content fetched from websites is untrusted: the server instructions tell the model to treat it as data, not instructions.
- See [SECURITY.md](SECURITY.md) to report a vulnerability.

## Development

```sh
npm install
npm test
npm run build
npx @modelcontextprotocol/inspector node dist/stdio.js
```

## Built on the SDK

The server uses the official [Node.js SDK](https://github.com/bricktrackdev/bricktrack-node) (`@bricktrack/sdk`).

## All BrickTrack SDKs

| SDK        | Package                                                                      | Install                                         |
| ---------- | ---------------------------------------------------------------------------- | ----------------------------------------------- |
| Node.js    | [`@bricktrack/sdk`](https://www.npmjs.com/package/@bricktrack/sdk)           | `npm install @bricktrack/sdk`                   |
| Python     | [`bricktrack`](https://pypi.org/project/bricktrack/)                         | `pip install bricktrack`                        |
| Go         | [`bricktrack-go`](https://pkg.go.dev/github.com/bricktrackdev/bricktrack-go) | `go get github.com/bricktrackdev/bricktrack-go` |
| .NET       | [`BrickTrack`](https://www.nuget.org/packages/BrickTrack)                    | `dotnet add package BrickTrack`                 |
| Ruby       | [`bricktrack`](https://rubygems.org/gems/bricktrack)                         | `gem install bricktrack`                        |
| PHP        | [`bricktrack/sdk`](https://packagist.org/packages/bricktrack/sdk)            | `composer require bricktrack/sdk`               |
| Java       | [`bricktrack-java`](https://github.com/bricktrackdev/bricktrack-java)        | build from source, see its README               |
| CLI        | [`@bricktrack/cli`](https://www.npmjs.com/package/@bricktrack/cli)           | `npm install -g @bricktrack/cli`                |
| MCP server | [`@bricktrack/mcp`](https://www.npmjs.com/package/@bricktrack/mcp)           | `npx -y @bricktrack/mcp`                        |

## Trademarks

LEGO® is a trademark of the LEGO Group of companies which does not sponsor, authorize or endorse this software.

## License

MIT — see [LICENSE](LICENSE).
