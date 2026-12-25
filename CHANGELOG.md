# Changelog

## 0.2.0 - 2026-12-25

- Added the official `setup.hostlinku.com` one-line installer matrix (Bash and PowerShell) for **OpenCode 2**, **Claude Code**, **Codex CLI**, **OpenClaw**, **Hermes Agent**, and **Pi**.
- Removed retired Economy mode references and updated active model IDs across all templates (`claude-sonnet-5-5`, `gpt-6-3-astra`, `deepseek-v4-1-flash`, `gemini-4-hydrogen`).
- Corrected `deepseek-v4-1-flash` vision/context limits (`1,048,576` context, `393,216` max output, `images: true`).
- Upgraded `scripts/verify-ide-endpoint.mjs` with `--models-only` (free check), `--gemini` (`/v1beta`), Dedicated/Performance tier counts, and `x-request-id` output.
- Updated Console URL (`console.hostlinku.cloud`), OpenCode 2 pointer (`@opencode/cli` / `hostlinku/hostlinku-opencode-starter`), and multilingual READMEs.

## 0.1.0 - 2026-11-18

- Initial release.
- Config templates in `configs/` for Zed (`zed-settings.json`), OpenCode (`opencode.json`), Codex CLI (`codex-config.toml`), and Continue (`continue-config.json`).
- Setup & troubleshooting matrix for Cursor, Cline, Roo Code, Zed, Codex CLI, OpenCode, and Continue.
- Dependency-free Node.js endpoint verifier (`scripts/verify-ide-endpoint.mjs`) checking `/v1/models`, `/v1/chat/completions`, and `/v1/responses`.
- Multilingual README (`en`, `id`, `ja`, `zh-CN`) and CI validation workflow.
