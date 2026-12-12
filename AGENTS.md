# AGENTS.md

ローカルファーストな TODO アプリです。

## 構成

pnpm workspace のモノレポです。2 つのアプリケーションがあり、それぞれにフロントエンド（Vite + React）とバックエンド（Node + Hono）があります。

| ディレクトリ                     | パッケージ名                 | ポート                  |
| -------------------------------- | ---------------------------- | ----------------------- |
| `apps/local-first-app/frontend`  | `@local-first-app/frontend`  | 5173（Storybook: 6006） |
| `apps/local-first-app/backend`   | `@local-first-app/backend`   | 3000（環境変数 `PORT`） |
| `apps/server-first-app/frontend` | `@server-first-app/frontend` | 5174（Storybook: 6007） |
| `apps/server-first-app/backend`  | `@server-first-app/backend`  | 3001（環境変数 `PORT`） |

- tsconfig・Vite・lint・フォーマット・Storybook・Stylelint の共通設定は `packages/config`（`@packages/config`）に置いています。各パッケージの tsconfig は `extends` で、`vite.config.ts` は `mergeConfig` で共通設定を読み込み、パッケージ固有の設定だけを書いてください。`.storybook/main.ts` と `.storybook/preview.ts` は共通設定を再エクスポートし、`preview.ts` ではグローバル CSS だけを読み込んでください。設定ファイルは `.ts` で書いてください（tsconfig は TypeScript が JSON しか読めないため `.json`）。
- lint（型チェックを含む）とフォーマットは、各パッケージのスクリプトでパッケージごとに実行します（`lint` は `vp lint`、`fmt` は `vp fmt`、`fmt:check` は `vp fmt --check`）。ルートも 1 つのパッケージとして扱い、ルートのこれらのスクリプトはルート直下のファイルだけを対象にしています。設定は `packages/config/lint`・`packages/config/fmt` に書き、`packages/config/vite` の共通設定を通して各パッケージの `vite.config.ts` に読み込まれます。パッケージ固有の設定は各パッケージの `vite.config.ts` の `lint.overrides`・`fmt.overrides` に書いてください（`mergeConfig` は配列を連結するため、`lint.rules` の値を直接上書きできません）。`vp check` はどこで実行してもルートの設定を使うので、パッケージの lint やフォーマットの確認には使わないでください。
- CSS は Vite+ で lint できないため Stylelint を使っています。CSS を置くパッケージには `stylelint.config.ts` を置いて `packages/config` の共通設定を読み込み、パッケージ固有の例外だけを書いてください。`lint` スクリプトでは `vp lint` と一緒に `stylelint "**/*.css"` を実行します（server-first-app のフロントエンドは作業中のため対象外）。
- server-first-app のバックエンドは Node 組み込みの SQLite（`node:sqlite`）を使います。DB ファイルは `data/todo.sqlite`（環境変数 `DATABASE_PATH`）で、`vp run @server-first-app/backend#db:migrate` で作成・マイグレーションします。スキーマの変更は `src/db/migrations.ts` の末尾に追加してください。
- 依存パッケージのバージョンは `pnpm-workspace.yaml` の catalog で管理しています。追加するときは `pnpm add <パッケージ> --filter <パッケージ名>` を使ってください。

## コマンド

