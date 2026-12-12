# GPT-6.3 Astra: Benchmarks Reais, Calculadora de Custo por Tarefa e Kit Multi-Model Conductor (2026)

[English](./README.md) · [简体中文](./README.zh-CN.md) · [日本語](./README.ja.md) · [Português (BR)](./README.pt-BR.md)

**Calculadora Interativa (GitHub Pages):** https://apimodels.github.io/gpt-6-3-astra-benchmarks/

Conjunto aberto de benchmarks ([`benchmarks.json`](./benchmarks.json)) e template TypeScript ([`starter/conductor.ts`](./starter/conductor.ts)) reunindo **18 avaliações independentes de desenvolvedores** sobre o **GPT-6.3 Astra** (`gpt-6.3-astra`, lançado pela OpenAI em 11/12/2026) frente ao Claude Opus 5.5, Claude Fable 5.2, Gemini 4 Neon e GPT-6.2 Sol.

- **MergeReady-Bench (20 repositórios OSS, 150 execuções):** **95% de confiabilidade** (vs 83% no Opus 5.5) e **55% de taxa de resolução**.
- **Economia real por tarefa:** Consome ~`45K` tokens de saída onde o Opus 5.5 gasta `173K` e o Fable 5.2 chega a `274K`, terminando builds **2,1x mais rápido** que o GPT-6.2 Astra.
- **Preço na APIMODELS (50% abaixo da tabela oficial `$8/$40`):** **`$4.00` entrada / `$20.00` saída / `$0.20` cache** por 1M de tokens (até `272K` de entrada; chamadas com falha custam `$0`).
- **Página do Modelo & Docs:** https://apimodels.app/pt/models/gpt-6.3-astra · https://apimodels.app/pt/docs/llm
