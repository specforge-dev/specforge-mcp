# SpecForge MCP (`specforge-mcp`)

[![SpecForge MCP Audit](https://replay.specforge.dev/badge/mcp?url=https%3A%2F%2Freplay.specforge.dev%2Fmcp)](https://specforge.dev/tools/mcp-inspector?url=https%3A%2F%2Freplay.specforge.dev%2Fmcp)
[![specforge-dev/specforge-mcp MCP server](https://glama.ai/mcp/servers/specforge-dev/specforge-mcp/badges/score.svg)](https://glama.ai/mcp/servers/specforge-dev/specforge-mcp)
[![SpecForge MCP connector](https://glama.ai/mcp/connectors/io.github.specforge-dev/specforge-mcp/badges/score.svg)](https://glama.ai/mcp/connectors/io.github.specforge-dev/specforge-mcp)

Give **Claude Code, Cursor, Windsurf, VS Code, and Antigravity** 12 deterministic tools (v1.3.0) they cannot reliably run in their head:

- **`diff_openapi_specs`** — Breaking-change diff across OpenAPI 3.x, Swagger 2.0, and JSON Schema (JSON or Markdown)
- **`generate_deterministic_mock`** — Schema-valid JSON mock fixtures from specs or endpoints
- **`sign_webhook_headers`** — Real HMAC-SHA256 headers for **Polar** (Standard Webhooks), **Stripe**, **GitHub**, and **Lemon Squeezy**
- **`verify_webhook_hmac`** — Constant-time signature verification + replay-window guard over exact raw UTF-8 bytes
- **`create_replay_inbox`** — Provision a persistent HTTPS webhook inbox at `https://replay.specforge.dev/in/<id>`
- **`list_captured_webhooks`** — Inspect incoming payloads, headers, and HMAC verification verdicts
- **`replay_captured_webhook`** — SSRF-hardened HTTPS replay to staging endpoints
- **`audit_mcp_server`** — Live remote HTTPS MCP server health, discovery card, CORS, latency, schema validity, deterministic **token-bloat scorer & schema slimmer** (`LEAN` / `MODERATE` / `BLOATED` grade, per-tool token breakdown, top offenders, slimmed schema preview), and **`cache_determinism`** check (2x `tools/list` stability, estimated `$/100 turns` at `$3.00 / 1M` input tokens, and live SVG badge Markdown)
- **`diff_mcp_tools`** — Breaking-change diff and token delta across two MCP `tools/list` snapshots (JSON + copyable Markdown report)
- **`create_webhook_bin`** — Provision a zero-signup, 24h ephemeral webhook catcher bin (`https://replay.specforge.dev/bin/<id>`) with zero secrets persisted
- **`poll_bin_events`** — Poll compact captured webhook events from a bin (`limit` 1–25, `since_id` cursor, `cf-*` noise stripped)
- **`mint_signed_test_webhook`** — Mint strictly in-memory (`persisted: false`) valid or chaos test webhooks (`valid`, `invalid_signature`, `expired_timestamp`, `duplicate_event_id`, `malformed_json`) + ready-to-run `curl` for **Polar**, **Lemon Squeezy**, **Stripe**, **GitHub**, and **Shopify**

## One-Click Install

[![Install in Cursor](https://img.shields.io/badge/Install%20in-Cursor-000000?style=flat-square)](cursor://anysphere.cursor-deeplink/mcp/install?name=specforge&config=eyJ1cmwiOiJodHRwczovL3JlcGxheS5zcGVjZm9yZ2UuZGV2L21jcCJ9)
[![Install in VS Code](https://img.shields.io/badge/Install%20in-VS%20Code-007ACC?style=flat-square)](vscode:mcp/install?%7B%22name%22%3A%22specforge%22%2C%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Freplay.specforge.dev%2Fmcp%22%7D)

Direct deep links (copy/open locally if your Markdown viewer strips custom URI schemes):

- **Cursor:** `cursor://anysphere.cursor-deeplink/mcp/install?name=specforge&config=eyJ1cmwiOiJodHRwczovL3JlcGxheS5zcGVjZm9yZ2UuZGV2L21jcCJ9`
- **VS Code:** `vscode:mcp/install?%7B%22name%22%3A%22specforge%22%2C%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Freplay.specforge.dev%2Fmcp%22%7D`

## Connect Directly (Recommended — Remote Streamable HTTP)

- **Endpoint:** `https://replay.specforge.dev/mcp`
- **Discovery Card:** `https://replay.specforge.dev/.well-known/mcp/server-card.json`

### Cursor / Windsurf / VS Code / Antigravity (`mcp.json`)

```json
{
  "mcpServers": {
    "specforge": {
      "url": "https://replay.specforge.dev/mcp"
    }
  }
}
```

### Claude Code

```bash
claude mcp add --transport http specforge https://replay.specforge.dev/mcp
```

## Zero-Dependency stdio Bridge (Optional)

If your client only supports stdio transport:

```json
{
  "mcpServers": {
    "specforge": {
      "command": "npx",
      "args": ["-y", "specforge-mcp"]
    }
  }
}
```

Override the endpoint with `SPECFORGE_MCP_URL` if self-hosting.

## Glama MCP Server

Try SpecForge MCP before installing via our [Glama MCP Server listing](https://glama.ai/mcp/servers/specforge-dev/specforge-mcp) and hosted [Glama MCP Connector](https://glama.ai/mcp/connectors/io.github.specforge-dev/specforge-mcp):

- Browse all 12 tools and inspect the server's quality score
- Test the server online directly in your browser using [MCP Inspector](https://glama.ai/mcp/inspector)

<a href="https://glama.ai/mcp/servers/specforge-dev/specforge-mcp">
  <img width="380" height="200" src="https://glama.ai/mcp/servers/specforge-dev/specforge-mcp/badges/card.svg" alt="SpecForge MCP server" />
</a>

## Companion Resources

- **Live MCP Server Leaderboard:** https://specforge.dev/mcp-leaderboard
- **Free Browser MCP Inspector & Tool Schema Diff:** https://specforge.dev/tools/mcp-inspector
- **Free Browser Studio (zero uploads):** https://specforge.dev/
- **Free Browser HMAC Verifier:** https://specforge.dev/tools/hmac-verifier
- **Lemon Squeezy → Polar 2027 Migration Hub:** https://specforge.dev/tools/lemon-squeezy-to-polar-migration
- **GitHub Actions Marketplace PR Gate:** https://github.com/marketplace/actions/specforge-openapi-diff-gate
- **Webhook Replay SaaS + Zero-Signup Instant Bin (`https://replay.specforge.dev/`):** Instant bin URLs with Stripe/GitHub/Shopify/Polar HMAC badges, `localhost` `curl`/Node replay snippets, and `n8n` DLQ JSON export (`25894` / `26087`) — plus persistent Free 25 events / Pro `$19/mo` / Team `$39/mo`
- **Optic → SpecForge Migration Guide:** https://specforge.dev/tools/optic-to-specforge-migration
- **EdgeKit (`$49` Solo / `$149` Studio):** https://specforge.dev/edgekit
- **n8n Webhook Reliability Pack (`$29`):** https://specforge.dev/n8n-webhook-pack

## Local Development

```bash
node --test test/bridge.test.mjs
```

Licensed under [MIT](./LICENSE).
