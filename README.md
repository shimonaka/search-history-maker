# 検索履歴メーカー

名前を入れるだけで、その人が深夜に検索してそうな履歴が生成されるジョークアプリ

## デモ

名前を入力すると、8種類の「タイプ」のいずれかに分類され、深夜の検索履歴6件が生成されます。

## 機能

- 🔍 名前からハッシュ値を生成し、一貫した結果を表示
- 🌙 深夜の時刻付き検索履歴（22:00〜25:00）
- 📊 8種類の物語パターン（恋愛執着型、社畜限界型など）
- 📤 シェア機能（Web Share API / クリップボードコピー）

## タイプ一覧

| タイプ | 説明 |
|--------|------|
| 恋愛執着型 | Obsessive Love |
| 社畜限界型 | Corporate Burnout |
| 孤独スパイラル型 | Loneliness Spiral |
| 自己嫌悪ループ型 | Self-Loathing Loop |
| SNS疲弊型 | Digital Fatigue |
| 混沌カオス型 | Chaotic Mind |
| 人生迷走型 | Life Wanderer |
| 全方位崩壊型 | Total Collapse |

## 開発

```bash
npm install
npm run dev
```

## ビルド

```bash
npm run build
```

## 免責事項

これはジョークアプリです。実際の検索履歴は取得しません。
