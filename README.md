# Hostlinku Multi-IDE & CLI Agent Setup Hub

[![CI](https://github.com/dyocodes/hostlinku-ide-setup/actions/workflows/ci.yml/badge.svg)](https://github.com/dyocodes/hostlinku-ide-setup/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

**English** | [Bahasa Indonesia](README.id.md) | [日本語](README.ja.md) | [简体中文](README.zh-CN.md)

Configuration templates, official `setup.hostlinku.com` one-line installers (Bash & PowerShell), and an endpoint verifier for connecting **Cursor**, **Cline / Roo Code**, **Zed**, **Codex CLI**, **OpenCode 2**, **Continue**, **OpenClaw**, **Hermes Agent**, and **Pi** to [Hostlinku](https://hostlinku.com).

> For the dynamic OpenCode 2 provider plugin itself, see [hostlinku/hostlinku-opencode-starter](https://github.com/hostlinku/hostlinku-opencode-starter). This repo covers multi-editor setup, installer commands, and endpoint diagnostics.

## Official one-line installers (`setup.hostlinku.com`)

| Agent CLI | macOS / Linux / WSL (Bash) | Windows (PowerShell) |
|---|---|---|
| **OpenCode 2** (`@opencode/cli`) | `curl -fsSL https://setup.hostlinku.com/opencode.sh \| bash` | `irm https://setup.hostlinku.com/opencode.ps1 \| iex` |
| **Claude Code** | `curl -fsSL https://setup.hostlinku.com/claudecode.sh \| bash` | `irm https://setup.hostlinku.com/claudecode.ps1 \| iex` |
| **Codex CLI** | `curl -fsSL https://setup.hostlinku.com/codex.sh \| bash` | `irm https://setup.hostlinku.com/codex.ps1 \| iex` |
| **OpenClaw** | `curl -fsSL https://setup.hostlinku.com/openclaw.sh \| bash` | `irm https://setup.hostlinku.com/openclaw.ps1 \| iex` |
| **Hermes Agent** | `curl -fsSL https://setup.hostlinku.com/hermes.sh \| bash` | `irm https://setup.hostlinku.com/hermes.ps1 \| iex` |
| **Pi** | `curl -fsSL https://setup.hostlinku.com/pi.sh \| bash` | `irm https://setup.hostlinku.com/pi.ps1 \| iex` |

> OpenCode 2 requires `git` on `PATH` and uses `@opencode/cli` (not `opencode-ai` v1). OpenClaw prompts for your API key directly via `openclaw models auth paste-api-key --provider hostlinku`.

## Base URL cheat sheet

| Client | Mode | Base URL | Template |
|---|---|---|---|
| **Cursor** | Override OpenAI Base URL | `https://api.hostlinku.com/v1` | UI settings |
| **Cline / Roo Code** | OpenAI Compatible *(recommended)* | `https://api.hostlinku.com/v1` | UI settings |
| **Cline / Roo Code** | Anthropic (custom base URL) | `https://api.hostlinku.com` *(no `/v1`)* | UI settings |
| **Zed** | `openai_compatible.hostlinku` | `https://api.hostlinku.com/v1` | [`configs/zed-settings.json`](configs/zed-settings.json) |
| **Codex CLI** | Custom provider (`wire_api = "responses"`) | `https://api.hostlinku.com/v1` | [`configs/codex-config.toml`](configs/codex-config.toml) |
| **OpenCode 2** | `@ai-sdk/openai-compatible` (static fallback) | `https://api.hostlinku.com/v1` | [`configs/opencode.json`](configs/opencode.json) |
| **Continue** | `openai` | `https://api.hostlinku.com/v1` | [`configs/continue-config.json`](configs/continue-config.json) |

## Verify your key

Create a key in the [Hostlinku Console](https://console.hostlinku.cloud/api-keys/). One key accesses all active **Dedicated** (direct GPU) and **Performance** models.

```bash
# Free discovery check (counts Dedicated vs Performance models, zero spend)
HOSTLINKU_API_KEY=sk-your-api-key node scripts/verify-ide-endpoint.mjs --models-only

# Full Chat + Responses check (incurs minimal token usage)
HOSTLINKU_API_KEY=sk-your-api-key node scripts/verify-ide-endpoint.mjs

# Include Google Gemini Native (/v1beta) check
HOSTLINKU_API_KEY=sk-your-api-key node scripts/verify-ide-endpoint.mjs --gemini
```

## Troubleshooting

| Symptom | Cause & Fix |
|---|---|
| `401 UNAUTHORIZED` | Whitespace in key, revoked key, or `HOSTLINKU_API_KEY` not exported before starting IDE/CLI. |
| `404` on every request | Missing `/v1` on OpenAI-compatible URL, or extra `/v1` on Anthropic/Gemini URLs. |
| `404 MODEL_NOT_FOUND` | Retired or misspelled slug. Run `--models-only` or check `GET /v1/models`. |
| `400 max_tokens` | Output limit exceeds the model's `maxOutputTokens` (e.g. `128000` for Claude/GPT, `393216` for DeepSeek V4.1 Flash). |
| Cursor streaming stalls | Set *HTTP Compatibility Mode* to **HTTP/1.1**. |

## Links

- Integrations docs: <https://docs.hostlinku.com/integrations>
- Claude Code setup repo: <https://github.com/dyocodes/hostlinku-claude-code-setup>
- OpenAPI 3.1 & Postman: <https://github.com/dyocodes/hostlinku-openapi>
- Live Status: <https://status.hostlinku.com>

## License

[MIT](LICENSE)
