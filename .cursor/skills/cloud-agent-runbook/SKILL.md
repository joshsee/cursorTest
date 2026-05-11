---
name: cloud-agent-runbook
description: Practical setup, execution, and testing workflow for Cursor Cloud agents working in this codebase.
---

# Cloud Agent Runbook

Use this skill when a Cloud agent needs to run, test, or debug this repository. Keep it short, concrete, and updated as soon as new setup or testing knowledge is discovered.

## Repository baseline

This repo is currently a minimal starter with `README.md` and no committed application manifest such as `package.json`, `pyproject.toml`, `go.mod`, or `Cargo.toml`.

Before changing code:

1. Run `git status --short` and preserve unrelated user changes.
2. Check the current branch and create a `cursor/...` feature branch when starting from `main`.
3. Inspect `README.md` and any newly added manifests before assuming a framework or test runner.
4. Treat untracked generated files, such as `package-lock.json` without a matching `package.json`, as pre-existing unless your task requires them.

Current smoke checks:

- `git diff --check` verifies Markdown and config edits do not introduce whitespace errors.
- `git status --short` verifies only intentional files are staged or committed.

## Authentication and secrets

No application login flow or checked-in secret template exists yet.

When auth is introduced:

1. Prefer documented local or test credentials from `README.md`, `AGENTS.md`, `.env.example`, or the relevant service docs.
2. Never commit real secrets, tokens, cookies, or generated session files.
3. If a browser login is required for manual testing, use the Cloud browser session and record only the behavior being tested.
4. If a CLI login is required, document the exact command, required environment variables, and how to verify the login.

Testing workflow:

- Confirm the app or CLI rejects unauthenticated access where expected.
- Confirm the documented test account or mocked identity can reach the target workflow.
- Save only final walkthrough artifacts that demonstrate successful behavior.

## Feature flags and environment toggles

No feature flag system is present yet.

When flags are added:

1. Document the source of truth: environment variable, config file, remote flag service, database seed, or in-app admin UI.
2. Include exact Cloud-safe setup commands, for example `FEATURE_X=true npm run dev`, only after those commands exist.
3. Prefer local mocks or deterministic test config over depending on production flag services.
4. Reset temporary flag overrides after testing unless the task requires the change.

Testing workflow:

- Run the target workflow once with the flag disabled and once with it enabled.
- Capture logs, screenshots, or tests proving the expected behavior changed only behind the flag.
- Add new commands or mock setup steps to this skill immediately after discovering them.

## Frontend or web app area

No frontend entrypoint is committed yet.

When a frontend appears:

1. Identify the package manager from committed files: `package-lock.json` for npm, `pnpm-lock.yaml` for pnpm, or `yarn.lock` for Yarn.
2. Install dependencies with the matching package manager only when needed.
3. Start the app using the committed script, usually one of `npm run dev`, `pnpm dev`, or `yarn dev`.
4. Use `computerUse` for UI testing and create a short walkthrough video for user-facing UI changes.

Testing workflow:

- Run the focused frontend test command, such as `npm test`, `npm run test`, or the package-specific equivalent.
- Run lint or typecheck if those scripts are present.
- Manually test the changed route or component in the browser.
- Verify the browser console and dev server logs do not show new errors.

## Backend or API area

No backend service entrypoint is committed yet.

When a backend appears:

1. Identify the runtime from committed manifests, such as `pyproject.toml`, `requirements.txt`, `go.mod`, `Cargo.toml`, `pom.xml`, or `package.json`.
2. Start required local dependencies using the repo's documented command before adding ad hoc service setup.
3. Prefer local test databases, mocks, or containers documented in the repo.
4. Document any required ports, seed commands, migrations, and health-check URLs here.

Testing workflow:

- Run the focused unit or integration test for the changed endpoint or service.
- Start the server and hit the health check or changed endpoint with a local request.
- Verify logs show the request path exercised the changed code.
- If external services are unavailable, mock them using the repo's existing test helpers and document the mock setup.

## Documentation and repo configuration area

Use this workflow for README, skill, agent instruction, and config-only changes.

Testing workflow:

1. Read the edited file after writing it to verify the instructions are self-contained.
2. Run `git diff --check`.
3. If the file has structured metadata, verify required fields are present and match the directory name.
4. Check `git status --short` before committing so unrelated files stay unstaged.

## Updating this skill

Update this skill whenever an agent discovers a repeatable setup, login, feature flag, test, mock, seed, migration, or debugging trick.

When updating:

1. Add the concrete command or workflow under the relevant codebase area.
2. Include the prerequisite that made the command work, such as a port, environment variable, mock service, or seed step.
3. Remove obsolete instructions instead of keeping conflicting alternatives.
4. Keep examples Cloud-safe: no private tokens, personal accounts, or production-only credentials.
5. Prefer short workflows that the next agent can execute immediately.
