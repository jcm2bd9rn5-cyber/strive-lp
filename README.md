# Strive — BEAT YESTERDAY.

筋トレ記録アプリ Strive の日本語ランディングページ。React、TypeScript、Viteで構成し、ビルド時にHTMLを生成します。記録デモの数値はページ内のメモリだけに保持します。アプリのアカウントやデータベースへの接続はありません。

## 開発

Node.js 22.12以降とnpmを使います。動作確認環境はNode.js 26です。

```sh
npm ci
npm run dev
```

## 配信用ビルド

```sh
npm run build
npm run preview -- --port 4173
```

配信対象は `dist/` です。ルートパスでの公開を想定しています。既存のストアID、canonical、広告宣言、robots.txt、sitemap.xmlを引き継いでいます。Vercelのビルド設定は `vercel.json` にあります。本番反映はオーナー確認後に行います。

## 単体プレビュー

`npm run offline` は配信用ビルドに続けて、画像、フォント、コードを含む `dist/Strive.html` を生成します。ファイルをブラウザで開いて操作できます。ストアなど外部ページの閲覧には通信が必要です。

## 検証

プレビューを起動したまま別のターミナルで実行します。

```sh
npx playwright install chromium
npm test
npm run offline
BASE_URL="file://$PWD/dist/Strive.html" OUTPUT_DIR=test-results/offline npm test
```

テスト対象は画面幅320〜1440px、アプリ画像の切替と拡大、セット記録、休憩、分析、ランキング、FAQ、ストア導線、キーボード操作、動きの抑制、JavaScriptとWebGLの無効時表示です。既存のChromiumは `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH` で指定できます。

## 資料

[デザインと検証結果](DESIGN.md) · [編集箇所](CONTRIBUTING.md) · [素材の出典](THIRD_PARTY_LICENSES.md)

`design/` と `docs/content-notes.md` は旧版までの調査や実装記録です。現行の挙動は上記資料と `tests/verify.mjs` を参照してください。
