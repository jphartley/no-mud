# Design

## Context

See [proposal.md](./proposal.md) for why this change exists. The learner app is a Vite (frontend build tool) build: `content/` is the public folder, so fonts, audio, and curriculum are copied into `dist/`. Routes are the browser History API in `src/ui/router.ts` (`/`, `/lesson/:id`, `/lab`), with no server session. Progress stays in the visitor's browser.

The repository is local git on `main` with no remote. The shell Node is nvm (Node Version Manager) at 22.23.4, default alias `22`. Homebrew already has Node 26.13.1, and nvm hides it. Gitleaks 8.30.1 is installed. `gh` is logged in as `jphartley`. `.env.local`, `dist/`, `node_modules/`, and the 10GB `.cache/` are already ignored. `graphify-out/` is untracked and not ignored. No secret file is in the git history.

Shared decisions in [`technical-strategy.md`](../../../technical-strategy.md) still hold: offline-first, decoupled `content/`, no accounts, and no App Store wrap in this change. Nothing there conflicts with a public web deploy.

## Goals / Non-Goals

**Goals:**

- Publish the production build, and leave the knowledge base, OpenSpec files, and scripts in git only.
- Make the Node 26 switch on this Mac a hard stop that the owner runs.
- Refuse a secret before the first public push, and on later pushes from this checkout.
- Give the owner a dashboard guide that does not store this service's DNS (domain name system) values.

**Non-Goals:**

- A GitHub Action, a second branch, or a `www` name.
- Changing lessons, audio, fonts, or Slice 2.
- Replacing nvm with Homebrew's Node, or removing Node 22.

## Decisions

### 1. Railway serves `dist/`, with a fallback to `index.html`

The live process is `npm start`: a small Node server, using only the Node standard library, that serves files from `dist/` and listens on Railway's `PORT`. On this Mac it listens on `127.0.0.1`. On Railway it listens on every interface, because Railway sets `RAILWAY_ENVIRONMENT`. Do not set `PORT` in the service variables.

A request for a file that exists in `dist/` returns that file. Any other page path returns `index.html`, so a refresh of `/lesson/:id` or `/lab` still opens the app. A missing asset returns a not-found response.

**Alternative considered:** Serve the repository the way the alex site does, with an allowlist and no build. This app already has a production build, and serving the repo root would publish the knowledge base and the specs. **Alternative considered:** `vite preview`. Vite is a development dependency, and that preview server is not the public site.

Railpack is the builder. `engines.node` is `>=26`, so it selects Node 26 rather than 22 or 24. The build command stays empty when Railpack runs `npm run build` on its own. The start command stays empty because `npm start` is the script. The guide says what to type if the first deploy skips the build.

There is no Dockerfile and no `railway.toml`.

### 2. The Mac upgrade is a stop, and nvm stays the shell Node

Implementation may edit files before the upgrade. When it reaches the upgrade, it stops and hands the owner these commands. It does not run them, and it does not continue until the owner says this Mac is on Node 26.

```sh
nvm install --lts
nvm alias default 26
nvm use 26
npm install -g @fission-ai/openspec@2.2.0
```

`lts/*` resolves to Node 26.13.1 (Lithium). Node 22 stays installed. The global `openspec` command lives inside the Node 22 prefix, so it is reinstalled after the switch. If `registry.npmjs.org` resets the connection, the reinstall uses the mirror this machine already needs (`https://registry.npmmirror.com` with strict SSL off). The project also gets `.nvmrc` containing `26`.

**Alternative considered:** Point the shell at Homebrew's Node 26 and skip nvm. The shell, npm, and `openspec` already come from nvm, so a second manager would hide the tools this repo uses.

### 3. Apache-2.0 plus a notice, without relicensing bundled files

