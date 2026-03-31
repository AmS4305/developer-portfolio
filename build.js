#!/usr/bin/env node
/**
 * build.js — Simple minification script for the developer portfolio.
 *
 * Usage:
 *   node build.js
 *
 * What it does:
 *   1. Reads each CSS file from css/ and writes a minified .min.css version.
 *   2. Reads each JS file from js/ and writes a minified .min.js version.
 *   3. Copies index.html → dist/index.html, rewriting asset references to
 *      point at the minified files.
 *   4. Copies assets/ and data/ into dist/ unchanged.
 *
 * No external dependencies — uses only Node.js built-ins.
 */

const fs   = require('fs');
const path = require('path');

// ─── Helpers ────────────────────────────────────────────────────────────────

function ensureDir(dir) {
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
}

function copyDirSync(src, dest) {
  ensureDir(dest);
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const srcPath  = path.join(src,  entry.name);
    const destPath = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      copyDirSync(srcPath, destPath);
    } else {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

// ─── CSS Minifier ────────────────────────────────────────────────────────────
// Strips comments, collapses whitespace, removes unnecessary characters.

function minifyCSS(src) {
  return src
    // Remove /* ... */ comments (including multi-line)
    .replace(/\/\*[\s\S]*?\*\//g, '')
    // Collapse whitespace (spaces, tabs, newlines) to a single space
    .replace(/\s+/g, ' ')
    // Remove spaces around structural characters
    .replace(/\s*([{}:;,>~+])\s*/g, '$1')
    // Remove trailing semicolons before closing braces
    .replace(/;}/g, '}')
    // Remove leading/trailing whitespace
    .trim();
}

// ─── JS Minifier ─────────────────────────────────────────────────────────────
// Conservative minifier: removes single-line and multi-line comments,
// collapses whitespace, and trims the result.
// Does NOT mangle variable names (safe for vanilla JS without a bundler).

function minifyJS(src) {
  // Remove single-line comments (// ...) — careful not to strip URLs (http://)
  let out = src.replace(/(?<![:/])\/\/[^\n]*/g, '');
  // Remove multi-line comments (/* ... */)
  out = out.replace(/\/\*[\s\S]*?\*\//g, '');
  // Collapse runs of whitespace (preserve single spaces between tokens)
  out = out.replace(/[ \t]+/g, ' ');
  // Remove spaces around operators and punctuation where safe
  out = out.replace(/ *([\n;,{}()\[\]=+\-*/<>!&|?:]) */g, '$1');
  // Collapse multiple newlines into one
  out = out.replace(/\n+/g, '\n');
  // Remove blank lines
  out = out.replace(/^\s*\n/gm, '');
  return out.trim();
}

// ─── Main ────────────────────────────────────────────────────────────────────

const ROOT = __dirname;
const DIST = path.join(ROOT, 'dist');

console.log('🔨  Building portfolio into dist/...\n');

ensureDir(DIST);
ensureDir(path.join(DIST, 'css'));
ensureDir(path.join(DIST, 'js'));

// 1. Minify CSS files
const cssFiles = ['variables.css', 'styles.css', 'animations.css', 'responsive.css'];
for (const file of cssFiles) {
  const src  = path.join(ROOT, 'css', file);
  const dest = path.join(DIST, 'css', file.replace('.css', '.min.css'));
  const raw  = fs.readFileSync(src, 'utf8');
  const min  = minifyCSS(raw);
  fs.writeFileSync(dest, min, 'utf8');
  const saved = (((raw.length - min.length) / raw.length) * 100).toFixed(1);
  console.log(`  CSS  ${file.padEnd(20)} → ${path.basename(dest)}  (${saved}% smaller)`);
}

// 2. Minify JS files
const jsFiles = ['navigation.js', 'animations.js', 'projects.js', 'main.js'];
for (const file of jsFiles) {
  const src  = path.join(ROOT, 'js', file);
  const dest = path.join(DIST, 'js', file.replace('.js', '.min.js'));
  const raw  = fs.readFileSync(src, 'utf8');
  const min  = minifyJS(raw);
  fs.writeFileSync(dest, min, 'utf8');
  const saved = (((raw.length - min.length) / raw.length) * 100).toFixed(1);
  console.log(`  JS   ${file.padEnd(20)} → ${path.basename(dest)}  (${saved}% smaller)`);
}

// 3. Copy and rewrite index.html
let html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');

// Rewrite CSS links
html = html
  .replace('href="css/variables.css"',  'href="css/variables.min.css"')
  .replace('href="css/styles.css"',     'href="css/styles.min.css"')
  .replace('href="css/animations.css"', 'href="css/animations.min.css"')
  .replace('href="css/responsive.css"', 'href="css/responsive.min.css"');

// Rewrite JS scripts
html = html
  .replace('src="js/navigation.js"', 'src="js/navigation.min.js"')
  .replace('src="js/animations.js"', 'src="js/animations.min.js"')
  .replace('src="js/projects.js"',   'src="js/projects.min.js"')
  .replace('src="js/main.js"',       'src="js/main.min.js"');

// Add a build comment at the top
html = `<!-- Built with build.js — ${new Date().toISOString()} -->\n` + html;

fs.writeFileSync(path.join(DIST, 'index.html'), html, 'utf8');
console.log('\n  HTML index.html → dist/index.html  (asset refs updated)');

// 4. Copy assets and data unchanged
copyDirSync(path.join(ROOT, 'assets'), path.join(DIST, 'assets'));
console.log('  Copied assets/ → dist/assets/');

copyDirSync(path.join(ROOT, 'data'), path.join(DIST, 'data'));
console.log('  Copied data/   → dist/data/');

console.log('\n✅  Build complete! Deploy the contents of dist/ to your host.\n');
