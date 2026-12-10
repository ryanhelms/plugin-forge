import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { addSite, initPlugin } from '../lib/scaffold.mjs';
import { bumpVersion, computeNextVersion, readVersionState } from '../lib/version.mjs';
import { auditPlugin, deployPlan } from '../lib/audit.mjs';
import { handleJsonRpcMessage } from '../lib/mcp.mjs';

function makeTmpDir(prefix) {
  return fs.mkdtempSync(path.join(os.tmpdir(), prefix));
}

test('computeNextVersion handles patch, minor, major, and explicit semver', () => {
  assert.equal(computeNextVersion('0.1.0', 'patch'), '0.1.1');
  assert.equal(computeNextVersion('0.1.0', 'minor'), '0.2.0');
  assert.equal(computeNextVersion('0.1.0', 'major'), '1.0.0');
  assert.equal(computeNextVersion('0.1.0', '2.5.3'), '2.5.3');
});

test('initPlugin scaffolds multi-harness manifests, site/, workflows, and rulebook config', () => {
  const dir = makeTmpDir('plugin-forge-init-');
  try {
    const res = initPlugin({
      targetDir: dir,
      name: 'demo-tool',
      description: 'Demo plugin for automated tests.',
      customDomain: 'demo-tool.helms.ai',
      withSite: true,
      withRulebook: true,
    });
    assert.equal(res.ok, true);
    assert.equal(res.name, 'demo-tool');
    assert.ok(fs.existsSync(path.join(dir, '.claude-plugin', 'plugin.json')));
    assert.ok(fs.existsSync(path.join(dir, '.codex-plugin', 'plugin.json')));
    assert.ok(fs.existsSync(path.join(dir, '.antigravity-plugin', 'plugin.json')));
    assert.ok(fs.existsSync(path.join(dir, 'vendor.json')));
    assert.ok(fs.existsSync(path.join(dir, 'site', 'plugin.site.json')));
    assert.ok(fs.existsSync(path.join(dir, 'site', 'wrangler.jsonc')));
    assert.ok(fs.existsSync(path.join(dir, 'site', '.npmrc')));
    assert.ok(fs.existsSync(path.join(dir, '.github', 'workflows', 'release.yml')));
    assert.ok(fs.existsSync(path.join(dir, '.github', 'workflows', 'sync-ryanhelms-deps.yml')));
    assert.ok(fs.existsSync(path.join(dir, '.rules', 'config.json')));

    const wrangler = fs.readFileSync(path.join(dir, 'site', 'wrangler.jsonc'), 'utf8');
    assert.ok(wrangler.includes('demo-tool.helms.ai'));
    assert.ok(!/"account_id"\s*:/.test(wrangler));

    const audit = auditPlugin({ repoDir: dir, runValidate: false });
    assert.equal(audit.ok, true, `Unexpected audit errors: ${audit.errors.join('; ')}`);
    assert.equal(audit.hasSite, true);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test('bumpVersion updates all plugin and site manifests in lockstep and records release note', () => {
  const dir = makeTmpDir('plugin-forge-bump-');
  try {
    initPlugin({ targetDir: dir, name: 'bump-demo', withSite: true, withRulebook: false });
    const bumped = bumpVersion({
      repoDir: dir,
      bump: 'minor',
      releaseNote: 'Add Cloudflare versioned site support.',
    });
    assert.equal(bumped.ok, true);
    assert.equal(bumped.from, '0.1.0');
    assert.equal(bumped.to, '0.2.0');
    assert.equal(bumped.updated.length, 6);

    const state = readVersionState(dir);
    assert.equal(state.inSync, true);
    assert.equal(state.primaryVersion, '0.2.0');

    const siteCfg = JSON.parse(fs.readFileSync(path.join(dir, 'site', 'plugin.site.json'), 'utf8'));
    assert.equal(siteCfg.releases[0].version, '0.2.0');
    assert.equal(siteCfg.releases[0].summary, 'Add Cloudflare versioned site support.');
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test('auditPlugin flags version drift and hardcoded Cloudflare account_id', () => {
  const dir = makeTmpDir('plugin-forge-audit-');
  try {
    initPlugin({ targetDir: dir, name: 'bad-demo', withSite: true, withRulebook: false });
    const pkgPath = path.join(dir, 'site', 'package.json');
    const pkg = JSON.parse(fs.readFileSync(pkgPath, 'utf8'));
    pkg.version = '9.9.9';
    fs.writeFileSync(pkgPath, JSON.stringify(pkg, null, 2));

    const wranglerPath = path.join(dir, 'site', 'wrangler.jsonc');
    fs.writeFileSync(wranglerPath, '{"name":"bad","account_id":"12345"}\n');

    const audit = auditPlugin({ repoDir: dir, runValidate: false });
    assert.equal(audit.ok, false);
    assert.ok(audit.errors.some((e) => e.includes('Manifest versions disagree')));
    assert.ok(audit.errors.some((e) => e.includes('hardcodes account_id')));
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test('addSite discovers existing skills and MCP server into plugin.site.json', () => {
  const dir = makeTmpDir('plugin-forge-site-');
  try {
    initPlugin({ targetDir: dir, name: 'existing-demo', withSite: false, withRulebook: false });
    fs.writeFileSync(path.join(dir, '.mcp.json'), JSON.stringify({ mcpServers: { 'existing-demo': {} } }));
    const res = addSite({ repoDir: dir, withRulebook: false });
    assert.equal(res.ok, true);
    const siteCfg = JSON.parse(fs.readFileSync(path.join(dir, 'site', 'plugin.site.json'), 'utf8'));
    assert.ok(siteCfg.capabilities.some((c) => c.kind === 'skill' && c.name === 'existing-demo'));
    assert.ok(siteCfg.capabilities.some((c) => c.kind === 'mcp' && c.name === 'existing-demo'));
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test('MCP JSON-RPC handler supports initialize, tools/list, and forge_deploy_plan', () => {
  const initRes = handleJsonRpcMessage({ jsonrpc: '2.0', id: 1, method: 'initialize', params: {} });
  assert.equal(initRes.result.serverInfo.name, 'plugin-forge');

  const listRes = handleJsonRpcMessage({ jsonrpc: '2.0', id: 2, method: 'tools/list' });
  assert.equal(listRes.result.tools.length, 7);

  const plan = deployPlan({ repoDir: process.cwd() });
  assert.equal(plan.plugin, 'plugin-forge');
});
