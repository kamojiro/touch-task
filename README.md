# Touch Task

タッチタスクは、大きなタスクを少しずつ進めることに特化したタスク管理PWAアプリケーションです。

## 🎯 コンセプト

従来のTODOアプリが「完了/未完了」の二値で管理するのに対し、「手をつけた回数（タッチ）」という継続的なエンゲージメントを可視化することで、タスクへの取り組みを促進します。

## 🛠️ 技術スタック

- **フレームワーク**: Vite + React + TypeScript
- **UI**: Tailwind CSS v4
- **状態管理**: Zustand
- **データ永続化**: Dexie (IndexedDB)
- **PWA**: vite-plugin-pwa
- **ユーティリティ**:
  - date-fns（日付操作）
  - react-swipeable（スワイプ操作）
  - react-router-dom（ルーティング）

## 📦 開発環境のセットアップ

### 必要な環境

- Node.js 20.x以上
- npm

### インストール

```bash
# 依存関係のインストール
npm install

# 開発サーバーの起動
npm run dev
```

## 🔧 利用可能なスクリプト

- `npm run dev` - 開発サーバーを起動
- `npm run build` - 本番用ビルドを作成
- `npm run preview` - ビルドしたアプリのプレビュー
- `npm run lint` - ESLintでコードをチェック
- `npm run lint:fix` - ESLintで自動修正
- `npm run format` - Prettierでコードをフォーマット
- `npm run format:check` - Prettierでフォーマットをチェック

## 📝 開発ツール

### Linter & Formatter

- **ESLint**: コード品質チェック（Flat Config形式）
- **Prettier**: コードフォーマッター
- **EditorConfig**: エディタ設定の統一

### VSCode 推奨拡張機能

- ESLint (dbaeumer.vscode-eslint)
- Prettier (esbenp.prettier-vscode)
- Tailwind CSS IntelliSense (bradlc.vscode-tailwindcss)
- EditorConfig (editorconfig.editorconfig)

### CI/CD

GitHub Actionsを使用して、以下のチェックを自動実行：

- ESLintによるコード品質チェック
- Prettierによるフォーマットチェック
- TypeScriptの型チェック
- ビルドの成功確認

## 🚀 主な機能（予定）

### Phase 1: MVP
- タスク作成・編集・削除
- ワンタップでタッチ記録
- ダブルタップでタッチ取り消し
- タッチ回数による視覚的フィードバック
- 基本的なフィルタとソート

### Phase 1.5
- カレンダー表示
- 統計情報
- アーカイブ機能

### Phase 2
- 目標タッチ数設定
- タッチ時のメモ・作業時間記録
- データエクスポート/インポート

## 📄 ライセンス

MIT

## 🔗 参考リンク

- [Vite](https://vitejs.dev/)
- [React](https://react.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
