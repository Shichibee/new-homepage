このガイドでは、Spaceshipでのブログ記事の作成と公開について、知っておくべきことをすべて解説します。

## 新しい投稿を作成する

投稿は、`site/content/posts/` ディレクトリに Markdown (`.md`) または MDX (`.mdx`) ファイルとして保存されます。

### ファイル名の付け方

- ケバブケースを使用: `my-awesome-post.md`
- ファイル名がURLのスラッグになります: `/posts/my-awesome-post`
- `_` で始まるファイルは無視されます

### 基本的な投稿構造

```markdown
---
title: '投稿のタイトル'
description: 'SEOとプレビュー用の短い説明'
pubDate: 2026-02-01
tags: ['astro', 'svelte', 'tutorial']
---

ここにMarkdownまたはMDX形式でコンテンツを書きます。
```

## フロントマターのオプション

### 必須フィールド

- **title**: 投稿のタイトル (文字列)
- **description**: SEOとソーシャルシェア用の短い説明 (文字列)
- **pubDate**: 公開日 (YYYY-MM-DD 形式)

### 任意のフィールド

- **tags**: タグの配列 (デフォルト: `["others"]`)

  ```yaml
  tags: ['astro', 'svelte', 'tutorial']
  ```

- **featured**: ホームページに「注目記事」として表示するかどうか (真偽値, デフォルト: false)

  ```yaml
  featured: true
  ```

- **draft**: 下書きとしてマークするかどうか (真偽値, デフォルト: false)

  ```yaml
  draft: true
  ```

  **下書き投稿の挙動:**
  - **開発環境**: "DRAFT" バッジ付きで表示される
  - **本番環境**: 完全に非表示になる

- **updatedDate**: 最終更新日 (YYYY-MM-DD 形式)

  ```yaml
  updatedDate: 2026-02-05
  ```

- **ogImage**: カスタムOpen Graph画像へのパス (文字列)

  ```yaml
  ogImage: '/images/custom-og.png'
  ```

- **canonicalURL**: クロスポストされたコンテンツの正規URL (文字列)

  ```yaml
  canonicalURL: 'https://example.com/original-post'
  ```

- **showCTA**: CTAブロックを表示/非表示にする (真偽値, デフォルト: true)

  ```yaml
  showCTA: false
  ```

- **showComments**: コメントセクションを表示/非表示にする (真偽値, デフォルト: true)

  ```yaml
  showComments: false
  ```

- **series**: 投稿をシリーズにグループ化する (オブジェクト)
  ```yaml
  series:
    id: 'astro-guide'
    order: 1
  ```

## 下書き投稿と公開日によるフィルタリング

Spaceshipは、投稿の表示・非表示を制御する2つの方法をサポートしています:

### 下書きモード

本番環境で非表示にするために、投稿を下書きとしてマークします:

```yaml
draft: true
```

**挙動:**

- **開発環境** (`pnpm dev`): 下書き投稿は黄色の "DRAFT" バッジ付きで表示されます
- **本番環境** (`pnpm build`): 下書き投稿は完全に非表示になります

**こんな時に最適:**

- 作業中の投稿
- レビュー待ちの投稿
- 未完成のコンテンツ

### 未来の日付の投稿

**未来の公開日**を持つ投稿は、環境によって挙動が異なります:

```yaml
pubDate: 2026-03-15 # 未来の日付
```

**挙動:**

- **開発環境** (`pnpm dev`): 日付に関わらず、すべての投稿が表示されます
- **本番環境** (`pnpm build`): `pubDate <= 今日` の投稿のみが表示されます

**こんな時に最適:**

- 将来の公開に向けた投稿のスケジュール設定
- コンテンツカレンダーの計画
- 時間制限のある発表

### 組み合わせたアプローチ

両方のアプローチを一緒に使用できます:

```yaml
draft: true # 本番環境で非表示
pubDate: 2026-03-15 # 将来の日付でスケジュール
```

この投稿は:

- 開発環境では "DRAFT" バッジ付きで表示されます
- 本番環境では2026年3月15日まで非表示のままになります
- その日付になると自動的に公開されます（`draft: false` に設定されている場合）

## 画像の扱い方

### ローカル画像

`src/assets/` に画像を保存し、インポートします:

```mdx
---
title: '画像の入った投稿'
---

import myImage from '@/assets/my-image.png';
import { Image } from 'astro:assets';

<Image src={myImage} alt="説明" />
```

### パブリック画像

`public/images/` に画像を配置し、直接参照します:

```markdown
![代替テキスト](/images/my-image.png)
```

