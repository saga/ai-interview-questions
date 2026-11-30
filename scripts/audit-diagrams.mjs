#!/usr/bin/env node
import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { join, resolve } from 'node:path';

const roots = ['src/content/courses/sap', 'src/content/courses/snowflake'];
const sourcePath = resolve('docs/diagrams/index.html');
const errors = [];
const markdown = [];
function walk(dir) {
  for (const item of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, item.name);
    if (item.isDirectory()) walk(path);
    else if (item.isFile() && path.endsWith('.md')) markdown.push(path);
  }
}
for (const root of roots) {
  if (!existsSync(root)) errors.push(`Missing course directory: ${root}`);
  else walk(root);
}
const refs = new Map();
for (const path of markdown) {
  const text = readFileSync(path, 'utf8');
  for (const match of text.matchAll(/!\[[^\]]*\]\((\/diagrams\/[a-z0-9-]+\.svg)\)/g)) {
    const asset = match[1].slice(1);
    const files = refs.get(asset) ?? [];
    files.push(path);
    refs.set(asset, files);
  }
}
if (!existsSync(sourcePath)) errors.push('Missing Diagram Design HTML source: docs/diagrams/index.html');
const source = existsSync(sourcePath) ? readFileSync(sourcePath, 'utf8') : '';
for (const [asset, usedBy] of refs) {
  const path = resolve('public', asset.slice(1));
  const id = asset.split('/').at(-1).replace(/\.svg$/, '');
  if (!existsSync(path)) { errors.push(`Missing SVG asset: ${asset}`); continue; }
  const svg = readFileSync(path, 'utf8');
  if (!/^<svg\b/.test(svg.trim()) || !/viewBox="0 0 \d+ \d+"/.test(svg)) errors.push(`Invalid SVG root or viewBox: ${asset}`);
  if (!svg.includes('<title') || !svg.includes('<desc') || !svg.includes('aria-labelledby=')) errors.push(`Missing accessible title/description: ${asset}`);
  if (/<script\b|foreignObject|https?:\/\//i.test(svg)) errors.push(`SVG must be self-contained and inert: ${asset}`);
  if (!svg.includes('#f5f5f5') || !svg.includes('#2d3142') || !svg.includes('#bf4520')) errors.push(`Diagram Design palette mismatch: ${asset}`);
  if (!source.includes(`id="${id}"`)) errors.push(`HTML source gallery does not contain diagram ${id}`);
  if (usedBy.length !== 1) errors.push(`Diagram ${asset} should be used by one focused lesson; found ${usedBy.length}`);
}
const sap = [...refs.values()].flat().filter((path) => path.includes('/sap/')).length;
const snowflake = [...refs.values()].flat().filter((path) => path.includes('/snowflake/')).length;
if (sap < 4) errors.push(`SAP diagram coverage is below 4 lessons: ${sap}`);
if (snowflake < 6) errors.push(`Snowflake diagram coverage is below 6 lessons: ${snowflake}`);
if (refs.size !== 10) errors.push(`Expected 10 curated diagrams in this release, found ${refs.size}`);
if (errors.length) {
  console.error('Diagram audit failed:');
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}
console.log(`Diagram audit passed: ${refs.size} curated SVGs; SAP ${sap}, Snowflake ${snowflake}; all assets have source, accessibility metadata and self-contained markup.`);
