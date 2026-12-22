---
name: specforge-mcp
description: Use SpecForge MCP tools for deterministic OpenAPI breaking-change diffs, schema-valid mock JSON generation, Polar/Stripe/GitHub/Lemon Squeezy HMAC signing and verification, and live HTTPS webhook capture & replay.
---

# SpecForge MCP Skill

Connect any MCP-capable coding agent (Cursor, Claude Code, Windsurf, VS Code, Antigravity) to:

- **Remote Streamable HTTP:** `https://replay.specforge.dev/mcp`
- **Discovery Card:** `https://replay.specforge.dev/.well-known/mcp/server-card.json`
- **Zero-dep stdio bridge:** `npx -y specforge-mcp`

## Available Tools (7)

1. **`diff_openapi_specs`** — Compare two OpenAPI 3.x, Swagger 2.0, or JSON Schema strings (`baseSpec`, `candidateSpec`, optional `format: "json" | "markdown"`) to catch breaking changes before opening a PR.
2. **`generate_deterministic_mock`** — Generate deterministic, schema-valid JSON mocks from an OpenAPI/Swagger spec (pass `path` + `method` + optional `statusCode`) or raw JSON Schema.
3. **`sign_webhook_headers`** — Compute real cryptographic HMAC-SHA256 headers for `polar` (`whsec_...` base64), `stripe`, `github`, or `lemonsqueezy` over exact raw UTF-8 request bytes.
4. **`verify_webhook_hmac`** — Verify incoming webhook headers against exact raw UTF-8 bytes with constant-time comparison and configurable `toleranceSeconds` (default `300`).
5. **`create_replay_inbox`** — Provision a live HTTPS webhook inbox at `https://replay.specforge.dev/in/<id>` (25 events free, 2,500 Pro `$19/mo`, 25,000 Team `$39/mo`).
6. **`list_captured_webhooks`** — Inspect captured payloads, headers, detected providers, and HMAC verification verdicts inside an inbox.
7. **`replay_captured_webhook`** — Replay a captured webhook with original headers and raw bytes to a public HTTPS staging endpoint (SSRF-hardened).

## Recommended Agent Workflows

### 1. Pre-PR Contract Check
Before opening a PR that modifies API routes or OpenAPI/Swagger files, call `diff_openapi_specs` with `format: "markdown"` comparing `main` vs. the edited spec, and paste the breaking-change table into your PR summary.

### 2. End-to-End Webhook Handler Testing
Never guess HMAC signatures in LLM output. Call `sign_webhook_headers` with your exact raw JSON body and test secret, POST those exact headers + bytes to your local or staging webhook route, and assert both valid (`200`) and tampered (`401`) cases.

### 3. Live Staging Webhook Debugging
Call `create_replay_inbox` with an optional `signingSecret`, point Polar/Stripe/GitHub/Lemon Squeezy at the returned `ingestUrl`, inspect incoming headers and signature verdicts with `list_captured_webhooks`, and replay events to staging with `replay_captured_webhook`.
