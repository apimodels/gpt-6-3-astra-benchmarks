/**
 * Multi-Model "Software Factory" Conductor Starter (inspired by @0xCodez & @mojeskoqq)
 *
 * Uses ONE single APIMODELS API key (https://api.apimodels.app/v1) to:
 *   1. Plan & slice a legacy migration ticket with `gpt-6.3-astra` ($4/$20, $0.20 cached)
 *   2. Execute isolated file slices in parallel with `gpt-6.2-sol` ($1/$5 — 75% lower cost)
 *   3. Run an independent hallucination/regression audit with `gemini-4-neon` ($1.80/$9)
 *
 * Run: APIMODELS_API_KEY=sk-... npx tsx starter/conductor.ts
 */

const BASE_URL = process.env.APIMODELS_BASE_URL ?? 'https://api.apimodels.app/v1'
const API_KEY = process.env.APIMODELS_API_KEY

if (!API_KEY) {
  console.error('Set APIMODELS_API_KEY (https://apimodels.app/console/keys)')
  process.exit(1)
}

async function chat(model: string, messages: { role: string; content: string }[], extra: Record<string, unknown> = {}) {
  const res = await fetch(`${BASE_URL}/chat/completions`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ model, messages, ...extra }),
  })
  if (!res.ok) throw new Error(`${model} HTTP ${res.status}: ${await res.text()}`)
  const data = (await res.json()) as { choices: { message: { content: string } }[]; usage?: unknown }
  return { text: data.choices[0]?.message?.content ?? '', usage: data.usage }
}

async function main() {
  const agentsMd = [
    '# AGENTS.md',
    '- Stack: TypeScript 5.9, Node 22 ESM, Vitest',
    '- NEVER MODIFY: .env*, prisma/migrations/, deploy scripts',
    '- HALT on AccessDenied or missing env; DONE = tsc --noEmit && test green',
  ].join('\n')

  console.log('1) Planning slices with gpt-6.3-astra ($4/$20, reasoning_effort=high)...')
  const plan = await chat(
    'gpt-6.3-astra',
    [
      { role: 'system', content: `${agentsMd}\nReturn JSON with { "slices": [{ "file": string, "spec": string }] }.` },
      { role: 'user', content: 'Migrate a CommonJS rate-limiter utility and its unit test to TypeScript ESM.' },
    ],
    { reasoning_effort: 'high', response_format: { type: 'json_object' } },
  )
  const parsed = JSON.parse(plan.text) as { slices: { file: string; spec: string }[] }

  console.log(`2) Executing ${parsed.slices.length} slices concurrently on gpt-6.2-sol ($1/$5)...`)
  const drafts = await Promise.all(
    parsed.slices.map((s) =>
      chat('gpt-6.2-sol', [
        { role: 'system', content: agentsMd },
        { role: 'user', content: `Implement ${s.file}: ${s.spec}` },
      ], { reasoning_effort: 'medium' }),
    ),
  )

  console.log('3) Cross-verifying merged diff with gemini-4-neon ($1.80/$9)...')
  const review = await chat('gemini-4-neon', [
    { role: 'system', content: 'Audit the proposed TypeScript ESM migration for edge-case bugs or missing exports.' },
    { role: 'user', content: drafts.map((d) => d.text).join('\n\n---\n\n') },
  ])
  console.log('\n=== Independent Gemini 4 Neon Review ===\n' + review.text)
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
})
