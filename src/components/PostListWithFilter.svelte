<script lang="ts">
  import PostCard from '@/components/PostCard.svelte';

  interface PostItem {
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
      };
    };
    slug: string;
    readTime: string;
    thumbnail?: string;
  }

  interface Props {
    items: PostItem[];
    tags: [string, number][];
  }

  let { items, tags }: Props = $props();

  // 選択中のタグ（null のときは ALL＝すべて表示）
  let selectedTag = $state<string | null>(null);

  // 選ばれているタグで記事を絞り込む
  let filteredItems = $derived(
    selectedTag ? items.filter((item) => item.post.data.tags?.includes(selectedTag!)) : items
  );

  // 絞り込んだあとの記事を「年ごと」にまとめ直す
  let groupedByYear = $derived.by(() => {
    const groups: Record<string, PostItem[]> = {};
    for (const item of filteredItems) {
      const year = new Date(item.post.data.pubDate).getFullYear().toString();
      if (!groups[year]) groups[year] = [];
      groups[year].push(item);
    }
    return Object.entries(groups).sort(([yearA], [yearB]) => yearB.localeCompare(yearA));
  });
</script>

<div>
  <!-- 上部のタグ絞り込みエリア -->
  <div class="mb-10 sm:mb-12">
    <div class="flex flex-wrap items-center gap-2">
      <!-- ALLボタン -->
      <button
        type="button"
        onclick={() => (selectedTag = null)}
        aria-pressed={selectedTag === null}
        class={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer border ${
          selectedTag === null
            ? 'bg-[#043c78] text-white border-[#043c78] dark:bg-[#00b3ff] dark:text-zinc-950 dark:border-[#00b3ff]'
            : 'bg-secondary/40 text-muted-foreground border-border/60 hover:bg-secondary hover:text-foreground'
        }`}
      >
        <span>ALL</span>
        <span class="text-[11px] opacity-75">({items.length})</span>
      </button>

      <!-- 各タグボタン -->
      {#each tags as [tag, count] (tag)}
        {@const isActive = selectedTag === tag}
        <button
          type="button"
          onclick={() => (selectedTag = isActive ? null : tag)}
          aria-pressed={isActive}
          class={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-all cursor-pointer border ${
            isActive
              ? 'bg-[#043c78] text-white border-[#043c78] dark:bg-[#00b3ff] dark:text-zinc-950 dark:border-[#00b3ff] font-bold'
              : 'bg-secondary/40 text-muted-foreground border-border/60 hover:bg-secondary hover:text-foreground'
          }`}
        >
          <span>#{tag}</span>
          <span class="text-[11px] opacity-75">({count})</span>
        </button>
      {/each}
    </div>
  </div>

  <!-- 年ごとの記事一覧 -->
  <div class="flex flex-col gap-12 lg:gap-14">
    {#each groupedByYear as [year, yearItems] (year)}
      <section class="flex flex-col gap-6">
        <div class="flex items-center gap-6">
          <h2
            class="text-xs font-black uppercase tracking-[0.25em] text-muted-foreground opacity-80 shrink-0"
          >
            {year}
          </h2>
          <div class="h-px flex-1 bg-border opacity-60"></div>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {#each yearItems as item (item.post.id)}
            <PostCard
              post={item.post}
              slug={item.slug}
              readTime={item.readTime}
              thumbnail={item.thumbnail}
            />
          {/each}
        </div>
      </section>
    {/each}
  </div>
</div>
