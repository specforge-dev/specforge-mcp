# SpecForge MCP (`specforge-mcp`)

Give **Claude Code, Cursor, Windsurf, VS Code, and Antigravity** 9 deterministic tools they cannot reliably run in their head:

- **`diff_openapi_specs`** — Breaking-change diff across OpenAPI 3.x, Swagger 2.0, and JSON Schema (JSON or Markdown)
- **`generate_deterministic_mock`** — Schema-valid JSON mock fixtures from specs or endpoints
- **`sign_webhook_headers`** — Real HMAC-SHA256 headers for **Polar** (Standard Webhooks), **Stripe**, **GitHub**, and **Lemon Squeezy**
- **`verify_webhook_hmac`** — Constant-time signature verification + replay-window guard over exact raw UTF-8 bytes
- **`create_replay_inbox`** — Provision a live HTTPS webhook inbox at `https://replay.specforge.dev/in/<id>`
- **`list_captured_webhooks`** — Inspect incoming payloads, headers, and HMAC verification verdicts
- **`replay_captured_webhook`** — SSRF-hardened HTTPS replay to staging endpoints
- **`audit_mcp_server`** — Live remote HTTPS MCP server health, discovery card, CORS, latency, schema validity, and per-tool token-bloat audit (`0–100` score + grade)
- **`diff_mcp_tools`** — Breaking-change diff and token delta across two MCP `tools/list` snapshots (JSON + copyable Markdown report)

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

## Companion Resources

- **Free Browser Studio (zero uploads):** https://specforge.dev/
- **Free Browser MCP Inspector & Tool Schema Diff:** https://specforge.dev/tools/mcp-inspector
- **Free Browser HMAC Verifier:** https://specforge.dev/tools/hmac-verifier
- **Lemon Squeezy → Polar 2027 Migration Hub:** https://specforge.dev/tools/lemon-squeezy-to-polar-migration
- **GitHub Actions Marketplace PR Gate:** https://github.com/marketplace/actions/specforge-openapi-diff-gate
- **Webhook Replay SaaS (Free 25 events / Pro `$19/mo` / Team `$39/mo`):** https://replay.specforge.dev/
- **EdgeKit (`$49` Solo / `$149` Studio):** https://specforge.dev/edgekit
- **n8n Webhook Reliability Pack (`$29`):** https://specforge.dev/n8n-webhook-pack

## Local Development

```bash
node --test test/bridge.test.mjs
```

Licensed under [MIT](./LICENSE).
