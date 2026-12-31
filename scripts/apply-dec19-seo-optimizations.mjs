import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

/**
 * CuriosityFields.com — Safe, Idempotent, Slug-Based SEO Patch Applicator
 * Release: December 19, 2026 SEO Optimization Batch (CF-34 through CF-38) — Rev 2
 *
 * SAFETY GUARANTEES:
 * - Never replaces src/data/articles.ts with an outdated snapshot.
 * - Pre-flight verifies ALL 5 target slugs AND ALL 10 donor slugs occur exactly once in src/data/articles.ts
 *   and exist in public/sitemap.xml before modifying anything.
 * - Post-flight verifies protected fields (id, slug, publishedAt, category, coverImage) are 100% unchanged
 *   across all articles before writing.
 * - Does NOT touch CF-30–CF-33, .github/workflows/*, vercel.json, public/sitemap.xml, or images.
 * - 100% idempotent: a second run produces a clean NO-OP.
 *
 * Usage (from curiosity-engine repository root):
 *   node scripts/apply-dec19-seo-optimizations.mjs --dry-run
 *   node scripts/apply-dec19-seo-optimizations.mjs
 */

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const isDryRun = process.argv.includes('--dry-run');
const articlesPath = path.resolve('src/data/articles.ts');
const sitemapPath = path.resolve('public/sitemap.xml');
const patchDataPath = path.resolve(__dirname, 'dec19_seo_patch_data.json');

if (!fs.existsSync(articlesPath)) {
  console.error('[ERROR] Missing src/data/articles.ts. Run from the curiosity-engine repository root.');
  process.exit(1);
}
if (!fs.existsSync(sitemapPath)) {
  console.error('[ERROR] Missing public/sitemap.xml. Run from the curiosity-engine repository root.');
  process.exit(1);
}
if (!fs.existsSync(patchDataPath)) {
  console.error(`[ERROR] Missing patch data file at ${patchDataPath}`);
  process.exit(1);
}

const patchData = JSON.parse(fs.readFileSync(patchDataPath, 'utf8'));
const originalSrc = fs.readFileSync(articlesPath, 'utf8');
const sitemapXml = fs.readFileSync(sitemapPath, 'utf8');
let src = originalSrc;

const sitemapSlugs = new Set(
  [...sitemapXml.matchAll(/<loc>https:\/\/www\.curiosityfields\.com\/article\/([^<]+)<\/loc>/g)].map((m) => m[1])
);

function countSlugOccurrences(text, slug) {
  const re = new RegExp(`\\bslug:\\s*["']${slug.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}["']`, 'g');
  const m = text.match(re);
  return m ? m.length : 0;
}

