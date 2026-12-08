<script lang="ts">
  import { formatDate } from '@/lib/utils/date';

  interface Props {
    post: {
      id: string;
      body?: string;
      data: {
        title: string;
        description: string;
        pubDate: Date;
        tags: string[];
        featured?: boolean;
        draft?: boolean;
        lang?: string;
        noteUrl?: string;
        ogImage?: string;
      };
    };
    readTime: string;
    slug: string;
    thumbnail?: string;
  }

  let { post, readTime, slug, thumbnail }: Props = $props();
  let postUrl = $derived(post.data.noteUrl ? post.data.noteUrl : `/posts/${slug}`);
  let target = $derived(post.data.noteUrl ? '_blank' : '_self');
  let rel = $derived(post.data.noteUrl ? 'noopener noreferrer' : undefined);
  let imageSrc = $derived(thumbnail || post.data.ogImage);
</script>

<article
  class="group relative flex flex-col overflow-hidden rounded-2xl border border-border/60 bg-secondary/20 hover:bg-secondary/40 hover:border-border transition-all duration-300"
>
  <!-- サムネイルエリア（16:9） -->
  <div
    class="relative aspect-video w-full overflow-hidden bg-secondary/50 border-b border-border/40"
  >
    {#if imageSrc}
      <img
        src={imageSrc}
        alt={post.data.title}
        loading="lazy"
        class="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
      />
    {:else}
      <!-- 画像がない記事用のシンプルな背景 -->
      <div
        class="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#043c78]/10 via-secondary/40 to-[#00b3ff]/10 p-6 text-center"
      >
        <span class="text-sm font-bold text-muted-foreground/70 line-clamp-2">
          {post.data.title}
        </span>
      </div>
    {/if}

    <!-- note記事のときだけ右上にバッジを表示 -->
    {#if post.data.noteUrl}
      <span
        class="absolute top-2.5 right-2.5 z-10 rounded-md bg-emerald-500/90 px-2 py-0.5 text-[11px] font-bold tracking-wide text-white shadow-sm backdrop-blur-sm"
      >
        note ↗
      </span>
    {/if}
  </div>

  <!-- テキストエリア -->
  <div class="flex flex-1 flex-col gap-2 p-4 sm:p-5">
    <div class="flex items-center gap-2 text-xs font-medium text-muted-foreground">
      <time
        datetime={post.data.pubDate.toISOString()}
        class="tabular-nums uppercase tracking-wider"
      >
        {formatDate(post.data.pubDate)}
      </time>
      {#if !post.data.noteUrl}
        <span class="opacity-40">•</span>
        <span>{readTime}</span>
      {/if}
    </div>

    <h2 class="text-base sm:text-lg font-black tracking-tight leading-snug">
      <a href={postUrl} {target} {rel} class="no-underline">
        <span class="absolute inset-0 z-20"></span>
        <span
          class="relative z-10 text-foreground group-hover:text-[#043c78] dark:group-hover:text-[#00b3ff] transition-colors"
        >
          {post.data.title}
        </span>
      </a>
    </h2>

    <p class="text-xs sm:text-sm leading-relaxed text-muted-foreground line-clamp-2">
      {post.data.description}
    </p>

    <!-- タグ一覧 -->
    <div class="mt-auto pt-2 flex flex-wrap gap-1.5">
      {#each post.data.tags.slice(0, 4) as tag (tag)}
        <span
          class="rounded-md bg-background/80 border border-border/60 px-2 py-0.5 text-[11px] font-medium text-muted-foreground"
        >
          #{tag}
        </span>
      {/each}
    </div>
  </div>
</article>
