# How GitHub Actions & Live Hosting Work

This guide explains how your two separate GitHub repositories build and deploy automatically.

---

## 1. Is It Automatic?

- **Inside each repository: YES, 100% automatic.**
  - Whenever a commit is pushed to `main` in **this prep repo** (`exco-game-studio-interview-prep`) that touches `game/**`, GitHub Actions automatically runs tests, builds `dist/`, and updates:
    **https://suissanem000.github.io/exco-game-studio-interview-prep/dev/**
  - Whenever a commit is pushed to `main` in **the public company repo** (`royal-jewel-vault-slot`), GitHub Actions automatically runs tests, builds `dist/`, and updates:
    **https://suissanem000.github.io/royal-jewel-vault-slot/**
- **Between the two repositories:**
  - The two repos remain 100% decoupled (zero shared Git remote or history).
  - Per [`docs/ai-assistant/rules.md`](../ai-assistant/rules.md), whenever `game/` is changed here, the AI assistant **automatically** syncs `game/` to `royal-jewel-vault-slot` (via a temporary `/tmp` clone with a meaningful Conventional Commit message), so both `/dev/` and the public EXCO URL stay in sync automatically.

---

## 2. Step-by-Step: What Each Workflow Does

### A. This Repo — `.github/workflows/deploy-dev.yml`
1. **Trigger:** Runs on `push` to `main` when files in `game/**` or `.github/workflows/deploy-dev.yml` change (or manually via `workflow_dispatch`).
2. **Build Job (`ubuntu-latest`, Node 22, `working-directory: game`):**
   - `npm install` -> installs dependencies.
   - `npm test` -> runs all Vitest unit & flow tests (if any fail, deployment stops!).
   - `npm run build` -> runs `tsc --noEmit` + `vite build` to create `game/dist/`.
   - **Stage under `/dev`:** copies `game/dist/*` into `_site/dev/` so the hosted path ends in `/dev/`.
   - Uploads `_site` as a GitHub Pages artifact.
3. **Deploy Job:** Publishes the artifact to `https://suissanem000.github.io/exco-game-studio-interview-prep/dev/`.

### B. Public EXCO Repo — `game/.github/workflows/deploy.yml`
1. **Trigger:** Runs on every `push` to `main` in `royal-jewel-vault-slot`.
2. **Build Job (`ubuntu-latest`, Node 22):**
   - Runs `npm install`, `npm test`, and `npm run build`.
   - Uploads `./dist` directly as the GitHub Pages root artifact.
3. **Deploy Job:** Publishes to `https://suissanem000.github.io/royal-jewel-vault-slot/`.

---

## 3. Why Both URLs Work With the Same `vite.config.ts`

`game/vite.config.ts` sets `base: './'` (relative asset paths). Because all JS/CSS/PNG paths are relative, the exact same Vite build works seamlessly at `/dev/` on one repo and at `/` on the other without changing any configuration.

---

## 4. How to Set This Up Yourself From Scratch (For `game/` in This Repo)

If you were starting from zero and wanted to host **only the `game/` subfolder** of a repo at `https://<username>.github.io/<repo>/dev/`, here are the exact 4 steps:

### Step 1 — Use Relative Paths in Vite (`game/vite.config.ts`)
By default, Vite assumes your site lives at the root `/` (generating `/assets/index.js`). Because our URL has `/exco-game-studio-interview-prep/dev/`, `/assets/index.js` would 404. Setting `base: './'` makes Vite generate `./assets/index.js`, which works in **any** subfolder:
```ts
export default defineConfig({
  base: './',
});
```

### Step 2 — Tell GitHub Pages to Use "GitHub Actions"
On GitHub, go to your repository's **Settings -> Pages -> Build and deployment -> Source** and select **GitHub Actions** (instead of "Deploy from a branch").  
*(CLI equivalent we ran: `gh api -X POST repos/SuisSanem000/exco-game-studio-interview-prep/pages -f build_type=workflow`)*  
This tells GitHub: *"Wait for a workflow to upload a built website artifact instead of serving raw files from `main`."*

### Step 3 — Create `.github/workflows/deploy-dev.yml` at the Repo Root
GitHub Actions **only** reads workflow files from `.github/workflows/` at the **root** of a repository (which is why `.github/workflows/deploy-dev.yml` lives at the root here, while `game/.github/workflows/deploy.yml` only runs when `game/` is pushed to the root of `royal-jewel-vault-slot`).

Each part of `.github/workflows/deploy-dev.yml` does one clear job:
1. **`on: push: branches: ['main'], paths: ['game/**', ...]`** — Only triggers when `game/` or the workflow itself changes (editing `docs/` won't waste CI runs).
2. **`permissions: pages: write, id-token: write`** — Gives the workflow permission to publish to GitHub Pages.
3. **`defaults.run.working-directory: game`** — Tells `npm install`, `npm test`, and `npm run build` to run inside `game/` instead of the repo root.
4. **Test & Build (`npm test` && `npm run build`)** — Runs Vitest, type-checks with `tsc --noEmit`, and outputs the static website into `game/dist/`.
5. **Put the build inside `_site/dev/`:**
   ```bash
   mkdir -p _site/dev
   cp -R game/dist/* _site/dev/
   ```
   Whatever folder you upload to Pages becomes the root URL (`/`). Placing `dist/*` inside `_site/dev/` is what makes the live URL end in **`/dev/`**!
6. **`actions/configure-pages@v5` -> `upload-pages-artifact@v3` -> `deploy-pages@v4`** — GitHub's 3 official steps that package `./_site` and publish it to `https://suissanem000.github.io/exco-game-studio-interview-prep/dev/`.

### Step 4 — Push to `main` and Watch It Go Live
Run `git push origin main`. Open the **Actions** tab on GitHub (or run `gh run list` in terminal) to watch the **build** job (~38s) and **deploy** job (~10s) turn green, then open the URL!
