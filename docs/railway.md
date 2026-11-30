# Publishing no-mud.ink

A push to `main` on GitHub is the production deploy. This repository has one branch, `main`. Railway builds that commit and runs it. Namecheap points `no-mud.ink` at Railway, and Railway issues the HTTPS (secure web) certificate.

| Service | What it does |
| --- | --- |
| GitHub `jphartley/no-mud` | Stores the code. A push to `main` updates the live site |
| Railway service `no-mud` | Runs `npm run build`, then `npm start` (`node server.mjs`) |
| Namecheap | Owns `no-mud.ink` and holds the DNS (domain name system) records |

The app is a Vite (frontend build tool) project. `content/` is copied into the build, and `npm start` serves only that build. On this computer the server listens on `127.0.0.1`. On Railway it listens on every interface, because Railway sets `RAILWAY_ENVIRONMENT`. A page path that is not a file returns the app, so a refresh of a lesson still opens. The knowledge base, OpenSpec files, and scripts are not part of the public site. Progress stays in the visitor's browser.

There is no Dockerfile and no `railway.toml`. The app reads no environment variables. Do not add any. Railway sets `PORT` itself. Do not set `PORT`.

Node 26 is the current long-term support release. `engines.node` is `>=26`, which is what Railpack should pick. This Mac is switched to Node 26 with nvm (Node Version Manager) before the first push. Node 22 can stay installed for other projects.

Do not copy DNS values from another Railway service into this file or into Namecheap. Each service has its own target and its own verification token. Those values stay in the Railway dashboard.

## Current setup

Fill these in from the Railway screen after the first deploy. Do not paste the DNS target or the verification token into this file.

- Railway project service: `no-mud`, deployed from GitHub `main`.
- Builder: Railpack. Node 26 from `engines.node` of `>=26`.
- Public Railway address: the generated address shown under Public Networking.
- Custom domain: `no-mud.ink`, port **8080** (the port Railway detected on the first deploy).
- `www` is not configured. A Railway trial allows one custom domain, and `www` would count as a second one.
- Namecheap host records are one CNAME (an alias record) on `@` and one TXT (verification text) record on `_railway-verify`. The parking records that were there at purchase have been removed.
- Auto-deploy is on. The Source settings say **Auto deploys when pushed to GitHub**.

## 1. Create the Railway project

