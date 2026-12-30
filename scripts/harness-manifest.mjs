import {readFileSync, writeFileSync} from 'node:fs';
import {join} from 'node:path';

const [action, root = 'plugins/harness'] = process.argv.slice(2);
const manifest = JSON.parse(readFileSync(join(root, '.claude-plugin/plugin.json'), 'utf8'));
const target = join(root, '.codex-plugin/plugin.json');
const expected = JSON.stringify({
  ...manifest,
  interface: {
    displayName: manifest.name,
    shortDescription: manifest.description,
    longDescription: manifest.description,
    developerName: manifest.author.name,
    category: 'Productivity',
    capabilities: ['Write'],
    defaultPrompt: [],
  },
}, null, 2) + '\n';

if (action === 'generate') writeFileSync(target, expected);
else if (action !== 'check') throw new Error('Expected generate or check');
if (readFileSync(target, 'utf8') !== expected) throw new Error('Codex manifest out of sync');
