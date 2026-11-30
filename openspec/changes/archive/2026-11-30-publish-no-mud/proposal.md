# Proposal

## Why

**No Mud, No Lotus** runs only on this computer. The folder and package are still named `sanskrit`, the repository has no license and no remote, and the purchased domain `no-mud.ink` points nowhere. A visitor cannot open the learner app, and the source cannot be shared under a clear open-source grant.

This change publishes that app. It is supporting work for [`umbrella-intent.md`](../../../umbrella-intent.md) ("Option B: Zero-to-Reading"), not a new curriculum slice. Lesson behavior stays as Slice 2 left it. Classified as **Low Risk**: the site is a static build of the existing offline app, with no accounts, no tracking, and no new learner data. The security-relevant part is making the git history public, and the safe outcome is that a detected secret never leaves this Mac.

**Expected outcome:** A visitor opens `https://no-mud.ink` and gets **No Mud, No Lotus** over HTTPS (secure web). The source is the public repository `jphartley/no-mud`. The code and docs we wrote are Apache-2.0. Fonts and audio keep the licenses they already have. A push that contains a detected secret is refused on this Mac before it is published.

**Shared constraints from [`umbrella-intent.md`](../../../umbrella-intent.md) and [`technical-strategy.md`](../../../technical-strategy.md) that apply:**
- Offline-first and privacy-first. Publishing adds no accounts, ads, or tracking, and the live site still serves the built app.
- Decoupled `content/` stays the source of fonts, audio, and curriculum. The build copies it into the site.
- Verified Sanskrit only. This change does not add or replace words, audio, or fonts.
- The iOS App Store wrap (Capacitor) stays later. This slice ships the web app.

**Scope boundary:** Naming, license, Node 26, the secret gate, GitHub, Railway, Namecheap, and a setup guide. Slice 2 (`starter-script-lessons`) stays untouched, including its open human visual check. No GitHub Actions. `www` is not configured.

## What Changes

- **Name:** The folder becomes `no-mud` and the package name becomes `no-mud`. The learner-facing name stays **No Mud, No Lotus**. Language names such as the `sanskrit-audio` spec stay as they are.
- **Public source:** Create the public GitHub repository `jphartley/no-mud` and push `main`. There is no second branch.
- **License:** Add Apache-2.0 for the code and docs we wrote, copyright `Copyright (c) 2026 Jeremy Hartley`. Fonts stay under the SIL Open Font License. Audio stays under the licenses already recorded in the manifests (Apache-2.0, and public domain for the human recording of `ऋ` *ṛ*).
- **Node 26:** The project asks for Node 26, the current long-term support release. Switching this Mac is a manual step. Implementation stops and hands that step over. It continues only after the owner says this Mac is on Node 26. Node 22 stays installed for other projects.
- **Secret gate:** A scan runs on this Mac before a push is published. There is no GitHub Action for the same scan.
- **Live site:** A push to `main` deploys the built app. Visitors get that build. The knowledge base, OpenSpec files, and scripts stay in the git repository and are not part of the public site. `www` stays off.
- **Guide:** Add a setup document in the same style as the alex Railway guide. Domain-record values stay in the Railway and Namecheap screens and are not written into the repository.

## Capabilities

### New Capabilities
- `public-release`: How **No Mud, No Lotus** is published: the public repository and license, the production site at `no-mud.ink` serving the built app, and the local secret gate that refuses a push.

### Modified Capabilities

None. `sanskrit-audio` and `typography-system` keep their current requirements.

## Impact

- **Repository metadata:** package name, license files, Node version pin, ignore rules, and a pre-push secret scan. Generated graph output stays off GitHub.
- **Docs:** a Railway and Namecheap guide. `technical-strategy.md` records the public web address and the Node 26 pin. Lesson copy, curriculum JSON, fonts, and audio files are unchanged.
- **Systems:** GitHub `jphartley/no-mud`, Railway, and Namecheap for `no-mud.ink`. This Mac's Node upgrade is performed by the owner, not by the agent.
- **Workspace:** renaming the folder moves the project path. Slice 2 remains a separate in-progress change.
