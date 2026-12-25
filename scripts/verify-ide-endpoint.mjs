#!/usr/bin/env node
// Verifies Hostlinku IDE & coding-agent endpoints (zero dependencies, Node >= 18):
//   1. GET /v1/models (free discovery; counts Dedicated vs Performance models)
//   2. POST /v1/chat/completions (Cursor, Cline, Roo Code, Zed, OpenCode, Continue, Pi, OpenClaw, Hermes)
//   3. POST /v1/responses (Codex CLI wire_api="responses", stateless)
//   4. POST /v1beta/models/{model}:generateContent (optional with --gemini)
//
// Usage:
//   HOSTLINKU_API_KEY=sk-... node scripts/verify-ide-endpoint.mjs --models-only   (free, no spend)
//   HOSTLINKU_API_KEY=sk-... node scripts/verify-ide-endpoint.mjs                 (chat + responses)
//   HOSTLINKU_API_KEY=sk-... node scripts/verify-ide-endpoint.mjs --gemini        (adds Gemini /v1beta check)

const args = process.argv.slice(2);
if (args.includes("--help") || args.includes("-h")) {
  console.log(`Usage: HOSTLINKU_API_KEY=sk-... node scripts/verify-ide-endpoint.mjs [options]
  --models-only   Check GET /v1/models only (free, no token charge)
  --gemini        Also verify POST /v1beta/models/{geminiModel}:generateContent
  --help, -h      Show this help`);
  process.exit(0);
}

const apiKey = process.env.HOSTLINKU_API_KEY;
if (!apiKey) {
  console.error("Set HOSTLINKU_API_KEY before running (see .env.example).");
  process.exit(1);
}

const modelsOnly = args.includes("--models-only");
const checkGemini = args.includes("--gemini");
const base = (process.env.HOSTLINKU_BASE_URL ?? "https://api.hostlinku.com")
  .replace(/\/+$/, "")
  .replace(/\/v1(?:beta)?$/, "");
const model = process.env.HOSTLINKU_MODEL ?? "gpt-6-3-astra";
const geminiModel = process.env.HOSTLINKU_GEMINI_MODEL ?? "gemini-4-hydrogen";
const headers = {
  "Content-Type": "application/json",
  Authorization: `Bearer ${apiKey}`,
  "User-Agent": "hostlinku-ide-setup/0.2.0",
};

// 1. Model discovery (free)
const modelsRes = await fetch(`${base}/v1/models`, { headers });
if (!modelsRes.ok) {
  console.error(`GET /v1/models failed HTTP ${modelsRes.status}: ${await modelsRes.text()}`);
  process.exit(1);
}
const modelsData = await modelsRes.json();
const items = modelsData.data ?? [];
const dedicated = items.filter((m) => m.service_mode === "dedicated").length;
const performance = items.filter((m) => m.service_mode === "performance").length;
const slugs = items.map((m) => m.id);
console.log(
  `GET /v1/models OK: ${slugs.length} models (dedicated=${dedicated}, performance=${performance}, has ${model}: ${slugs.includes(model)})`
);

if (modelsOnly) process.exit(0);

// 2. Chat Completions
const chatRes = await fetch(`${base}/v1/chat/completions`, {
  method: "POST",
  headers,
  body: JSON.stringify({
    model,
    max_tokens: 64,
    messages: [{ role: "user", content: "Reply with exactly two words: chat ok." }],
  }),
});
if (!chatRes.ok) {
  console.error(`POST /v1/chat/completions failed HTTP ${chatRes.status} (x-request-id=${chatRes.headers.get("x-request-id") ?? "-"}): ${await chatRes.text()}`);
  process.exit(1);
}
const chatData = await chatRes.json();
console.log(
  `POST /v1/chat/completions OK (x-request-id=${chatRes.headers.get("x-request-id") ?? "-"}):`,
  chatData.choices?.[0]?.message?.content?.trim()
);

// 3. Responses API (Codex CLI)
const respRes = await fetch(`${base}/v1/responses`, {
  method: "POST",
  headers,
  body: JSON.stringify({
    model,
    max_output_tokens: 256,
    store: false,
    input: "Reply with exactly two words: responses ok.",
  }),
});
if (!respRes.ok) {
  console.error(`POST /v1/responses failed HTTP ${respRes.status} (x-request-id=${respRes.headers.get("x-request-id") ?? "-"}): ${await respRes.text()}`);
  process.exit(1);
}
const respData = await respRes.json();
const msg = respData.output?.find((item) => item.type === "message");
const text = msg?.content?.find((part) => part.type === "output_text")?.text ?? `(status: ${respData.status})`;
console.log(
  `POST /v1/responses OK (x-request-id=${respRes.headers.get("x-request-id") ?? "-"}):`,
  text.trim()
);

// 4. Optional Gemini Native check
if (checkGemini) {
  const gemRes = await fetch(`${base}/v1beta/models/${encodeURIComponent(geminiModel)}:generateContent`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-goog-api-key": apiKey,
      "User-Agent": "hostlinku-ide-setup/0.2.0",
    },
    body: JSON.stringify({
      contents: [{ role: "user", parts: [{ text: "Reply with exactly two words: gemini ok." }] }],
      generationConfig: { maxOutputTokens: 256 },
    }),
  });
  if (!gemRes.ok) {
    console.error(`POST /v1beta generateContent failed HTTP ${gemRes.status}: ${await gemRes.text()}`);
    process.exit(1);
  }
  const gemData = await gemRes.json();
  const gText = (gemData.candidates?.[0]?.content?.parts ?? []).map((p) => p.text ?? "").join("");
  console.log(
    `POST /v1beta/${geminiModel}:generateContent OK (x-request-id=${gemRes.headers.get("x-request-id") ?? "-"}):`,
    gText.trim()
  );
}
