# public-release Specification

## Purpose

Publishes **No Mud, No Lotus** as a public open-source web app at `no-mud.ink`, with the existing third-party licenses left in place and a local gate that refuses to publish a detected secret.

## Requirements

### Requirement: Public source identity
The public source SHALL be the repository `jphartley/no-mud` on `main`. The package name SHALL be `no-mud`. The learner-facing name SHALL remain **No Mud, No Lotus**.

#### Scenario: Reading the public repository
- **WHEN** a reader opens the public source
- **THEN** the repository is `jphartley/no-mud`, the branch is `main`, and the package name is `no-mud`

#### Scenario: Opening the published app
- **WHEN** a learner opens the published app
- **THEN** the visible title is **No Mud, No Lotus**

### Requirement: Apache-2.0 grant for project work
The code and documentation written for this project SHALL be offered under the Apache-2.0 license with the copyright line `Copyright (c) 2026 Jeremy Hartley`.

#### Scenario: Reading the project license
- **WHEN** a reader opens the repository license
- **THEN** the license is Apache-2.0 and the copyright line is `Copyright (c) 2026 Jeremy Hartley`

### Requirement: Bundled font and audio licenses stay put
Each bundled font SHALL keep its SIL Open Font License (the open font license already beside that font). Each bundled audio source SHALL keep the license already recorded in the audio manifests.

#### Scenario: Inspecting a bundled font
- **WHEN** a reader opens a bundled font directory
- **THEN** the SIL Open Font License notice is present beside that font

#### Scenario: Inspecting starter audio provenance
- **WHEN** a reader opens the starter audio manifest
- **THEN** each declared source still names its existing license, including Apache-2.0 for the Vāgdhenu clips and public domain for the human recording of `ऋ` (*ṛ*)

### Requirement: Production site serves the built app
`https://no-mud.ink` SHALL serve the production build of **No Mud, No Lotus** over HTTPS (secure web). The knowledge base, OpenSpec files, and project scripts SHALL NOT be part of that site.

#### Scenario: Opening the custom domain
- **WHEN** a visitor opens `https://no-mud.ink`
- **THEN** the browser shows a valid certificate for that name and the **No Mud, No Lotus** learner app

#### Scenario: Requesting repository notes from the public site
- **WHEN** a visitor requests a knowledge-base page, an OpenSpec document, or a project script from the public site
- **THEN** the site does not serve that file

### Requirement: One custom domain
The published site SHALL use `no-mud.ink` as its custom domain. `www.no-mud.ink` SHALL NOT be configured.

#### Scenario: Checking the public names
- **WHEN** the live service's public names are inspected
- **THEN** `no-mud.ink` is configured and `www.no-mud.ink` is not

### Requirement: A push to main updates the live site
A push to `main` SHALL deploy that commit as the live site. A later app or guide update SHALL NOT require a domain-record change.

#### Scenario: Publishing a later commit
- **WHEN** a commit is pushed to `main` and that deploy becomes active
- **THEN** reloading `https://no-mud.ink` serves that commit's build

#### Scenario: Domain records stay put
- **WHEN** a later commit changes the app or its publishing guide
- **THEN** `no-mud.ink` keeps the same domain records

### Requirement: Domain verification values stay out of the repository
The repository SHALL NOT store this service's DNS (domain name system) target or its domain verification token.

#### Scenario: Reading the publishing guide
- **WHEN** a reader opens the publishing guide in the repository
- **THEN** the guide tells the reader to copy the records from the hosting screens and does not contain this service's DNS target or verification token

### Requirement: Local and generated files stay unpublished
The public repository SHALL NOT contain environment files, installed dependencies, build output, the local model cache, or generated graph output.

#### Scenario: Browsing the public repository
- **WHEN** a reader lists the public repository
- **THEN** it does not contain `.env` files, `node_modules/`, `dist/`, `.cache/`, or `graphify-out/`

### Requirement: A detected secret is not published
A push from this project's checkout SHALL be refused when the scan detects a secret, and that secret SHALL NOT reach the public repository. A push with no detected secret SHALL be allowed to proceed.

#### Scenario: Push containing a secret
- **WHEN** the scan detects a secret in the commits being pushed
- **THEN** the push is refused and the public repository does not receive that secret

#### Scenario: Clean push
- **WHEN** the scan detects no secret
- **THEN** the push is allowed to proceed

### Requirement: Production build uses Node 26
The production build SHALL run on Node 26, the current long-term support release.

#### Scenario: Building the published site
- **WHEN** the live site is built from `main`
- **THEN** the build runs on Node 26
