#!/usr/bin/env node
import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { join, resolve } from 'node:path';

const roots = ['src/content/courses/sap', 'src/content/courses/snowflake'];
const sourceRoot = resolve('docs/diagrams');
const galleryPath = resolve(sourceRoot, 'index.html');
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
  const content = readFileSync(path, 'utf8');
  for (const match of content.matchAll(/!\[[^\]]*\]\((\/diagrams\/[a-z0-9-]+\.svg)\)/g)) {
    const asset = match[1].slice(1);
    const usedBy = refs.get(asset) ?? [];
    usedBy.push(path);
    refs.set(asset, usedBy);
  }
}
if (!existsSync(galleryPath)) errors.push('Missing Diagram Design HTML source gallery: docs/diagrams/index.html');
const gallery = existsSync(galleryPath) ? readFileSync(galleryPath, 'utf8') : '';
for (const [asset, usedBy] of refs) {
  const svgPath = resolve('public', asset);
  const id = asset.split('/').at(-1).replace(/\.svg$/, '');
  const htmlPath = resolve(sourceRoot, id + '.html');
  if (!existsSync(svgPath)) { errors.push(`Missing SVG asset: /${asset}`); continue; }
  const svg = readFileSync(svgPath, 'utf8');
  if (!/^<svg\b/.test(svg.trim()) || !/viewBox="0 0 \d+ \d+"/.test(svg)) errors.push(`Invalid SVG root or viewBox: /${asset}`);
  if (!svg.includes('<title') || !svg.includes('<desc') || !svg.includes('aria-labelledby=')) errors.push(`Missing accessible title/description: /${asset}`);
  if (svg.includes('<script') || svg.includes('foreignObject') || svg.includes('@import') || svg.includes('href="http') || svg.includes("href='http") || svg.includes('src="http') || svg.includes("src='http")) errors.push(`SVG must be self-contained and inert: /${asset}`);
  if (!svg.includes('#f5f5f5') || !svg.includes('#2d3142') || !svg.includes('#bf4520')) errors.push(`Diagram Design palette mismatch: /${asset}`);
  for (const line of svg.matchAll(/<line\b[^>]*x1="([^"]+)"[^>]*y1="([^"]+)"[^>]*x2="([^"]+)"[^>]*y2="([^"]+)"/g)) {
    if (line[1] !== line[3] && line[2] !== line[4]) errors.push(`Diagonal line connector violates Diagram Design geometry: /${asset}`);
  }
  if (!existsSync(htmlPath)) errors.push(`Missing self-contained HTML source: docs/diagrams/${id}.html`);
  else {
    const html = readFileSync(htmlPath, 'utf8');
    if (!html.includes(svg)) errors.push(`HTML source does not contain the exact SVG export: ${id}`);
    if (!html.includes('min-width:960px') || !html.includes('overflow-x:auto')) errors.push(`HTML source must preserve doc-inline width and horizontal scrolling: ${id}`);
  }
  if (!gallery.includes(`id="${id}"`) || !gallery.includes(svg)) errors.push(`HTML source gallery is missing or stale for diagram: ${id}`);
  if (usedBy.length !== 1) errors.push(`Diagram /${asset} should be used by one focused lesson; found ${usedBy.length}`);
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
console.log(`Diagram audit passed: ${refs.size} curated SVGs; SAP ${sap}, Snowflake ${snowflake}; each diagram has a matching HTML source and gallery entry.`);
