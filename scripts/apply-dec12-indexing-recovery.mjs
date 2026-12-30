import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

/**
 * CuriosityFields.com — Safe, Idempotent, Slug-Based Indexing Recovery Applicator
 * Release: Dec 12, 2026 Indexing Recovery + CF-30–CF-33 Upgrades
 *
 * SAFETY GUARANTEES:
 * - Never replaces src/data/articles.ts with an outdated snapshot.
 * - Preserves all 397+ existing articles, IDs, slugs, URLs, publish dates, and image paths.
 * - Does NOT touch .github/workflows/*, Drive sync scripts, READY_FOR_SYNC, or vercel.json.
 * - Safe to run multiple times (100% idempotent).
 * - Supports --dry-run to preview every change before writing.
 *
 * Usage (from curiosity-engine repository root):
 *   node scripts/apply-dec12-indexing-recovery.mjs --dry-run
 *   node scripts/apply-dec12-indexing-recovery.mjs
 */

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const isDryRun = process.argv.includes('--dry-run');
const articlesPath = path.resolve('src/data/articles.ts');
const patchDataPath = path.resolve(__dirname, 'dec12_recovery_patch_data.json');

if (!fs.existsSync(articlesPath)) {
  console.error('[ERROR] Missing src/data/articles.ts. Run this script from the curiosity-engine repository root.');
  process.exit(1);
}
if (!fs.existsSync(patchDataPath)) {
  console.error(`[ERROR] Missing patch data file at ${patchDataPath}`);
  process.exit(1);
}

const patchData = JSON.parse(fs.readFileSync(patchDataPath, 'utf8'));
const originalSrc = fs.readFileSync(articlesPath, 'utf8');
let src = originalSrc;

function countArticles(text) {
  const matches = text.match(/\bslug:\s*["'][^"']+["']/g);
  return matches ? matches.length : 0;
}

function locateArticleSpan(text, slug) {
  const re = new RegExp(`\\bslug:\\s*["']${slug.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}["']`);
  const m = re.exec(text);
  if (!m) return null;
  const start = text.lastIndexOf('{', m.index);
  if (start === -1) throw new Error(`Malformed object start for slug: ${slug}`);
  let depth = 0;
  let inStr = null;
  let esc = false;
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
  throw new Error(`Unclosed object block for slug: ${slug}`);
}

function replaceField(block, field, newVal) {
  const re = new RegExp(`(${field}:\\s*)(?:"(?:\\\\.|[^"\\\\])*"|'(?:\\\\.|[^'\\\\])*'|\`(?:\\\\.|[^\`\\\\])*\`)`);
  if (!re.test(block)) throw new Error(`Field "${field}" not found in article block`);
  return block.replace(re, `$1${JSON.stringify(newVal)}`);
}

