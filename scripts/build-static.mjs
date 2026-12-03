import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const root = process.cwd();
const output = join(root, 'dist');
const publicBase = (process.env.RENFORT_PUBLIC_URL || 'https://renfort-studio.pages.dev').replace(/\/+$/, '') + '/';
const buildSha = process.env.CF_PAGES_COMMIT_SHA || process.env.GITHUB_SHA || 'local-build';

const pages = [
  'index.html',
  'demo-menuiserie',
  'demo-peinture',
  'demo-charpente'
];

rmSync(output, { recursive: true, force: true });
mkdirSync(output, { recursive: true });

for (const item of pages) {
  const source = join(root, item);
  if (!existsSync(source)) throw new Error(`Required site source is missing: ${item}`);
  cpSync(source, join(output, item), { recursive: true });
}

function stampHtml(directory) {
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    const file = join(directory, entry.name);
    if (entry.isDirectory()) {
      stampHtml(file);
      continue;
    }
    if (!entry.isFile() || !entry.name.endsWith('.html')) continue;
    let html = readFileSync(file, 'utf8');
    html = html.replaceAll('https://orshypro.github.io/renfort-studio-site/', publicBase);
    html = html.replaceAll('/renfort-studio-site/', '/');
    if (!/<meta name="build-sha"/i.test(html)) {
      if (!/<head(?:\\s[^>]*)?>/i.test(html)) throw new Error(`Missing head element: ${file}`);
      html = html.replace(/<head((?:\\s[^>]*)?)>/i, `<head$1>\\n<meta name="build-sha" content="${buildSha}">`);
    }
    writeFileSync(file, html);
  }
}

stampHtml(output);
for (const item of pages) {
  const target = join(output, item);
  const htmlFile = item === 'index.html' ? target : join(target, 'index.html');
  if (!existsSync(htmlFile)) throw new Error(`Build output is missing: ${htmlFile}`);
}
console.log(`Built Renfort Studio for ${publicBase} (commit ${buildSha})`);
