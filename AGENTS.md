# AGENTS.md

ローカルファーストな TODO アプリです。

## コマンド

開発ツールは [Vite+](https://viteplus.dev/)（`vp`）に統一しています。ESLint・Prettier・Vitest などを直接実行せず、次のスクリプトを使ってください。

| 目的                                 | コマンド                   |
| ------------------------------------ | -------------------------- |
| 開発サーバー                         | `pnpm run dev`             |
| フォーマットの確認・lint・型チェック | `pnpm run check`           |
| 自動フォーマット                     | `pnpm run format`          |
| テスト                               | `pnpm run test`            |
| ビルド                               | `pnpm run build`           |
| Storybook の開発サーバー             | `pnpm run storybook`       |
| Storybook のビルド                   | `pnpm run build-storybook` |

変更を終える前に `check`・`test`・`build` を通してください。Storybook に関わる変更なら `build-storybook` も通してください。CI（`.github/workflows/ci.yml`）はこの 4 つを実行します。

## コーディング規約

- JSDoc以外のコメントは原則として書かない。変更の背景はコミットメッセージに書き、振る舞いはテストコードで表す。

## スタイル

- destyle.css でブラウザのデフォルトスタイルをすべてリセットしています。見出しやボタンも素の状態なので、必要な見た目は明示的に指定してください。
- グローバル CSS を追加するときは、`src/main.tsx` と `.storybook/preview.ts` の両方で読み込んでください。Storybook でも本番と同じ見た目にするためです。

## Storybook

- ストーリーはコンポーネントと同じディレクトリに `*.stories.tsx` として置く。

## テスト

- このプロジェクトにおいては、書く必要はない

## Git と GitHub

- ブランチ名は `<type>/<内容>`（例: `chore/initial-setup`）。
- コミットメッセージは Conventional Commits の type（英語）に日本語の説明を続ける（例: `docs: README をプロジェクトのタイトルのみに変更`）。
