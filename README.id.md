# Hub Setup Multi-IDE & CLI Agent Hostlinku

[![CI](https://github.com/dyocodes/hostlinku-ide-setup/actions/workflows/ci.yml/badge.svg)](https://github.com/dyocodes/hostlinku-ide-setup/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

[English](README.md) | **Bahasa Indonesia** | [日本語](README.ja.md) | [简体中文](README.zh-CN.md)

Template konfigurasi, installer satu baris resmi `setup.hostlinku.com` (Bash & PowerShell), dan skrip verifikasi endpoint untuk **Cursor**, **Cline / Roo Code**, **Zed**, **Codex CLI**, **OpenCode 2**, **Continue**, **OpenClaw**, **Hermes Agent**, dan **Pi**.

> Untuk plugin dinamis OpenCode 2, lihat [hostlinku/hostlinku-opencode-starter](https://github.com/hostlinku/hostlinku-opencode-starter).

## Installer satu baris (`setup.hostlinku.com`)

| Agent CLI | Bash (macOS/Linux/WSL) | PowerShell (Windows) |
|---|---|---|
| **OpenCode 2** | `curl -fsSL https://setup.hostlinku.com/opencode.sh \| bash` | `irm https://setup.hostlinku.com/opencode.ps1 \| iex` |
| **Claude Code** | `curl -fsSL https://setup.hostlinku.com/claudecode.sh \| bash` | `irm https://setup.hostlinku.com/claudecode.ps1 \| iex` |
| **Codex CLI** | `curl -fsSL https://setup.hostlinku.com/codex.sh \| bash` | `irm https://setup.hostlinku.com/codex.ps1 \| iex` |
| **OpenClaw** | `curl -fsSL https://setup.hostlinku.com/openclaw.sh \| bash` | `irm https://setup.hostlinku.com/openclaw.ps1 \| iex` |
| **Hermes Agent** | `curl -fsSL https://setup.hostlinku.com/hermes.sh \| bash` | `irm https://setup.hostlinku.com/hermes.ps1 \| iex` |
| **Pi** | `curl -fsSL https://setup.hostlinku.com/pi.sh \| bash` | `irm https://setup.hostlinku.com/pi.ps1 \| iex` |

## Cek API key (tanpa biaya)

Buat key di [Hostlinku Console](https://console.hostlinku.cloud/api-keys/). Satu API key mengakses seluruh model aktif **Dedicated** (direct GPU) dan **Performance**.

```bash
HOSTLINKU_API_KEY=sk-your-api-key node scripts/verify-ide-endpoint.mjs --models-only
HOSTLINKU_API_KEY=sk-your-api-key node scripts/verify-ide-endpoint.mjs --gemini
```

## Lisensi

[MIT](LICENSE)
