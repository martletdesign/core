import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
const pkg = JSON.parse(await readFile('package.json','utf8'));
const source = JSON.parse(await readFile('source.json','utf8'));
const license = (await readFile('LICENSE','utf8')).trimEnd();

test('every shipped CSS and JavaScript asset retains the full MIT notice and release identity', async () => {
  const files = (await readdir('dist')).filter(name => /\.(?:css|js|cjs|d\.ts)$/.test(name));
  assert.ok(files.length > 20);
  for (const name of files) {
    const body = await readFile('dist/' + name,'utf8');
    const notice = body.match(/\/\*! ([\s\S]*?)\*\//)?.[1];
    assert.ok(notice, name);
    assert.ok(notice.startsWith(pkg.name + ' v' + pkg.version + '\n'), name);
    assert.ok(notice.includes('SPDX-License-Identifier: MIT'), name);
    assert.ok(notice.includes(license.split('\n').map(line => ' *' + (line ? ' ' + line : '')).join('\n')), name);
    assert.equal(body.split('SPDX-FileCopyrightText:').length, 2, name);
    if (name.endsWith('.css')) {
      assert.ok(body.includes('--' + source.family + '-design-system: ' + JSON.stringify(source.label) + ';'), name);
      assert.ok(body.includes('--' + source.family + '-version: ' + JSON.stringify(pkg.version) + ';'), name);
      assert.ok(body.includes('--' + source.family + '-license: "MIT";'), name);
    }
  }
});
