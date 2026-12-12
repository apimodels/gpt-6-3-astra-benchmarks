# GPT-6.3 Astra 開発者ベンチマーク・タスク単価計算機・マルチモデル Conductor キット (2026)

[English](./README.md) · [简体中文](./README.zh-CN.md) · [日本語](./README.ja.md) · [Português (BR)](./README.pt-BR.md)

**インタラクティブ計算機 (GitHub Pages):** https://apimodels.github.io/gpt-6-3-astra-benchmarks/

OpenAI の最新フラッグシップ **GPT-6.3 Astra** (`gpt-6.3-astra`、2026年12月11日公開) に関する **18件の独立開発者レビュー・コーディング移行実測** ([`benchmarks.json`](./benchmarks.json)) と、単一 API キーで `gpt-6.3-astra` (`$4/$20`、公式価格の半額) + `gpt-6.2-sol` (`$1/$5`) + `gemini-4-neon` (`$1.80/$9`) を組み合わせる Conductor 実装サンプル ([`starter/conductor.ts`](./starter/conductor.ts)) です。

- **MergeReady-Bench (20 OSS リポジトリ・150 実行):** 信頼性 **95%** (Claude Opus 5.5 は 83%)、解決率 **55%** でトップタイ。
- **出力トークン消費を大幅削減:** 同一コーディング課題で Astra 約 `45K` 出力トークンに対し Opus 5.5 は `173K`、Claude Fable 5.2 は `274K` を消費。GPT-6.2 Astra 比でビルド速度 **2.1倍**。
- **APIMODELS 料金 (公式 `$8/$40` の 50% OFF):** `<=272K` 入力時は **`$4.00` 入力 / `$20.00` 出力 / `$0.20` キャッシュ** (100万トークンあたり、失敗リクエスト `$0`)。
- **モデルページ & API ドキュメント:** https://apimodels.app/ja/models/gpt-6.3-astra · https://apimodels.app/ja/docs/llm
