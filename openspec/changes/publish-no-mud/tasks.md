# Tasks

## 1. Repository identity and local gate

- [x] 1.1 Rename the folder from `/Users/jhartley/code/fun/sanskrit` to `/Users/jhartley/code/fun/no-mud` and reopen the workspace there. Verify `pwd` ends in `/no-mud` and `git status` still shows branch `main`.
- [x] 1.2 Rename the npm package from `sanskrit-lab` to `no-mud` in `package.json` and `package-lock.json`. Set `"license": "Apache-2.0"` and `"engines": { "node": ">=26" }`. Add `.nvmrc` containing `26`. Verify the package name is `no-mud`, `engines.node` is `>=26`, and `.nvmrc` reads `26`.
- [x] 1.3 Add `LICENSE` (Apache-2.0, copyright line `Copyright (c) 2026 Jeremy Hartley`) and `NOTICE` naming the bundled fonts' SIL Open Font License (the license already beside each font) and the audio licenses already in the manifests (Apache-2.0 for Vāgdhenu, public domain for `ऋ` *ṛ*). Do not edit font or audio files. Verify `LICENSE` contains that copyright line and `git diff -- content/fonts content/audio` is empty.
- [x] 1.4 Add `graphify-out/` to `.gitignore`. Verify `git check-ignore` reports `graphify-out`, `.env.local`, `dist`, `node_modules`, and `.cache` as ignored.
- [x] 1.5 Add `npm run secrets` running `gitleaks detect --source . --redact`, and a repository `pre-push` hook that runs it. `npm install` sets repo-local `core.hooksPath` to that hook directory and does not change global git config. Verify `git config --local --get core.hooksPath` points at the hook directory, and `npm run secrets` exits 0 on the current history.
- [x] 1.6 Add a dependency-free `npm start` server that serves `dist/` on `127.0.0.1` unless `RAILWAY_ENVIRONMENT` is set, honors `PORT`, returns `index.html` for a page path that is not a file, and returns 404 for a missing asset. Add a test for those three responses and verify `npm test` passes.
- [x] 1.7 Write `docs/railway.md` for GitHub `jphartley/no-mud` and `no-mud.ink`: Railpack, Node 26 from `engines`, `npm run build`, `npm start`, no `PORT` variable, `www` left off, and DNS (domain name system) records copied from the dashboards rather than stored in the file. Record the public repository, `https://no-mud.ink`, and the Node 26 pin in `technical-strategy.md`. Verify the guide contains no `railway-verify=` token and no copied `.up.railway.app` target.

## 2. Node 26 on this Mac

- [x] 2.1 STOP. Do not run the upgrade, and do not continue to later tasks. Hand the owner these commands and wait until they say a new terminal is on Node 26: `nvm install --lts`, `nvm alias default 26`, `nvm use 26`, and `npm install -g @fission-ai/openspec@2.2.0`. If the registry resets the connection, they rerun the last command with `--registry https://registry.npmmirror.com --strict-ssl=false`. Verify from their report that `node -v` is v26.x, `openspec` still runs, and `nvm ls` still lists Node 22.

## 3. Build and secret scan on Node 26

- [x] 3.1 On Node 26, run `npm test`, `npm run typecheck`, and `npm run build`. Verify all three exit 0 and `dist/index.html` exists.
- [x] 3.2 Run `npm run secrets` over the full git history. Verify it exits 0. Do not push if it does not.
- [x] 3.3 With the production build running under `npm start`, request `/`, `/lesson/starter-01`, and a missing asset path. Verify the two page paths return the app HTML and the missing asset returns 404.

## 4. Public GitHub repository

- [ ] 4.1 Commit the publishing files on `main`, create the public repository `jphartley/no-mud`, and push `main`. Verify `gh repo view jphartley/no-mud` reports visibility public and the remote is that repository.
- [ ] 4.2 Verify `git ls-files` lists neither `.env` files, nor `node_modules/`, `dist/`, `.cache/`, or `graphify-out/`.

## 5. Railway and Namecheap

- [ ] 5.1 STOP. Do not click through Railway or Namecheap. The owner follows `docs/railway.md`: create the service from `jphartley/no-mud`, turn on auto-deploy from `main`, generate the temporary address, add `no-mud.ink` on the port Railway detected, and replace the Namecheap parking records with the two records on that screen. Verify from their report that `https://no-mud.ink` shows **No Mud, No Lotus** with a valid certificate, `www.no-mud.ink` is not configured, and `docs/railway.md` still contains no DNS target or verification token.

## Workflow follow-up

- After the owner confirms tasks 2.1 and 5.1, run `openspec-verify-change`, archive with a full spec sync, and commit on `main`.
- Leave the change unarchived while either owner task is still open.
