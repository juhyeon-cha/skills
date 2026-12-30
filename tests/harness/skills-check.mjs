import assert from 'node:assert/strict';
import {readFileSync, readdirSync} from 'node:fs';

const read = file => readFileSync(file, 'utf8');
const root = 'plugins/harness';
const skills = ['develop', 'verify-code', 'verify-implement'];
assert.deepEqual(readdirSync(root).sort(), ['.claude-plugin', '.codex-plugin', 'CHANGELOG.md', 'skills']);
assert.deepEqual(readdirSync(root + '/skills').sort(), skills);
for (const name of skills) {
  const body = read(root + '/skills/' + name + '/SKILL.md');
  assert.match(body, new RegExp('^---\\r?\\nname: ' + name + '\\r?\\ndescription: .+\\r?\\n---'));
  assert.ok(read('README.md').includes('/harness:' + name));
  assert.doesNotMatch(body, /ledger|\.harness\.json|CLAUDE_PLUGIN_ROOT|harness:setup/);
}
for (const host of ['claude', 'codex']) {
  const manifest = JSON.parse(read(root + '/.' + host + '-plugin/plugin.json'));
  assert.equal(manifest.hooks, undefined);
  assert.equal(manifest.agents, undefined);
}
const toolkit = 'plugins/toolkit';
const paths = JSON.parse(read(toolkit + '/.claude-plugin/plugin.json')).skills;
assert.deepEqual(paths.slice().sort(), readdirSync(toolkit + '/skills').sort().map(s => './skills/' + s));
for (const path of paths) assert.ok(read(toolkit + '/' + path + '/SKILL.md').trim());
console.log('PASS: harness and toolkit skill inventories');

const develop = read(root + '/skills/develop/SKILL.md');
for (const file of ['../verify-code/SKILL.md', '../verify-implement/SKILL.md', 'references/development-tools.md']) {
  assert.ok(develop.includes('(' + file + ')'), 'Missing development step: ' + file);
  assert.ok(read(root + '/skills/develop/' + file).trim());
}
const tools = read(root + '/skills/develop/references/development-tools.md');
for (const name of ['visual-comparison', 'prototype']) {
  assert.ok(paths.includes('./skills/' + name));
  assert.ok(tools.includes('toolkit:' + name));
  assert.ok(read('README.md').includes('/toolkit:' + name));
  const body = read(toolkit + '/skills/' + name + '/SKILL.md');
  assert.ok(body.replaceAll('\r\n', '\n').startsWith('---\nname: ' + name + '\ndescription: '));
}
console.log('PASS: development references and optional toolkit skills');