`LICENSE` is the Apache-2.0 text with `Copyright (c) 2026 Jeremy Hartley`. `package.json` sets `"license": "Apache-2.0"`. `NOTICE` names the bundled fonts as SIL Open Font License (the license already in each font directory) and names the audio licenses already stored in the manifests: Apache-2.0 for Vāgdhenu, and public domain for the human recording of `ऋ` (*ṛ*). Those font and audio files are not edited.

### 4. Gitleaks runs before the push leaves this Mac

`npm run secrets` runs `gitleaks detect --source . --redact`. A `pre-push` hook in the repository runs that command. `npm install` sets the repo-local `core.hooksPath` to that hook directory. It does not change global git config. If the `gitleaks` command is missing, the hook refuses the push and says so.

The hook cannot protect the first push, because the hook arrives in that same push. Before `git push` to the new public repository, `npm run secrets` is run once by hand over the whole history. A clean result is what allows the push.

**Alternative considered:** The same scan in a GitHub Action, or inside `npm run build`. A push to `main` publishes the history and starts Railway without waiting for an Action. A build-time scan would run after that. The hook is the gate. The Action stays out.

### 5. GitHub first, then the owner finishes Railway and Namecheap

After the scan is clean and this Mac is on Node 26, create the public repository `jphartley/no-mud` and push `main`. The repository description is **No Mud, No Lotus**.

`docs/railway.md` follows the alex guide's order: create the service from that GitHub repo, turn on auto-deploy, generate the temporary address, add `no-mud.ink` on the port Railway detected, then replace Namecheap's parking records with the CNAME (alias record) and TXT (verification text) record shown on that screen. The guide does not contain those values, and it does not contain values copied from another service. `www` stays off.

Railway and Namecheap are owner steps. The agent writes the guide and stops before clicking through those dashboards.

### 6. The folder rename happens before the GitHub push

The working directory is renamed from `sanskrit` to `no-mud`, and the workspace is reopened there, before the repository is created. The package name `sanskrit-lab` becomes `no-mud` in `package.json` and the lockfile. Specs named for the language, font family names, and links to learnsanskrit.org stay as they are. `graphify-out/` is added to `.gitignore`.

`technical-strategy.md` gains a short record of the public repository, `https://no-mud.ink`, and the Node 26 pin. It does not restate the curriculum.

## Risks / Trade-offs

- [A secret is pushed with `--no-verify`, from another computer, or from the GitHub website] → The hook cannot see those pushes. This change accepts that. The first push is still scanned by hand. A leaked credential is rotated. History on a public `main` is not rewritten as part of this change.
- [Railway's first build uses the wrong Node, or skips `npm run build`] → `engines.node` is `>=26`. The guide's failure note tells the owner to set the build command to `npm run build` and redeploy. `PORT` stays unset.
- [A refreshed lesson URL 404s] → The static server falls back to `index.html` for paths that are not files.
- [The owner is mid-upgrade and the agent continues on Node 22] → The upgrade task is a stop. Later tasks, including the production build check and the push, wait for the owner's confirmation.
- [Namecheap still has parking records, or the verification TXT record is missing] → The guide copies the alex checks: delete the parking rows, save both records Railway shows, and wait. DNS values are read from the live screen, not from this design.
- [The folder rename detaches the open workspace] → Reopen the workspace on `no-mud` before editing further or creating the GitHub repo.

## Migration Plan

1. Rename the folder and update the package name, license, ignore rules, Node pin, hook, server, and docs.
2. Stop. The owner switches this Mac to Node 26 and says so.
3. On Node 26, run the tests, the production build, and `npm run secrets`.
4. Create the public GitHub repository and push `main`.
5. Stop. The owner follows `docs/railway.md` for Railway and Namecheap.
6. Rollback of a bad deploy is the previous Railway deployment. Domain records stay. A secret that already reached GitHub is handled by rotating it, not by a site rollback.

## Open Questions

None. The Railway port number is whatever the first deploy detects, and the guide tells the owner to keep that detected port.