1. Open [railway.com](https://railway.com) and sign in.
2. Choose **New Project**, then **Deploy from GitHub repo**.
3. If GitHub asks for permission, approve the Railway GitHub app and include `jphartley/no-mud`.
4. Select that repository and leave the branch as `main`.

Wait for the first deploy. These settings should match. Change one only if it does not.

| Setting | What it should be |
| --- | --- |
| Source → Source Repo | `jphartley/no-mud` |
| Source → Root Directory | Leave **Add Root Directory** unused |
| Source → Branch connected to production | `main` |
| Build → Builder | Railpack. It should pick Node 26 from `engines` |
| Build → Custom Build Command | Empty, so Railpack runs `npm run build` |
| Build → Watch Paths | Empty |
| Deploy → Custom Start Command | Empty. Railway runs `npm start` |
| Variables | Do not add any |

Do not click **Disconnect** or **Eject**.

**You should see:** a successful deploy of the latest commit on `main`, and under **Branch connected to production** the line **Auto deploys when pushed to GitHub**. The first screen says **Unexposed service** until a domain is generated. The build log shows `npm run build` and then `npm start`.

If that line is missing, or it says **Auto deploy unavailable**, **Could not load branches**, or **Auto deploy is disabled**, follow section 2 before treating the site as updating itself.

## 2. Turn on auto-deploy

A push to `main` does nothing until both of these are true: the Railway account is connected to GitHub, and auto-deploy is enabled on the service. The first deploy can still succeed without them, because connecting the repository deploys the latest commit once. **Check for updates** and **Update** under **Upstream Repo** can publish one later batch of commits. They do not turn auto-deploy on.

Do not click **Disconnect** next to the branch, and do not click **Eject**.

1. Open [railway.com/account](https://railway.com/account).
2. Under **Account Integrations**, the GitHub card must not say **Connect**. If it does, click **Connect**, approve Railway on GitHub, and stay in the same browser. Do not refresh the page GitHub sends you back to.
3. If that page says **Error authenticating with GitHub** or **Invalid GitHub OAuth callback**, close the tab. Open [railway.com](https://railway.com) in a new tab and sign in from there. Then try **Connect** again.
4. Confirm the Railway GitHub app can see this repository. Open [github.com/settings/installations](https://github.com/settings/installations), choose **Railway** → **Configure**, and under **Only select repositories** include `jphartley/no-mud`. Leave any other selected repository in place. Click the green **Save**.
5. Return to the service **Settings** → **Source**.
6. If the branch line says **Auto deploy is disabled**, click **Enable**.

**You should see:** branch `main`, and the line **Auto deploys when pushed to GitHub**, with a **Disable** button beside it. The red **Could not load branches** line should be gone.

## 3. Open the temporary Railway address

1. Service **Settings** → **Networking** → **Public Networking**.
2. Choose **Generate Domain**.

Railway shows a generated address and the port it detected. Keep that port. Do not type a custom port. `4173` is only the port on this computer when `PORT` is unset.

**You should see:** the link open on **No Mud, No Lotus**.

## 4. Add the custom domain in Railway

1. In the same **Public Networking** section, choose **+ Custom Domain**.
2. Enter `no-mud.ink`.
3. Choose the port Railway already detected. The menu calls it the port detected by Railway. Do not choose **Custom port**.
4. Leave `www` off.

Railway then shows two DNS records. Copy them from that screen when you need them. Do not store them in this repository.

- A **CNAME** whose value is the hostname Railway shows. This is not the same hostname as the temporary public address.
- A **TXT** record. The host Railway shows is `_railway-verify`. The value is the verification string Railway shows.

**You should see:** `no-mud.ink` listed, on the detected port, waiting for DNS.

## 5. Point the domain at Railway in Namecheap

1. Open [namecheap.com](https://www.namecheap.com) → **Domain List** → **Manage** next to `no-mud.ink` → **Advanced DNS**.
2. Delete the parking rows a new domain comes with:
   - **CNAME**, host `www`, value `parkingpage.namecheap.com`
   - **URL Redirect**, host `@`, value `http://www.no-mud.ink/`
3. Leave **DNSSEC** and **Mail Settings** alone.
4. Choose **Add New Record** twice:

   | Type | Host | Value | TTL |
   | --- | --- | --- | --- |
   | CNAME Record | `@` | The hostname copied from Railway, with no `https://` | Automatic |
   | TXT Record | `_railway-verify` | The full verification value copied from Railway | Automatic |

Type the TXT host as `_railway-verify` only. Namecheap adds `.no-mud.ink` itself. Namecheap may warn that a CNAME on `@` is unusual. Save it anyway. Namecheap may also add a trailing dot to the CNAME value. That is normal.

**You should see:** only those two host records. No parking row and no redirect.

## 6. Wait, then open the site

Railway shows a warning on `no-mud.ink` and the words **Waiting for DNS update** until it can see both records. That is the expected pause. Do not delete the Namecheap rows and do not add the domain again.

Refresh the Railway settings page after a few minutes. When the warning becomes a green check, open `https://no-mud.ink`.

**You should see:** the same **No Mud, No Lotus** home page as the temporary Railway address, with a padlock in the browser. Open a lesson. Reloading that lesson still shows the lesson. Another browser starts with no completed lessons.

The certificate can take a few minutes and sometimes up to an hour after the records are saved.

## After it is live

A later push to `main` starts a new Railway deploy when Source says **Auto deploys when pushed to GitHub**. Wait for that deploy to become **Active**, then reload `https://no-mud.ink`. An ordinary update needs no Namecheap change. A commit that only changes files outside the build, such as this guide, will not change what the site shows.

Before each push, this checkout runs a secret scan. If the scan finds a secret, the push is refused.

## If a page looks wrong

| What you see | What it usually means |
| --- | --- |
| **Could not load branches** or **Auto deploy unavailable** | The Railway account is not connected to GitHub, or the GitHub app cannot see this repository. Follow section 2. Do not disconnect the branch or eject the upstream repo |
| **Auto deploy is disabled** | The account is connected, but the switch is off. In Source, click **Enable**. The finished line is **Auto deploys when pushed to GitHub** |
| A push does not start a deploy | Source does not say **Auto deploys when pushed to GitHub**. Follow section 2. **Update** under **Upstream Repo** publishes the commits GitHub already has, and leaves the switch unchanged |
| **Invalid GitHub OAuth callback** | The login return page was stale. Close it and sign in again from [railway.com](https://railway.com), then connect GitHub from the account page |
| `fatal: not in a git directory` during `npm install` | The install tried to set the local git hook. Railway has no `.git` directory. Deploy the latest `main`, where that step is skipped outside a checkout |
| Deploy failed before `npm start`, or the log never shows a build | In the service settings, set the build command to `npm run build` and the start command to `node server.mjs`, then redeploy |
| The build uses Node 22 or Node 24 | `engines.node` should be `>=26`. Confirm that line in `package.json`, then redeploy |
| The generated address does not load | The app is not answering on the detected port. Confirm `PORT` is not set in the service variables |
| A refreshed lesson shows a not-found page | The start command is not `node server.mjs`. Set it, then redeploy |
| **Waiting for DNS update** stays up for a long time | The Namecheap CNAME and TXT do not both match the records Railway is showing now. A missing TXT record is enough to cause this |
| The browser says the certificate name does not match | The certificate is still being issued. Wait, then reload `https://no-mud.ink` |
| Namecheap will not save a CNAME on `@` | Stop and keep the warning. Do not switch the record type |