### リモート画像

```markdown
![代替テキスト](https://example.com/image.png)
```

### 画像最適化のヒント

1. **WebP または AVIF を使用する**: より良い圧縮率のために
2. **アップロード前に最適化する**: ImageOptim や Squoosh などのツールを使用する
3. **説明的な alt テキストを使用する**: アクセシビリティとSEOのために
4. **遅延読み込み（Lazy loading）を検討する**: パフォーマンスのために

## ファイルの扱い方

### ダウンロード可能なファイル

`public/files/` にファイルを配置し、リンクします:

```markdown
[PDFをダウンロード](/files/my-document.pdf)
```

### コードファイル

シンタックスハイライト付きのコードスニペットの場合:

````markdown
```javascript
function hello() {
  console.log('Hello, World!');
}
```
````

または、MDXを使用してコードファイルをインポートして表示します。

## シリーズ投稿

関連する投稿のシリーズを作成します:

```yaml
---
title: 'Astro入門 - パート1'
series:
  id: 'astro-guide'
  order: 1
---
```

```yaml
---
title: 'Astro入門 - パート2'
series:
  id: 'astro-guide'
  order: 2
---
```

同じシリーズ内のすべての投稿には、相互へのナビゲーションリンクが表示されます。

## 多言語投稿

同じ投稿の翻訳版がある場合、それらをリンクして読者が言語を切り替えられるようにできます。

1. 各言語用に**別々のファイルを作成**します（例: `my-post-en.md` と `my-post-ru.md`）。
2. URLを安定させるために、各投稿の **`slug` を明示的に設定**します。
3. **`translatedPosts`** マップを各投稿のフロントマターに追加し、言語コードと翻訳版のスラッグを紐付けます。

**投稿（英語） (`my-post-en.md`):**

```yaml
---
title: 'My Awesome Post'
slug: 'my-awesome-post'
lang: 'en'
translatedPosts:
  ru: 'my-awesome-post-ru'
---
```

**投稿（ロシア語） (`my-post-ru.md`):**

```yaml
---
title: 'Мой Потрясающий Пост'
slug: 'my-awesome-post-ru'
lang: 'ru'
translatedPosts:
  en: 'my-awesome-post'
---
```

これにより、英語の投稿には "Available in: 🇷🇺 RU" リンクが、ロシア語の投稿には "Available in: 🇺🇸 EN" リンクが自動的に表示されます。

## 高度な機能

### MDX サポート

コンポーネントをインポートするには `.mdx` 拡張子を使用します:

```mdx
---
title: 'インタラクティブな投稿'
---

import MyComponent from '@/components/MyComponent.svelte';

<MyComponent client:load />
```

### カスタム CTA

投稿の最後にある CTA (Call-to-Action) ブロックは `site/cta.md` でカスタマイズ可能です。特定の投稿で無効にするには:

```yaml
showCTA: false
```

### コメント

コメント (Giscus経由) は投稿ごとに無効にできます:

```yaml
showComments: false
```

## SEO ベストプラクティス

1. **説明的なタイトルを書く** (50-60文字)
2. **魅力的な説明文を作成する** (150-160文字)
3. **関連するタグを使用する** (投稿ごとに3-5個)
4. **画像に alt テキストを追加する**
5. **見出しの階層構造を使用する** (H1 → H2 → H3)
6. **関連記事への内部リンクを含める**
7. **Canonical URL（正規URL）を設定する**: クロスポストされたコンテンツの場合

## 公開ワークフロー

1. `site/content/posts/` に **投稿を作成** する
2. フロントマターに **必須フィールドを追加** する
3. Markdown/MDX で **コンテンツを書く**
4. `pnpm dev` で **ローカルでテスト** する
5. `http://localhost:4321/posts/your-post-slug` で **プレビュー** する
6. デプロイするために **コミットしてプッシュ** する

## クイックリファレンス

### 最小限の投稿

```markdown
---
title: 'Hello World'
description: '私の最初の投稿'
pubDate: 2026-02-01
---

Hello, World!
```

### フル機能の投稿

```markdown
---
title: 'Astro完全ガイド'
description: 'Astroフレームワークについて知っておくべきことすべて'
pubDate: 2026-02-01
updatedDate: 2026-02-05
tags: ['astro', 'tutorial', 'web-development']
featured: true
ogImage: '/images/astro-guide-og.png'
series:
  id: 'astro-series'
  order: 1
---

ここにコンテンツ...
```

---

**Pro Tip:** VSCodeのフロントマター用スニペットを使って、投稿テンプレートを素早く作成しましょう！
