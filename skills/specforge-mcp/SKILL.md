---
name: specforge-mcp
description: Use SpecForge MCP tools (v1.3.0, 12 tools) for deterministic OpenAPI breaking-change diffs, mock JSON, Polar/Stripe/GitHub/Shopify/Lemon Squeezy HMAC & chaos webhook testing, zero-signup webhook bins, live webhook capture & replay, MCP token-bloat & cache-determinism audits, and MCP tool schema diffs.
---

# SpecForge MCP Skill

Connect any MCP-capable coding agent (Cursor, Claude Code, Windsurf, VS Code, Antigravity) to:

- **Remote Streamable HTTP:** `https://replay.specforge.dev/mcp`
- **Discovery Card:** `https://replay.specforge.dev/.well-known/mcp/server-card.json`
- **Browser MCP Inspector & Schema Diff:** `https://specforge.dev/tools/mcp-inspector`
- **Zero-dep stdio bridge:** `npx -y specforge-mcp`

## Available Tools (12)

1. **`diff_openapi_specs`** — Compare two OpenAPI 3.x, Swagger 2.0, or JSON Schema strings (`baseSpec`, `candidateSpec`, optional `format: "json" | "markdown"`) to catch breaking changes before opening a PR.
2. **`generate_deterministic_mock`** — Generate deterministic, schema-valid JSON mocks from an OpenAPI/Swagger spec (pass `path` + `method` + optional `statusCode`) or raw JSON Schema.
3. **`sign_webhook_headers`** — Compute real cryptographic HMAC-SHA256 headers for `polar` (`whsec_...` base64), `stripe`, `github`, or `lemonsqueezy` over exact raw UTF-8 request bytes.
4. **`verify_webhook_hmac`** — Verify incoming webhook headers against exact raw UTF-8 bytes with constant-time comparison and configurable `toleranceSeconds` (default `300`).
5. **`create_replay_inbox`** — Provision a persistent HTTPS webhook inbox at `https://replay.specforge.dev/in/<id>` (25 events free, 2,500 Pro `$19/mo`, 25,000 Team `$39/mo`).
6. **`list_captured_webhooks`** — Inspect captured payloads, headers, detected providers, and HMAC verification verdicts inside an inbox.
7. **`replay_captured_webhook`** — Replay a captured webhook with original headers and raw bytes to a public HTTPS staging endpoint (SSRF-hardened).
8. **`audit_mcp_server`** — Inspect a live remote HTTPS MCP server (`url`, SSRF-hardened) for CORS headers, `/.well-known/mcp/server-card.json` discovery, `initialize` (`2025-03-26`) and `tools/list` health, latency, deterministic token-bloat grading (`LEAN` / `MODERATE` / `BLOATED` via `Math.ceil(chars / 4)`), per-tool metadata vs schema token breakdown, top offenders, slimmed schema preview, **`cache_determinism`** (`deterministic_tool_order`, `estimated_cost_per_100_turns_usd`, `badge_url`, `badge_markdown`), and a deterministic `0–100` score (`A`–`F`).
9. **`diff_mcp_tools`** — Diff two MCP `tools/list` snapshots (`baseTools`, `candidateTools` — arrays, `{ tools: [...] }` objects, or JSON strings) to detect breaking changes (`TOOL_REMOVED`, `REQUIRED_PARAM_ADDED`, `PARAM_REMOVED`, `PARAM_TYPE_CHANGED`, `ENUM_VALUE_REMOVED`), non-breaking updates (`TOOL_ADDED`, `OPTIONAL_PARAM_ADDED`, `DESCRIPTION_UPDATED`), token delta, and a copyable Markdown report.
10. **`create_webhook_bin`** — Provision a zero-signup, 24h ephemeral webhook catcher bin (`https://replay.specforge.dev/bin/<id>`) without persisting signing secrets.
11. **`poll_bin_events`** — Poll compact captured events from a webhook bin (`bin_id`, `limit` 1–25, optional `since_id` cursor) with `cf-*` headers stripped and bodies capped for lean agent context.
12. **`mint_signed_test_webhook`** — Generate strictly in-memory (`persisted: false`) signed or chaos test webhooks (`valid`, `invalid_signature`, `expired_timestamp`, `duplicate_event_id`, `malformed_json`) + copyable `curl` for `polar`, `lemon_squeezy`, `stripe`, `github`, or `shopify`.

## Recommended Agent Workflows

### 1. Pre-PR Contract Check
Before opening a PR that modifies API routes or OpenAPI/Swagger files, call `diff_openapi_specs` with `format: "markdown"` comparing `main` vs. the edited spec, and paste the breaking-change table into your PR summary.

### 2. End-to-End Webhook Handler Testing
Never guess HMAC signatures in LLM output. Call `sign_webhook_headers` with your exact raw JSON body and test secret, POST those exact headers + bytes to your local or staging webhook route, and assert both valid (`200`) and tampered (`401`) cases.

### 3. Live Staging Webhook Debugging
Call `create_replay_inbox` with an optional `signingSecret`, point Polar/Stripe/GitHub/Lemon Squeezy at the returned `ingestUrl`, inspect incoming headers and signature verdicts with `list_captured_webhooks`, and replay events to staging with `replay_captured_webhook`.

### 4. Pre-Release MCP Server Audit & Tool Schema Diff
Before shipping changes to an MCP server, call `audit_mcp_server` against its public HTTPS endpoint to catch missing discovery cards, CORS issues, or bloated tool definitions (`> 800` estimated tokens). Then call `diff_mcp_tools` comparing the previous and candidate `tools/list` JSON to verify zero unintended breaking changes and check the token delta (or run it locally in your browser at `https://specforge.dev/tools/mcp-inspector`).