function encodeForContent(block, htmlSnippet) {
  const cStart = block.indexOf('content:');
  if (cStart === -1) throw new Error('content: field not found in article block');
  let qIdx = cStart + 'content:'.length;
  while (/\s/.test(block[qIdx])) qIdx++;
  const qChar = block[qIdx];
  let encoded;
  if (qChar === '"') {
    encoded = htmlSnippet.replace(/\\/g, '\\\\').replace(/"/g, '\\"').replace(/\n/g, '\\n');
  } else if (qChar === "'") {
    encoded = htmlSnippet.replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/\n/g, '\\n');
  } else if (qChar === '`') {
    encoded = htmlSnippet.replace(/`/g, '\\`').replace(/\$\{/g, '\\${');
  } else {
    throw new Error(`Unexpected content quote delimiter: ${qChar}`);
  }
  return { encoded, qChar, qIdx };
}

function injectBeforeFaqOrEnd(block, htmlSnippet) {
  const { encoded, qChar, qIdx } = encodeForContent(block, htmlSnippet);
  let idx = block.indexOf('<h2>Frequently Asked Questions</h2>');
  if (idx === -1) {
    const m = block.match(/<h2[^>]*>Frequently Asked Questions<\/h2>/i);
    if (m) idx = m.index;
  }
  if (idx !== -1) {
    return block.slice(0, idx) + encoded + block.slice(idx);
  }
  let esc = false;
  for (let i = qIdx + 1; i < block.length; i++) {
    const ch = block[i];
    if (esc) esc = false;
    else if (ch === '\\') esc = true;
    else if (ch === qChar) {
      return block.slice(0, i) + encoded + block.slice(i);
    }
  }
  throw new Error('Could not locate closing delimiter for content field');
}

function replaceFirstParagraph(block, newP) {
  const { encoded, qIdx } = encodeForContent(block, newP);
  const sub = block.slice(qIdx);
  const m = sub.match(/<p[^>]*>[\s\S]*?<\/p>/);
  if (!m) throw new Error('First <p> paragraph not found in content');
  const absS = qIdx + m.index;
  const absE = absS + m[0].length;
  return block.slice(0, absS) + encoded + block.slice(absE);
}

const initialCount = countArticles(src);
console.log(`=== CuriosityFields Dec 12 Indexing Recovery Patch Applicator ===`);
console.log(`Mode: ${isDryRun ? 'DRY RUN (no files written)' : 'APPLY'}`);
console.log(`Detected ${initialCount} article records in src/data/articles.ts\n`);

// --- PHASE P0: Broken Internal Links ---
console.log('--- Phase P0: Confirmed Broken Internal Link Repairs ---');
let p0ReplacementsTotal = 0;
for (const rule of patchData.p0BrokenLinkReplacements) {
  const regex = new RegExp(rule.find.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g');
  const matches = src.match(regex);
  const count = matches ? matches.length : 0;
  if (count === 0) {
    console.log(`[SKIP] ${rule.id}: 0 occurrences of "${rule.find}" found (already fixed or not present).`);
  } else {
    // Also log which expected articles matched
    for (const slug of rule.expectedArticles) {
      const span = locateArticleSpan(src, slug);
      if (span && src.slice(span[0], span[1]).includes(rule.find)) {
        console.log(`  [FIX] Repaired broken link in ${slug}`);
      }
    }
    src = src.replace(regex, rule.replace);
    p0ReplacementsTotal += count;
    console.log(`[OK] ${rule.id}: Replaced ${count} occurrence(s) -> "${rule.replace}"`);
  }
}

// --- PHASE P2: CF-30 to CF-33 Content & Metadata Upgrades ---
console.log('\n--- Phase P2: CF-30 to CF-33 Content & Metadata Upgrades ---');
let p2Applied = 0;
let p2Skipped = 0;
for (const upd of patchData.p2Targets) {
  const span = locateArticleSpan(src, upd.slug);
  if (!span) {
    console.warn(`[WARN] ${upd.id}: Slug "${upd.slug}" not found in src/data/articles.ts — skipped safely.`);
    p2Skipped++;
    continue;
  }
  let blk = src.slice(span[0], span[1]);
  if (blk.includes(upd.metaTitle)) {
    console.log(`[SKIP] ${upd.id} (${upd.slug}) already applied.`);
    p2Skipped++;
    continue;
  }
  blk = replaceField(blk, 'metaTitle', upd.metaTitle);
  blk = replaceField(blk, 'metaDescription', upd.metaDescription);
  if (upd.replaceFirstP) {
    blk = replaceFirstParagraph(blk, upd.replaceFirstP);
  }
  blk = injectBeforeFaqOrEnd(blk, upd.insertHtml);
  src = src.slice(0, span[0]) + blk + src.slice(span[1]);
  p2Applied++;
  console.log(`[OK] Applied ${upd.id} (${upd.slug})`);
}

// --- PHASE P1: Strategic Contextual Internal Links ---
console.log('\n--- Phase P1: Strategic Contextual Internal Links (Indexed -> Unindexed Recovery) ---');
let p1Applied = 0;
let p1Skipped = 0;
for (const link of patchData.p1InboundLinks) {
  const span = locateArticleSpan(src, link.donorSlug);
  if (!span) {
    console.warn(`[WARN] ${link.id}: Donor slug "${link.donorSlug}" not found — skipped safely.`);
    p1Skipped++;
    continue;
  }
  // Verify target slug exists in current articles.ts before adding link
  if (!locateArticleSpan(src, link.targetSlug)) {
    console.warn(`[WARN] ${link.id}: Target slug "${link.targetSlug}" not found in src/data/articles.ts — skipped to avoid broken link.`);
    p1Skipped++;
    continue;
  }
  let blk = src.slice(span[0], span[1]);
  if (blk.includes(`/article/${link.targetSlug}`)) {
    console.log(`[SKIP] ${link.id}: ${link.donorSlug} already links to ${link.targetSlug}`);
    p1Skipped++;
    continue;
  }
  blk = injectBeforeFaqOrEnd(blk, `\n${link.snippet}\n`);
  src = src.slice(0, span[0]) + blk + src.slice(span[1]);
  p1Applied++;
  console.log(`[OK] ${link.id}: ${link.donorSlug} -> /article/${link.targetSlug}`);
}

// --- SAFETY INTEGRITY CHECK ---
const finalCount = countArticles(src);
if (finalCount !== initialCount) {
  console.error(`[ABORT] Article count mismatch! Initial=${initialCount}, Final=${finalCount}. No file written.`);
  process.exit(1);
}

const remainingBroken = (src.match(/long-duration-energy-storage-grid-resilience-illinois/g) || []).length;
if (remainingBroken > 0) {
  console.error(`[ABORT] ${remainingBroken} broken illinois link(s) still remain! No file written.`);
  process.exit(1);
}

if (!isDryRun && src !== originalSrc) {
  fs.writeFileSync(articlesPath, src, 'utf8');
  console.log(`\n[WRITTEN] Updated src/data/articles.ts safely.`);
} else if (isDryRun) {
  console.log(`\n[DRY RUN COMPLETE] No files were modified.`);
} else {
  console.log(`\n[NO-OP] src/data/articles.ts is already up to date.`);
}

console.log(`\nSummary:`);
console.log(`- Article count preserved: ${initialCount} -> ${finalCount} (0 lost, 0 duplicated)`);
console.log(`- P0 broken links repaired: ${p0ReplacementsTotal}`);
console.log(`- P2 CF-30–CF-33 upgrades applied: ${p2Applied} (skipped: ${p2Skipped})`);
console.log(`- P1 contextual recovery links added: ${p1Applied} (skipped: ${p1Skipped})`);
console.log(`- Remaining broken "illinois" links: ${remainingBroken}`);