開発ツールは [Vite+](https://viteplus.dev/)（`vp`）に統一しています。ESLint・Prettier・Vitest などを直接実行せず、ルートで次のスクリプトを使ってください。

| 目的                                        | コマンド                          |
| ------------------------------------------- | --------------------------------- |
| 開発サーバー（local-first-app の FE + BE）  | `pnpm run dev:local-first`        |
| 開発サーバー（server-first-app の FE + BE） | `pnpm run dev:server-first`       |
| フォーマットの確認・lint・型チェック        | `pnpm run check`                  |
| 自動フォーマット                            | `pnpm run format`                 |
| テスト                                      | `pnpm run test`                   |
| ビルド                                      | `pnpm run build`                  |
| Storybook の開発サーバー                    | `pnpm run storybook:local-first`  |
|                                             | `pnpm run storybook:server-first` |
| Storybook のビルド                          | `pnpm run build-storybook`        |

`check`・`format`・`test`・`build`・`build-storybook` は全パッケージに対して実行されます。`check` は結果をキャッシュするので、変更のないパッケージはやり直しません。1 つのパッケージだけで実行するときは `vp run <パッケージ名>#<スクリプト名>`（例: `vp run @local-first-app/backend#build`）を使ってください。

変更を終える前に `check`・`test`・`build` を通してください。Storybook に関わる変更なら `build-storybook` も通してください。CI（`.github/workflows/ci.yml`）はこの 4 つを実行します。

## コーディング規約

- JSDoc以外のコメントは原則として書かない。変更の背景はコミットメッセージに書き、振る舞いはテストコードで表す。
- `export default` は使わず、名前付きエクスポートにする。ただし `vite.config.ts` や `.storybook/main.ts`・`.storybook/preview.ts` など、ツールが default export を要求する設定ファイルは除く。
- `packages/ui` のコンポーネントは、コンポーネント名のフォルダを作り、本体を `index.tsx` に置く（例: `src/Button/index.tsx`）。CSS Modules とストーリーも同じフォルダに `index.module.css`・`index.stories.tsx` として置き、公開するものは `src/index.ts` から再エクスポートする。
- 1 つの `index.tsx` には 1 つのコンポーネントだけを宣言する。Compound Component の子や内部だけで使うコンポーネントは、親のフォルダの中にコンポーネント名のフォルダを作って置く（例: `src/Table/TableRow/index.tsx`）。oxlint の `react/no-multi-comp` で検査している。
- コンポーネントに `className`・`style` を渡さない。見た目はコンポーネントの props（`variant` など）で切り替え、配置や大きさは親の要素で決める。React Aria Components の部品にだけは渡してよく、`Aria` を付けた名前で import する（例: `Button as AriaButton`）。oxlint の `react/forbid-component-props` で検査している（server-first-app は対象外）。

## スタイル

- 全パッケージで共有するグローバル CSS は `packages/shared-styles`（`@packages/shared-styles`）に置いています。`reset.css`（リセット）・`tokens.css`（色・角丸・影・アニメーションの秒数・フォントなどのデザイントークンを CSS カスタムプロパティで定義）・`base.css`（ベーススタイルとユーティリティクラス）を、`global.css` がこの順に `@import` しています。読み込む側では `@packages/shared-styles/global.css` だけを読み込み、個別のファイルは読み込まないでください。共有のスタイルを追加するときは、ファイルを作って `global.css` に `@import` を足してください。
- TSX では寸法を数値で渡さず、CSS 側で `tokens.css` のトークンを使ってください。
- ホバー・押下・処理中などの状態は、表示するときは瞬時に、隠すときだけフェードアウトさせてください。トランジションは変化後の状態の指定で決まるので、元の状態にだけ `transition` を書き、表示後の状態では `transition-property` を絞るか `none` にします（例: `packages/ui` の Button）。
- `reset.css` は destyle.css でブラウザのデフォルトスタイルをすべてリセットしています。見出しやボタンも素の状態なので、必要な見た目は明示的に指定してください。
- グローバル CSS を追加するときは、各フロントエンドの `src/main.tsx` と `.storybook/preview.ts` の両方で読み込んでください（`packages/ui` は `.storybook/preview.ts` だけ）。Storybook でも本番と同じ見た目にするためです。アプリ固有のグローバル CSS は各フロントエンドの `src/index.css` に置いてください。

## Storybook

- ストーリーはコンポーネントと同じディレクトリに `*.stories.tsx` として置く。

## テスト

- このプロジェクトにおいては、書く必要はない

## Git と GitHub

- 基本的に main ブランチで作業を行うこと。
- コミットメッセージは Conventional Commits の type（英語）に日本語の説明を続ける（例: `docs: README をプロジェクトのタイトルのみに変更`）。
