#!/usr/bin/env node
import readline from 'node:readline';

const MCP_URL = process.env.SPECFORGE_MCP_URL || 'https://replay.specforge.dev/mcp';

const rl = readline.createInterface({
  input: process.stdin,
  crlfDelay: Infinity
});

rl.on('line', async (line) => {
  const trimmed = line.trim();
  if (!trimmed) return;

  let parsed = null;
  try {
    parsed = JSON.parse(trimmed);
  } catch {
    process.stdout.write(
      JSON.stringify({
        jsonrpc: '2.0',
        id: null,
        error: { code: -32700, message: 'Parse error: invalid JSON on stdin' }
      }) + '\n'
    );
    return;
  }

  try {
    const res = await fetch(MCP_URL, {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        accept: 'application/json, text/event-stream'
      },
      body: JSON.stringify(parsed)
    });

    if (res.status === 202 || parsed?.method === 'notifications/initialized') {
      return;
    }

    const text = await res.text();
    if (!text.trim()) return;
    const oneLine = JSON.stringify(JSON.parse(text));
    process.stdout.write(oneLine + '\n');
  } catch (err) {
    const id = parsed && Object.prototype.hasOwnProperty.call(parsed, 'id') ? parsed.id : null;
    const msg = err instanceof Error ? err.message : String(err);
    process.stdout.write(
      JSON.stringify({
        jsonrpc: '2.0',
        id,
        error: { code: -32603, message: `SpecForge MCP bridge error: ${msg}` }
      }) + '\n'
    );
  }
});
