# Todoアプリ

## アプリ概要

React + Viteで作成したTodo管理アプリです。

Todoの追加・削除・完了状態の切り替え・フィルタリング機能を実装しています。
また、カスタムフック（useTodo）を利用してTodoに関する状態管理とロジックを分離し、コンポーネントをシンプルに保つ構成を意識しました。

localStorageを利用してTodoデータを保存し、ページをリロードしても状態が保持されます。

## 使用技術

- React 19.2.6
- Vite 8.0.12
- JavaScript (ES2022)

## 機能一覧

### 必須機能
- [x] Todoの追加（空文字は追加不可）
- [x] Todo一覧の表示
- [x] Todoの完了／未完了トグル
- [x] Todoの削除

### 推奨機能
- [x] フィルタリング（すべて／未完了／完了済み）
- [x] 未完了件数の表示
- [x] 完了済みTodoの取り消し線表示

### 発展機能
- [x] localStorageによるtodoの永続化
- [x] カスタムフックによる状態管理の分離

<!-- 実装した発展要件があればここに追記 -->

## 起動手順

```bash
# 依存関係のインストール
npm install

# 開発サーバーの起動
npm run dev
```

ブラウザで `http://localhost:5173` を開いてください。

## コンポーネント構成

```
src/
├── components/
|   |── AddTodoForm.jsx
|   |── FilterBar.jsx
|   |── TodoItem.jsx
|   |── TodoList.jsx
|   |__ TodoItem.module.css
|    
├── hooks
|    |__useTodo.js
|
├── App/jsx
|__ main.jsx
    
```

## 工夫した点


- Todo関連の状態管理とロジックをカスタムフック（useTodo）へ切り出し、App.jsxの責務を減らした
- localStorageとuseEffectを利用し、Todoデータを自動保存するようにした
- Todoの更新時は既存データを直接変更せず、スプレッド演算子を利用して新しい配列・オブジェクトを作成した

## 今後の改善点

- バリデーション表示
- Todoの編集機能
- 全完了、全削除ボタン