# Safe Local Application Guide (GitHub Desktop)

**Important:** This ZIP intentionally does **not** include a full copy of `src/data/articles.ts`. Instead, it provides a safe, idempotent, slug-based patch script (`scripts/apply-dec12-indexing-recovery.mjs`) so all ~397+ live articles on your `main` branch—and all daily publishing automation—remain 100% intact.

---

## Step-by-Step Instructions

1. **Sync `main` in GitHub Desktop**
   - Open GitHub Desktop → select `Sunil-M02/curiosity-engine` → switch to `main` → click **Fetch origin** and **Pull origin** so you have all ~397+ latest articles.

2. **Create a Separate Feature Branch**
   - Click **Current Branch** → **New Branch** → name it:
     `feat/seo-dec12-indexing-recovery`
   - Base it on `main`.

3. **Copy Only the Two Script Files into Your Repo**
   - Unzip `CuriosityFields_SEO_Dec12_Indexing_Recovery.zip`.
   - Copy these two files into your repository's `scripts/` folder:
     - `scripts/apply-dec12-indexing-recovery.mjs`
     - `scripts/dec12_recovery_patch_data.json`
   - *(Keep the CSV and Markdown reports outside the repo or in your Drive reports folder—you do not need to commit audit CSVs to production.)*

4. **Preview Changes First (`--dry-run`)**
   - Open a terminal in the repository root and run:
     ```bash
     node scripts/apply-dec12-indexing-recovery.mjs --dry-run
     ```
   - Confirm the output shows:
     - Article count preserved (`397 -> 397`, or your exact current count)
     - `6` P0 broken `"illinois"` links repaired
     - `4` P2 upgrades (`CF-30`–`CF-33`)
     - Up to `16` P1 contextual recovery links added
     - `0` remaining broken `"illinois"` links

5. **Apply the Patch**
   ```bash
   node scripts/apply-dec12-indexing-recovery.mjs
   ```

6. **Run the Full Production Build & Prerender Locally**
   ```bash
   npm run build
   ```
   - Verify Vite compiles cleanly and `scripts/prerender-meta.mjs` prerenders all ~397+ articles without errors.

7. **Review `git diff` in GitHub Desktop**
   - Verify **only** `src/data/articles.ts` (plus the two new scripts if you choose to keep them) changed.
   - Verify `.github/workflows/*`, `vercel.json`, `public/sitemap.xml`, and `public/images/*` show **zero changes**.

8. **Commit, Push & Open a Pull Request**
   - Commit on `feat/seo-dec12-indexing-recovery` with a clear message (e.g., `fix(seo): repair 6 broken internal links, add indexing recovery links, upgrade CF-30 to CF-33`).
   - Push branch → Open PR → Verify Vercel Preview deployment → Merge to `main`.
