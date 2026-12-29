import fs from 'node:fs';
import path from 'node:path';

/**
 * Portable, idempotent Round 4 (CF-24 to CF-28) applicator for src/data/articles.ts.
 * Use this if your local main branch has newer December 2026 articles beyond the
 * 333-article Nov 28 snapshot, so zero newer articles are overwritten or lost.
 *
 * Usage (from repository root):
 *   node apply_round4_dec05.mjs
 */

const articlesPath = path.resolve('src/data/articles.ts');
const patchDataPath = path.resolve('round4_dec05_patch_data.json');

if (!fs.existsSync(articlesPath)) {
  console.error('Missing src/data/articles.ts. Run from the curiosity-engine repository root.');
  process.exit(1);
}
if (!fs.existsSync(patchDataPath)) {
  console.error('Missing round4_dec05_patch_data.json in repository root.');
  process.exit(1);
}

const patchData = JSON.parse(fs.readFileSync(patchDataPath, 'utf8'));
let src = fs.readFileSync(articlesPath, 'utf8');

function locateArticleSpan(text, slug) {
  let idx = text.indexOf(`"${slug}"`);
  if (idx === -1) idx = text.indexOf(`'${slug}'`);
  if (idx === -1) throw new Error(`Slug not found: ${slug}`);
  const start = text.lastIndexOf('{', idx);
  let depth = 0, inStr = null, esc = false;
  for (let i = start; i < text.length; i++) {
    const ch = text[i];
    if (inStr) {
      if (esc) esc = false;
      else if (ch === '\\') esc = true;
      else if (ch === inStr) inStr = null;
    } else {
      if (ch === '"' || ch === "'" || ch === '`') inStr = ch;
      else if (ch === '{') depth++;
      else if (ch === '}') {
        depth--;
        if (depth === 0) return [start, i + 1];
      }
    }
  }
  throw new Error(`Unclosed block for ${slug}`);
}

function replaceField(block, field, newVal) {
  const re = new RegExp(`(${field}:\\s*)(?:"(?:\\\\.|[^"\\\\])*"|'(?:\\\\.|[^'\\\\])*'|\`(?:\\\\.|[^\`\\\\])*\`)`);
  if (!re.test(block)) throw new Error(`Field ${field} not found`);
  return block.replace(re, `$1${JSON.stringify(newVal)}`);
}

function encodeForContent(block, htmlSnippet) {
  const cStart = block.indexOf('content:');
  let qIdx = cStart + 'content:'.length;
  while (/\s/.test(block[qIdx])) qIdx++;
  const qChar = block[qIdx];
  let encoded;
  if (qChar === '"') encoded = htmlSnippet.replace(/\\/g, '\\\\').replace(/"/g, '\\"').replace(/\n/g, '\\n');
  else if (qChar === "'") encoded = htmlSnippet.replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/\n/g, '\\n');
  else encoded = htmlSnippet.replace(/`/g, '\\`');
  return { encoded, qChar, qIdx };
}

function injectBeforeFaqOrEnd(block, htmlSnippet) {
  const { encoded, qChar, qIdx } = encodeForContent(block, htmlSnippet);
  let idx = block.indexOf('<h2>Frequently Asked Questions</h2>');
  if (idx === -1) {
    const m = block.match(/<h2[^>]*>Frequently Asked Questions<\/h2>/i);
    if (m) idx = m.index;
  }
  if (idx !== -1) return block.slice(0, idx) + encoded + block.slice(idx);
  let esc = false;
  for (let i = qIdx + 1; i < block.length; i++) {
    const ch = block[i];
    if (esc) esc = false;
    else if (ch === '\\') esc = true;
    else if (ch === qChar) return block.slice(0, i) + encoded + block.slice(i);
  }
  throw new Error('Could not locate content end');
}

function replaceFirstParagraph(block, newP) {
  const { encoded, qIdx } = encodeForContent(block, newP);
  const sub = block.slice(qIdx);
  const m = sub.match(/<p[^>]*>[\s\S]*?<\/p>/);
  if (!m) throw new Error('First paragraph not found');
  const absS = qIdx + m.index;
  const absE = absS + m[0].length;
  return block.slice(0, absS) + encoded + block.slice(absE);
}

let appliedTargets = 0;
for (const upd of patchData.targets) {
  const [s, e] = locateArticleSpan(src, upd.slug);
  let blk = src.slice(s, e);
  if (blk.includes(upd.metaTitle)) {
    console.log(`[SKIP] ${upd.id} (${upd.slug}) already applied.`);
    continue;
  }
  blk = replaceField(blk, 'metaTitle', upd.metaTitle);
  blk = replaceField(blk, 'metaDescription', upd.metaDescription);
  if (upd.replace_first_p) blk = replaceFirstParagraph(blk, upd.replace_first_p);
  blk = injectBeforeFaqOrEnd(blk, upd.insert_html);
  src = src.slice(0, s) + blk + src.slice(e);
  appliedTargets++;
  console.log(`[OK] Applied ${upd.id} (${upd.slug})`);
}

let appliedInbound = 0;
for (const [tid, srcSlug, destSlug, snippet] of patchData.inbound) {
  const [s, e] = locateArticleSpan(src, srcSlug);
  let blk = src.slice(s, e);
  if (blk.includes(`/article/${destSlug}`)) continue;
  blk = injectBeforeFaqOrEnd(blk, `\n${snippet}\n`);
  src = src.slice(0, s) + blk + src.slice(e);
  appliedInbound++;
}

fs.writeFileSync(articlesPath, src, 'utf8');
console.log(`Done: applied ${appliedTargets} target updates and ${appliedInbound} inbound contextual links without touching any other articles.`);
