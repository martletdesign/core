import { readFile, readdir, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';

const pkg = JSON.parse(await readFile(new URL('../package.json', import.meta.url), 'utf8'));
const source = JSON.parse(await readFile(new URL('../source.json', import.meta.url), 'utf8'));
const license = (await readFile(new URL('../LICENSE', import.meta.url), 'utf8')).trimEnd();
const copyright = license.match(/^Copyright \(c\) (.+)$/m)?.[1];
if (!copyright || pkg.license !== 'MIT' || pkg.version !== source.version) throw new Error('Invalid design-system license or release identity');

export const banner = '/*! ' + pkg.name + ' v' + pkg.version + '\n * SPDX-FileCopyrightText: ' + copyright + '\n * SPDX-License-Identifier: MIT\n *\n' + license.split('\n').map(line => ' *' + (line ? ' ' + line : '')).join('\n') + '\n */\n';
export const marker = '\n:where(html) {\n  --' + source.family + '-design-system: ' + JSON.stringify(source.label) + ';\n  --' + source.family + '-version: ' + JSON.stringify(pkg.version) + ';\n  --' + source.family + '-license: "MIT";\n}\n';

export function stampAsset(path, body) {
  // Preserve an initial CSS @charset directive and keep all imports before rules.
  const charset = path.endsWith('.css') ? body.match(/^@charset\s+["'][^"']+["'];(?:\r?\n)?/i)?.[0] ?? '' : '';
  const rest = body.slice(charset.length);
  return charset + banner + rest + (path.endsWith('.css') ? marker : '');
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const dist = new URL('../dist/', import.meta.url);
  for (const name of await readdir(dist)) {
    if (!/\.(?:css|js|cjs|d\.ts)$/.test(name)) continue;
    const file = new URL(name, dist);
    await writeFile(file, stampAsset(name, await readFile(file, 'utf8')));
  }
}
