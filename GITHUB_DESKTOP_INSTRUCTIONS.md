# GitHub Desktop Application Guide (`feat/seo-dec26-cf40-cf44`)

1. **Pull Latest `main` in GitHub Desktop**
   - Switch to `main` → **Fetch origin** → **Pull origin**.
2. **Create Feature Branch**
   - Create new branch `feat/seo-dec26-cf40-cf44` based on `main`.
3. **Copy Only the Two Script Files into `scripts/`**
   - Unzip `CuriosityFields_SEO_Dec26_CF40-CF44.zip`.
   - Copy `scripts/apply-dec26-seo-optimizations.mjs` and `scripts/dec26_seo_patch_data.json` into your local repository's `scripts/` folder.
4. **Run Dry-Run Validation First**
   ```bash
   node scripts/apply-dec26-seo-optimizations.mjs --dry-run
   ```
   Confirm `401 -> 401` (or your current article count preserved), `5` targets applied, `10` donor links added, `0` protected field changes, and `0` files written.
5. **Apply Patch, Verify Idempotency & Build**
   ```bash
   node scripts/apply-dec26-seo-optimizations.mjs
   node scripts/apply-dec26-seo-optimizations.mjs --dry-run
   git diff --check
   npm run build
   ```
   Confirm second dry-run is a NO-OP (`0` applied), `git diff --check` prints nothing, and `npm run build` prerenders all articles cleanly.
6. **Review Diff, Commit & Open PR**
   - Verify in GitHub Desktop that only `src/data/articles.ts` (plus the two script files if retained) changed, and zero workflow, sitemap, Vercel, or image files changed.
   - Commit on `feat/seo-dec26-cf40-cf44`, push, verify the Vercel preview, and merge via Pull Request.
