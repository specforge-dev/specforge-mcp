import test from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import { spawn } from 'node:child_process';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

test('server.json and SKILL.md metadata are valid and consistent', async () => {
  const pkg = JSON.parse(await readFile(path.join(rootDir, 'package.json'), 'utf8'));
  const serverRaw = await readFile(path.join(rootDir, 'server.json'));
  assert.notEqual(serverRaw[0], 0xef, 'server.json must not have a UTF-8 BOM');
  const server = JSON.parse(serverRaw.toString('utf8'));
  const skill = await readFile(path.join(rootDir, 'SKILL.md'), 'utf8');
  const nestedSkill = await readFile(path.join(rootDir, 'skills/specforge-mcp/SKILL.md'), 'utf8');
  const readme = await readFile(path.join(rootDir, 'README.md'), 'utf8');

  assert.equal(pkg.name, 'specforge-mcp');
  assert.equal(pkg.version, '1.3.0');
  assert.equal(server.version, '1.3.0');
  assert.equal(pkg.version, server.version);
  assert.equal(pkg.license, 'MIT');
  assert.equal(server.name, 'io.github.specforge-dev/specforge-mcp');
  assert.equal(server.repository.id, '1507465587');
  assert.ok(server.description.length <= 100, `server.json description exceeds 100 chars (${server.description.length})`);
  assert.equal(server.remotes[0].type, 'streamable-http');
  assert.equal(server.remotes[0].url, 'https://replay.specforge.dev/mcp');
  assert.equal(skill, nestedSkill, 'SKILL.md and skills/specforge-mcp/SKILL.md must stay in sync');
  assert.match(skill, /diff_openapi_specs/);
  assert.match(skill, /sign_webhook_headers/);
  assert.match(skill, /replay_captured_webhook/);
  assert.match(skill, /audit_mcp_server/);
  assert.match(skill, /diff_mcp_tools/);
  assert.match(skill, /create_webhook_bin/);
  assert.match(skill, /poll_bin_events/);
  assert.match(skill, /mint_signed_test_webhook/);
  assert.match(skill, /Available Tools \(12\)/);
  assert.match(skill, /https:\/\/specforge\.dev\/tools\/mcp-inspector/);
  assert.match(readme, /audit_mcp_server/);
  assert.match(readme, /diff_mcp_tools/);
  assert.match(readme, /create_webhook_bin/);
  assert.match(readme, /poll_bin_events/);
  assert.match(readme, /mint_signed_test_webhook/);
  assert.match(readme, /https:\/\/specforge\.dev\/tools\/mcp-inspector/);
  assert.match(skill, /LEAN/);
  assert.match(readme, /LEAN/);
});

test('stdio bridge forwards JSON-RPC requests to SPECFORGE_MCP_URL and handles notifications', async () => {
  const received = [];
  const server = http.createServer(async (req, res) => {
    const chunks = [];
    for await (const c of req) chunks.push(c);
    const body = JSON.parse(Buffer.concat(chunks).toString('utf8'));
    received.push(body);
    if (body.method === 'notifications/initialized') {
      res.writeHead(202);
      res.end();
      return;
    }
    res.writeHead(200, { 'content-type': 'application/json' });
    res.end(JSON.stringify({ jsonrpc: '2.0', id: body.id, result: { ok: true, method: body.method } }));
  });

  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const { port } = server.address();

  const child = spawn(process.execPath, [path.join(rootDir, 'bin/specforge-mcp.mjs')], {
    env: { ...process.env, SPECFORGE_MCP_URL: `http://127.0.0.1:${port}/mcp` },
    stdio: ['pipe', 'pipe', 'pipe']
  });

  let stdout = '';
  child.stdout.on('data', (chunk) => {
    stdout += chunk.toString('utf8');
  });

  child.stdin.write(JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'initialize' }) + '\n');
  child.stdin.write(JSON.stringify({ jsonrpc: '2.0', method: 'notifications/initialized' }) + '\n');
  child.stdin.write(JSON.stringify({ jsonrpc: '2.0', id: 2, method: 'ping' }) + '\n');
  child.stdin.end();

  await new Promise((resolve) => child.on('close', resolve));
  await new Promise((resolve) => server.close(resolve));

  const lines = stdout
    .trim()
    .split('\n')
    .filter(Boolean)
    .map((l) => JSON.parse(l));

  assert.equal(lines.length, 2);
  assert.equal(lines[0].id, 1);
  assert.equal(lines[0].result.method, 'initialize');
  assert.equal(lines[1].id, 2);
  assert.equal(lines[1].result.method, 'ping');
  assert.equal(received.length, 3);
});