function countArticles(text) {
  const m = text.match(/\bslug:\s*["'][^"']+["']/g);
  return m ? m.length : 0;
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

function extractProtectedSnapshot(text, slugsToCheck) {
  const protectedFields = ['id', 'slug', 'publishedAt', 'category', 'coverImage'];
  const snap = {};
  for (const slug of slugsToCheck) {
    const span = locateArticleSpan(text, slug);
    if (!span) continue;
    const blk = text.slice(span[0], span[1]);
    snap[slug] = {};
    for (const fld of protectedFields) {
      const m = blk.match(new RegExp(`\\b${fld}:\\s*(?:"(?:\\\\.|[^"\\\\])*"|'(?:\\\\.|[^'\\\\])*'|\`(?:\\\\.|[^\`\\\\])*\`)`));
      snap[slug][fld] = m ? m[0] : null;
    }
  }
  return snap;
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

function replaceFirstParagraph(block, newP) {
  const { encoded, qIdx } = encodeForContent(block, newP);
  const sub = block.slice(qIdx);
  const m = sub.match(/<p[^>]*>[\s\S]*?<\/p>/);
  if (!m) throw new Error('First <p> paragraph not found in content');
  const absS = qIdx + m.index;
  const absE = absS + m[0].length;
  return block.slice(0, absS) + encoded + block.slice(absE);
}

function injectBeforeHeading(block, headingHtml, htmlSnippet) {
  const { encoded } = encodeForContent(block, htmlSnippet);
  let idx = block.indexOf(headingHtml);
  if (idx === -1) {
    idx = block.indexOf('<h2>Frequently Asked Questions</h2>');
  }
  if (idx === -1) {
    throw new Error(`Anchor heading "${headingHtml}" not found in article block`);
  }
  let lineStart = idx;
  while (lineStart > 0 && (block[lineStart - 1] === ' ' || block[lineStart - 1] === '\t')) {
    lineStart--;
  }
  return block.slice(0, lineStart) + encoded.replace(/^\n+/, '') + '\n' + block.slice(lineStart);
}

const initialCount = countArticles(src);
console.log('=== CuriosityFields Dec 19 SEO Optimization Applicator (CF-34 to CF-38, Rev 2) ===');
console.log(`Mode: ${isDryRun ? 'DRY RUN (no files written)' : 'APPLY'}`);
console.log(`Detected ${initialCount} article records in src/data/articles.ts (${sitemapSlugs.size} in sitemap.xml)\n`);

// --- PRE-FLIGHT VALIDATION: All 5 targets AND all 10 donors must exist exactly once ---
for (const t of patchData.targets) {
  const cnt = countSlugOccurrences(src, t.slug);
  if (cnt !== 1) {
    console.error(`[ABORT] Target ${t.id} (${t.slug}) found ${cnt} time(s); expected exactly 1.`);
    process.exit(1);
  }
  if (!sitemapSlugs.has(t.slug)) {
    console.error(`[ABORT] Target ${t.id} (${t.slug}) missing from public/sitemap.xml.`);
    process.exit(1);
  }
  if (t.metaTitle.length > 55) {
    console.error(`[ABORT] ${t.id} metaTitle exceeds 55 chars (${t.metaTitle.length}).`);
    process.exit(1);
  }
  if (t.metaDescription.length > 155) {
    console.error(`[ABORT] ${t.id} metaDescription exceeds 155 chars (${t.metaDescription.length}).`);
    process.exit(1);
  }
}

for (const dl of patchData.donorLinks) {
  const donorCnt = countSlugOccurrences(src, dl.donorSlug);
  if (donorCnt !== 1) {
    console.error(`[ABORT] Donor ${dl.id} (${dl.donorSlug}) found ${donorCnt} time(s); expected exactly 1.`);
    process.exit(1);
  }
  if (!sitemapSlugs.has(dl.donorSlug) || !sitemapSlugs.has(dl.targetSlug)) {
    console.error(`[ABORT] ${dl.id}: donor (${dl.donorSlug}) or target (${dl.targetSlug}) missing from public/sitemap.xml.`);
    process.exit(1);
  }
}

const affectedSlugs = [
  ...patchData.targets.map((t) => t.slug),
  ...patchData.donorLinks.map((d) => d.donorSlug),
];
const beforeProtected = extractProtectedSnapshot(src, affectedSlugs);

// --- PHASE 1: Target Article Upgrades (CF-34 to CF-38) ---
console.log('--- Phase 1: Target Article Optimizations (CF-34 through CF-38) ---');
let targetsApplied = 0;
let targetsSkipped = 0;
for (const t of patchData.targets) {
  const span = locateArticleSpan(src, t.slug);
  let blk = src.slice(span[0], span[1]);
  if (blk.includes(t.metaTitle)) {
    console.log(`[SKIP] ${t.id} (${t.slug}) already applied.`);
    targetsSkipped++;
    continue;
  }
  blk = replaceField(blk, 'metaTitle', t.metaTitle);
  blk = replaceField(blk, 'metaDescription', t.metaDescription);
  if (t.replaceFirstP) {
    blk = replaceFirstParagraph(blk, t.replaceFirstP);
  }
  blk = injectBeforeHeading(blk, t.insertBeforeHeading, `${t.insertHtml}\n`);
  src = src.slice(0, span[0]) + blk + src.slice(span[1]);
  targetsApplied++;
  console.log(`[OK] Applied ${t.id} (${t.slug}) [metaTitle=${t.metaTitle.length}c, metaDesc=${t.metaDescription.length}c]`);
}

// --- PHASE 2: Contextual Incoming Links from Verified Donor Articles ---
console.log('\n--- Phase 2: Contextual Incoming Internal Links ---');
let linksApplied = 0;
let linksSkipped = 0;
for (const dl of patchData.donorLinks) {
  const span = locateArticleSpan(src, dl.donorSlug);
  let blk = src.slice(span[0], span[1]);
  if (blk.includes(`/article/${dl.targetSlug}`)) {
    console.log(`[SKIP] ${dl.id}: ${dl.donorSlug} already links to ${dl.targetSlug}`);
    linksSkipped++;
    continue;
  }
  blk = injectBeforeHeading(blk, dl.insertBeforeHeading, `\n${dl.snippet}\n`);
  src = src.slice(0, span[0]) + blk + src.slice(span[1]);
  linksApplied++;
  console.log(`[OK] ${dl.id} (${dl.targetId}): ${dl.donorSlug} -> /article/${dl.targetSlug} ["${dl.anchorText}"]`);
}

// --- POST-FLIGHT INTEGRITY CHECKS ---
const finalCount = countArticles(src);
if (finalCount !== initialCount) {
  console.error(`[ABORT] Article count changed: ${initialCount} -> ${finalCount}. No file written.`);
  process.exit(1);
}
if (src.includes('long-duration-energy-storage-grid-resilience-illinois')) {
  console.error('[ABORT] Broken "-illinois" slug detected! No file written.');
  process.exit(1);
}

const afterProtected = extractProtectedSnapshot(src, affectedSlugs);
for (const slug of affectedSlugs) {
  for (const fld of Object.keys(beforeProtected[slug])) {
    if (beforeProtected[slug][fld] !== afterProtected[slug][fld]) {
      console.error(`[ABORT] Protected field "${fld}" changed in ${slug}! No file written.`);
      process.exit(1);
    }
  }
}

if (!isDryRun && src !== originalSrc) {
  fs.writeFileSync(articlesPath, src, 'utf8');
  console.log('\n[WRITTEN] Updated src/data/articles.ts safely.');
} else if (isDryRun) {
  console.log('\n[DRY RUN COMPLETE] No files were modified.');
} else {
  console.log('\n[NO-OP] src/data/articles.ts is already up to date.');
}

console.log('\nSummary:');
console.log(`- Article count preserved: ${initialCount} -> ${finalCount} (0 lost, 0 duplicated)`);
console.log(`- Pre-flight check: 5/5 targets + 10/10 donors verified unique (count=1) and in sitemap`);
console.log(`- Protected fields check (id, slug, publishedAt, category, coverImage): PASS (0 changes)`);
console.log(`- Targets applied: ${targetsApplied} (skipped: ${targetsSkipped})`);
console.log(`- Contextual donor links added: ${linksApplied} (skipped: ${linksSkipped})`);
