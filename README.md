# ZalTrack MCP Server

[![zaltrackdev/zaltrack-mcp MCP server](https://glama.ai/mcp/servers/zaltrackdev/zaltrack-mcp/badges/score.svg)](https://glama.ai/mcp/servers/zaltrackdev/zaltrack-mcp)
[![Indexed on TensorBlock MCP Index](https://mcp-index.tensorblock.co/v1/servers/github-zaltrackdev-zaltrack-mcp-1076fffc/badge.svg)](https://www.tensorblock.co/mcp/servers/github-zaltrackdev-zaltrack-mcp-1076fffc)


Official [Model Context Protocol](https://modelcontextprotocol.io) server for the [ZalTrack](https://www.zaltrack.dev) Zalando price tracking API.

Track Zalando prices and products with a scheduled watchlist, price history and alerts.

It lets Claude, Cursor, VS Code, Windsurf and any MCP client call the API as tools. Runs over **stdio** (local) or **Streamable HTTP** (self-hosted).

## Requirements

- Node.js 20 or newer
- a ZalTrack API key — [sign up](https://www.zaltrack.dev/signup), then copy it from the [dashboard](https://www.zaltrack.dev/app)

## Hosted server (recommended)

ZalTrack runs this server for you at **`https://www.zaltrack.dev/api/mcp`** (Streamable HTTP). Send your API key as a Bearer token in the `Authorization` header; nothing to install.

```json
{
  "mcpServers": {
    "zaltrack": {
      "url": "https://www.zaltrack.dev/api/mcp",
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
    "zaltrack": {
      "command": "npx",
      "args": ["-y", "@zaltrack/mcp"],
      "env": {
        "ZALTRACK_API_KEY": "YOUR_API_KEY"
      }
    }
  }
}
```

### VS Code

```json
{
  "servers": {
    "zaltrack": {
      "type": "stdio",
      "command": "npx",
      "args": ["-y", "@zaltrack/mcp"],
      "env": {
        "ZALTRACK_API_KEY": "${input:zaltrack-api-key}"
      }
    }
  },
  "inputs": [
    {
      "type": "promptString",
      "id": "zaltrack-api-key",
      "description": "ZalTrack API key",
      "password": true
    }
  ]
}
```

### Claude Desktop extension

Download the `.mcpb` bundle from the releases page and open it; Claude Desktop asks for your API key.

### Docker

```sh
docker build -t zaltrack-mcp .
docker run -i --rm -e ZALTRACK_API_KEY=YOUR_API_KEY zaltrack-mcp
```

## Tools

| Tool                  | Description                                                                                                                                                                                              |
| --------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `check_product`       | Asks for a check right away (1 credit), at most once per 5 minutes; earlier calls return the product unchanged. A paused product has to be resumed first. The check runs in the background; with wait=t… |
| `untrack_product`     | Removes the product and its price history.                                                                                                                                                               |
| `get_account`         | Your plan, the credits left (monthly allowance and packs), how many products you track and the credits they use per month, the credits each alert email costs, the days of history you can read and, on… |
| `get_article_history` | Every price ZalTrack read for an article reference on a marketplace over the period, whoever tracks it, oldest first, with the lowest, highest and average of those prices. A price the store gave in a… |
| `get_price_history`   | The product's latest state and every price read of the period, oldest first. The history covers every read of this article reference on this marketplace, including those made before you added it, so…  |
| `list_products`       | Your watchlist, newest first, with each product's latest state and its recent prices (trend). Filter with article_id (and marketplace) to know if a product is tracked, or with filter to get the same…  |
| `search_zalando`      | Zalando search results (sponsored included), to find the article reference of a product. Free, limited to 30 searches per hour.                                                                          |
| `track_product`       | Adds an article reference or a Zalando link to your watchlist. A reference alone works only for an article ZalTrack already knows (a search result, or one added by its link before): otherwise send it… |
| `update_product`      | Target price, drop alerts, check interval, or pause. Send only what changes. On the free plan, alerts (price drop, back in stock, target price) email for the first 5 products added among the active o… |

Every tool that calls the API consumes credits. JSON results are returned as text; images are returned inline and other files (PDF…) as embedded resources, up to 4 MB.

## Streamable HTTP

```sh
npx @zaltrack/mcp --http --port 3000
```

The endpoint is `POST /mcp` (stateless, JSON responses). Each client sends its own key in the `x-api-key` header (or `Authorization: Bearer <key>`); the server never uses a key of its own. It binds to `127.0.0.1` by default and rejects browser origins unless you allow them — put it behind TLS before exposing it.

`createHttpHandler()` is exported for Fetch-compatible runtimes (Cloudflare Workers, Deno, Bun):

```ts
import { createHttpHandler } from "@zaltrack/mcp";

export default { fetch: createHttpHandler({ allowedOrigins: [] }) };
```

## Security

- The API key is read from `ZALTRACK_API_KEY` (stdio) or the request headers (HTTP) and removed from error messages.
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

The server uses the official [Node.js SDK](https://github.com/zaltrackdev/zaltrack-node) (`@zaltrack/sdk`).

## All ZalTrack SDKs

| SDK        | Package                                                                | Install                                     |
| ---------- | ---------------------------------------------------------------------- | ------------------------------------------- |
| Node.js    | [`@zaltrack/sdk`](https://www.npmjs.com/package/@zaltrack/sdk)         | `npm install @zaltrack/sdk`                 |
| Python     | [`zaltrack`](https://pypi.org/project/zaltrack/)                       | `pip install zaltrack`                      |
| Go         | [`zaltrack-go`](https://pkg.go.dev/github.com/zaltrackdev/zaltrack-go) | `go get github.com/zaltrackdev/zaltrack-go` |
| .NET       | [`ZalTrack`](https://www.nuget.org/packages/ZalTrack)                  | `dotnet add package ZalTrack`               |
| Ruby       | [`zaltrack`](https://rubygems.org/gems/zaltrack)                       | `gem install zaltrack`                      |
| PHP        | [`zaltrack/sdk`](https://packagist.org/packages/zaltrack/sdk)          | `composer require zaltrack/sdk`             |
| Java       | [`zaltrack-java`](https://github.com/zaltrackdev/zaltrack-java)        | build from source, see its README           |
| CLI        | [`@zaltrack/cli`](https://www.npmjs.com/package/@zaltrack/cli)         | `npm install -g @zaltrack/cli`              |
| MCP server | [`@zaltrack/mcp`](https://www.npmjs.com/package/@zaltrack/mcp)         | `npx -y @zaltrack/mcp`                      |

## Trademarks

ZALANDO® is a registered trademark of Zalando SE. ZalTrack is not affiliated with, endorsed or sponsored by Zalando.

## License

MIT — see [LICENSE](LICENSE).
