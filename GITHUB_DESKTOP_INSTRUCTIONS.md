# GitHub Desktop Application Guide (`feat/seo-dec19-cf34-cf38`)

1. **Pull Latest `main` in GitHub Desktop**
   - Open GitHub Desktop → select `Sunil-M02/curiosity-engine` → switch to `main` → click **Fetch origin** and **Pull origin**.
2. **Create the Feature Branch**
   - Click **Current Branch** → **New Branch** → name it `feat/seo-dec19-cf34-cf38` based on `main`.
3. **Copy Only the Two Script Files into `scripts/`**
   - Unzip `CuriosityFields_SEO_Dec19_CF34-CF38.zip`.
   - Copy into your local repository's `scripts/` folder:
     - `scripts/apply-dec19-seo-optimizations.mjs`
     - `scripts/dec19_seo_patch_data.json`
4. **Run Dry-Run Validation First**
   ```bash
   node scripts/apply-dec19-seo-optimizations.mjs --dry-run
   ```
   Confirm `399 -> 399` (or your latest article count preserved), `5` targets applied, `10` contextual donor links added, and `0` files modified.
5. **Apply the Patch & Verify Idempotency**
   ```bash
   node scripts/apply-dec19-seo-optimizations.mjs
   node scripts/apply-dec19-seo-optimizations.mjs --dry-run
   git diff --check
   ```
   Confirm the second dry-run reports `0` targets applied and `0` links added, and `git diff --check` prints no warnings.
6. **Run the Production Build & Prerender**
   ```bash
   npm run build
   ```
   Confirm Vite builds cleanly and `scripts/prerender-meta.mjs` prerenders all articles without errors.
7. **Review Diff, Commit & Open Pull Request**
   - In GitHub Desktop, verify only `src/data/articles.ts` (plus the two new script files if you choose to commit them) changed.
   - Confirm `.github/workflows/*`, `vercel.json`, `public/sitemap.xml`, and `public/images/*` show **zero changes**.
   - Commit on `feat/seo-dec19-cf34-cf38`, push the branch, inspect the Vercel Preview deployment, and merge via Pull Request.
