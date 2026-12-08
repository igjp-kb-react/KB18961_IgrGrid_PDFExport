# IgrGrid – PDF へエクスポートすると日本語が文字化けする

Ignite UI for React の `IgrGrid` から PDF へエクスポートしたときに、日本語が文字化けする問題を解消するサンプルです。

PDF エクスポートは既定で Helvetica フォントを使うため、日本語が文字化けします。このサンプルでは、日本語フォント (Noto Sans JP) を Base64 文字列にして、エクスポートオプションの `customFont` に設定しています。

詳しい解説は、KB 記事「[IgrGrid – PDF へエクスポートすると日本語が文字化けする](https://kb.jp.infragistics.com/?p=18961)」を参照してください。

## ポイント

- `IgrGridToolbarExporter` の `exportPDF` を `true` にして、PDF エクスポートを有効にします。
- `IgrGridToolbarExporter` の `onExportStarted` に、[src/App.tsx](src/App.tsx) の `handleExportStarted` を指定します。
- `handleExportStarted` が、PDF エクスポート時に `customFont` を設定します。
- [src/notoSansJpFont.ts](src/notoSansJpFont.ts) は、読み込まれた時点でフォントのフェッチと Base64 への変換を始め、その Promise を公開します。
- エクスポートボタンを描画する `PdfExporter` コンポーネントは、React 19 の `use` でその Promise を待ちます。`Suspense` で囲んでいるため、フォントの読み込みが終わるまで、エクスポートボタンは表示されません。

## 実行方法

Node.js をインストールした環境で、次のコマンドを実行します。`@infragistics/igniteui-react-grids` は Infragistics のライセンス版 npm フィードから取得するため、事前に npm のレジストリ認証を設定しておく必要があります。

```powershell
npm ci
npm run dev
```

## フォントについて

`public/fonts` フォルダーに、[Noto Sans JP](https://fonts.google.com/noto/specimen/Noto+Sans+JP) の `NotoSansJP-Regular.ttf` を同梱しています。ライセンスは SIL Open Font License です。詳しくは、同じフォルダーの `OFL.txt` と `README.txt` を参照してください。
