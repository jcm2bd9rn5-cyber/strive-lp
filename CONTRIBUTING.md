# 編集ガイド

| 内容 | ファイル |
|---|---|
| ストアと問い合わせのリンク、アプリ画像 | src/content.ts |
| 見出し・実績・画面切替 | src/components/Hero.tsx |
| ヘッダー・ダウンロード・QRコード | src/components/Shared.tsx |
| 記録と休憩・分析・ランキング | src/components/ProductJourney.tsx、Growth.tsx、Competition.tsx |
| 質問・開発ストーリー・フッター | src/components/FAQ.tsx、Closing.tsx |
| 配色・レイアウト | src/style.css、src/faq.css |
| OGP・検索情報 | index.html、public/assets/strive-og.jpg |
| 動作確認 | tests/verify.mjs |

新しい実績は確認時点と出典を添えてください。ストアIDを変えるときは、index.htmlの構造化データとアプリバナー、テストも更新してください。変更後は[README](README.md)の手順でビルドと動作確認を行います。
