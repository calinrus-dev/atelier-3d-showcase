import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile, stat} from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const pages = 'https://calinrus-dev.github.io/atelier-3d-showcase/';
const repository = 'https://github.com/calinrus-dev/atelier-3d-showcase';
const assets = ['Atelier-3D-1.3.0-Windows-x64-setup.exe', 'SHA256SUMS.txt', 'atelier-agent.exe', 'atelier-agent.cdx.json'];

for (const [file, language, route] of [['index.html','en',''], ['es/index.html','es','es/']]) {
  test(language + ' landing page identifies each release and its own canonical URL', async () => {
    const html = await readFile(path.join(root, file), 'utf8');
    assert.ok(html.includes('<html lang="' + language + '">'));
    assert.ok(html.includes('rel="canonical" href="' + pages + route + '"'));
    for (const [other, suffix] of [['en',''],['es','es/'],['x-default','']]) {
      assert.ok(html.includes('hreflang="' + other + '" href="' + pages + suffix + '"'));
    }
    for (const name of assets) assert.ok(html.includes(repository + '/releases/download/v1.3.0/' + name), name);
    for (const tag of ['v1.0.0','v1.3.0']) assert.ok(html.includes(repository + '/releases/tag/' + tag), tag);
    assert.ok(html.includes('0.05305') || html.includes('0,05305'));
    assert.match(html, /experimental/i);
  });
}

test('all local page links, fragments and images resolve under the GitHub Pages project path', async () => {
  for (const route of ['', 'es/', 'demo/']) {
    const html = await readFile(path.join(root, route, 'index.html'), 'utf8');
    const localRefs = [...html.matchAll(/\b(?:src|href)="([^"]+)"/g)].map((match) => match[1]);
    for (const ref of localRefs) {
      const url = new URL(ref, pages + route);
      if (url.origin !== new URL(pages).origin) continue;
      assert.ok(url.href.startsWith(pages), ref);
      const relative = url.pathname.slice(new URL(pages).pathname.length);
      const target = path.join(root, relative, url.pathname.endsWith('/') ? 'index.html' : '');
      assert.ok((await stat(target)).isFile(), url.href);
      if (url.hash) assert.ok((await readFile(target,'utf8')).includes('id="' + url.hash.slice(1) + '"'), url.href);
    }
    for (const image of html.matchAll(/<img\b[^>]*>/g)) {
      assert.match(image[0], /alt="[^"]+"/);
      assert.match(image[0], /width="\d+"/);
      assert.match(image[0], /height="\d+"/);
    }
  }
});
