import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import esbuild from 'esbuild';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');

fs.mkdirSync(distDir, { recursive: true });

// 1. Bundle Three.js + addons into an inline IIFE
const result = esbuild.buildSync({
  entryPoints: [path.join(rootDir, 'src', 'entry.js')],
  bundle: true,
  minify: true,
  format: 'iife',
  write: false,
  target: ['es2020']
});

const bundleJs = result.outputFiles[0].text.replace(/<\/script/gi, '<\\/script');

// 2. Inject inline bundle into template.html -> dist/index.html
const marker = '/* __INLINE_THREE_BUNDLE__ */';
const template = fs.readFileSync(path.join(rootDir, 'src', 'template.html'), 'utf8');
if (!template.includes(marker)) {
  throw new Error('Bundle marker not found in src/template.html');
}
const html = template.replace(marker, () => bundleJs);

// 3. Syntax & security self-check
const scripts = [...html.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/gi)];
scripts.forEach((m) => new Function(m[1]));

const extUrls = [...html.matchAll(/https?:\/\/[^\s"'<>]+/g)]
  .map((m) => m[0])
  .filter((u) => !u.includes('w3.org'));
if (extUrls.length > 0) {
  throw new Error(`Unexpected external URLs in build: ${extUrls.join(', ')}`);
}

const outPath = path.join(distDir, 'index.html');
fs.writeFileSync(outPath, html, 'utf8');
console.log(`Built ${outPath} (${(html.length / 1024).toFixed(1)} KB, 0 external URLs)`);
