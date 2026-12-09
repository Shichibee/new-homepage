<script lang="ts">
  import { fade, scale } from 'svelte/transition';
  import { cubicOut } from 'svelte/easing';

  import type { GalleryItem } from '@/data/gallery';
  import { photoItems } from '@/data/photo';
  import { illustrationItems } from '@/data/art';
  // セクションごとのタグ集計（多い順）
  function collectTags(list: GalleryItem[]): [string, number][] {
    const counts: Record<string, number> = {};
    for (const item of list) {
      for (const tag of item.tags) {
        counts[tag] = (counts[tag] || 0) + 1;
      }
    }
    return Object.entries(counts).sort(([, a], [, b]) => b - a);
  }

  const photoTags = collectTags(photoItems);
  const illustrationTags = collectTags(illustrationItems);

  // date（例: '2026.11' や '2026.11.05'）を見て新しい順に並べ替える関数
  function sortByDateDesc(list: GalleryItem[]): GalleryItem[] {
    const toSortKey = (date?: string) => {
      if (!date) return '0000.00.00';
      const [y = '0000', m = '00', d = '00'] = date.split(/[.\-/]/);
      return `${y.padStart(4, '0')}.${m.padStart(2, '0')}.${d.padStart(2, '0')}`;
    };

    return [...list].sort((a, b) => toSortKey(b.date).localeCompare(toSortKey(a.date)));
  }

  // 各コーナーの絞り込み状態（null = ALL）
  let selectedPhotoTag = $state<string | null>(null);
  let selectedIllustTag = $state<string | null>(null);

  let filteredPhotos = $derived(
    sortByDateDesc(
      selectedPhotoTag
        ? photoItems.filter((item) => item.tags.includes(selectedPhotoTag!))
        : photoItems
    )
  );

  let filteredIllustrations = $derived(
    sortByDateDesc(
      selectedIllustTag
        ? illustrationItems.filter((item) => item.tags.includes(selectedIllustTag!))
        : illustrationItems
    )
  );

  // 最初は6枚、もっと見るを押すたびに9枚（3行）ずつ増やす
  const INITIAL_COUNT = 6;
  const STEP_COUNT = 9;

  let photoVisibleCount = $state(INITIAL_COUNT);
  let illustVisibleCount = $state(INITIAL_COUNT);

  let visiblePhotos = $derived(filteredPhotos.slice(0, photoVisibleCount));
  let visibleIllustrations = $derived(filteredIllustrations.slice(0, illustVisibleCount));

  // モーダル（拡大表示）の状態：どのコーナーの何番目を開いているか
  let activeModal = $state<{ section: 'photo' | 'illustration'; index: number } | null>(null);

  let activeList = $derived(
    activeModal ? (activeModal.section === 'photo' ? filteredPhotos : filteredIllustrations) : []
  );

  let selectedItem = $derived(
    activeModal && activeList[activeModal.index] ? activeList[activeModal.index] : null
  );

  function openModal(section: 'photo' | 'illustration', index: number) {
    activeModal = { section, index };
  }

  function closeModal() {
    activeModal = null;
  }

  function showPrev() {
    if (!activeModal || activeList.length === 0) return;
    activeModal = {
      ...activeModal,
      index: (activeModal.index - 1 + activeList.length) % activeList.length,
    };
  }

  function showNext() {
    if (!activeModal || activeList.length === 0) return;
    activeModal = {
      ...activeModal,
      index: (activeModal.index + 1) % activeList.length,
    };
  }

  function handleKeydown(e: KeyboardEvent) {
    if (!activeModal) return;
    if (e.key === 'Escape') closeModal();
    if (e.key === 'ArrowLeft') showPrev();
    if (e.key === 'ArrowRight') showNext();
  }
</script>

<svelte:window onkeydown={handleKeydown} />

<div class="not-prose my-10 space-y-16">
  <!-- ================= Photo コーナー ================= -->
  <section>
    <div class="mb-5 flex items-end justify-between gap-4 border-b border-border/60 pb-3">
      <div>
        <h2 class="text-2xl sm:text-3xl font-black tracking-tight text-foreground">Photo</h2>
        <p class="mt-1 text-xs sm:text-sm text-muted-foreground">
          デジタルやフィルムで撮ったスナップ写真
        </p>
      </div>
      <div class="flex items-center gap-3 shrink-0">
        {#if photoVisibleCount > INITIAL_COUNT && filteredPhotos.length > INITIAL_COUNT}
          <button
            type="button"
            onclick={() => (photoVisibleCount = INITIAL_COUNT)}
            class="inline-flex items-center gap-1 rounded-full border border-border bg-secondary/60 px-3 py-1 text-xs font-bold text-foreground hover:bg-secondary transition-colors cursor-pointer"
          >
            <span>▲ 折りたたむ</span>
          </button>
        {/if}
        <span class="text-xs font-bold text-muted-foreground tabular-nums">
          {filteredPhotos.length} 枚
        </span>
      </div>
    </div>

    <!-- Photo用 タグ絞り込み -->
    <div class="mb-6 flex flex-wrap items-center gap-2">
      <button
        type="button"
        onclick={() => {
          selectedPhotoTag = null;
          photoVisibleCount = INITIAL_COUNT;
        }}
        aria-pressed={selectedPhotoTag === null}
        class={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer border ${
          selectedPhotoTag === null
            ? 'bg-[#043c78] text-white border-[#043c78] dark:bg-[#00b3ff] dark:text-zinc-950 dark:border-[#00b3ff]'
            : 'bg-secondary/40 text-muted-foreground border-border/60 hover:bg-secondary hover:text-foreground'
        }`}
      >
        <span>ALL</span>
        <span class="text-[11px] opacity-75">({photoItems.length})</span>
      </button>

      {#each photoTags as [tag, count] (tag)}
        {@const isActive = selectedPhotoTag === tag}
        <button
          type="button"
          onclick={() => {
            selectedPhotoTag = isActive ? null : tag;
            photoVisibleCount = INITIAL_COUNT;
          }}
          aria-pressed={isActive}
          class={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer border ${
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

    <!-- Photo 3×3 タイル -->
    <div class="grid grid-cols-2 sm:grid-cols-3 gap-2.5 sm:gap-4">
      {#each visiblePhotos as item, index (item.id)}
        <button
          type="button"
          onclick={() => openModal('photo', index)}
          aria-label={`${item.title}を拡大表示`}
          class="group relative aspect-square w-full overflow-hidden rounded-xl border border-border/60 bg-secondary/30 p-0 cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#043c78] dark:focus:ring-[#00b3ff]"
        >
          <img
            src={item.src}
            alt={item.title}
            loading="lazy"
            class="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          />
          <div
            class="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-3 sm:p-4 text-left"
          >
            <p class="text-xs sm:text-sm font-bold text-white line-clamp-1">
              {item.title}
            </p>
          </div>
        </button>
      {/each}
    </div>

    <!-- 下部の もっと見る / 折りたたむ ボタン -->
    {#if filteredPhotos.length > INITIAL_COUNT}
      <div class="mt-6 flex flex-wrap justify-center gap-3">
        {#if photoVisibleCount < filteredPhotos.length}
          <button
            type="button"
            onclick={() => (photoVisibleCount += STEP_COUNT)}
            class="inline-flex items-center gap-2 rounded-full border border-border bg-secondary/40 px-5 py-2 text-xs sm:text-sm font-bold text-foreground hover:bg-secondary hover:border-[#043c78]/50 dark:hover:border-[#00b3ff]/50 transition-all cursor-pointer"
          >
            <span>
              ▼ もっと見る（あと {filteredPhotos.length - photoVisibleCount} 枚）
            </span>
          </button>
        {/if}

        {#if photoVisibleCount > INITIAL_COUNT}
          <button
            type="button"
            onclick={() => (photoVisibleCount = INITIAL_COUNT)}
            class="inline-flex items-center gap-2 rounded-full border border-border bg-background px-5 py-2 text-xs sm:text-sm font-bold text-muted-foreground hover:bg-secondary hover:text-foreground transition-all cursor-pointer"
          >
            <span>▲ 折りたたむ</span>
          </button>
        {/if}
      </div>
    {/if}
  </section>

  <!-- ================= Illustration コーナー ================= -->
  <section>
    <div class="mb-5 flex items-end justify-between gap-4 border-b border-border/60 pb-3">
      <div>
        <h2 class="text-2xl sm:text-3xl font-black tracking-tight text-foreground">Illustration</h2>
        <p class="mt-1 text-xs sm:text-sm text-muted-foreground">
          InkscapeやibisPaintで描いたイラスト
        </p>
      </div>
      <div class="flex items-center gap-3 shrink-0">
        {#if illustVisibleCount > INITIAL_COUNT && filteredIllustrations.length > INITIAL_COUNT}
          <button
            type="button"
            onclick={() => (illustVisibleCount = INITIAL_COUNT)}
            class="inline-flex items-center gap-1 rounded-full border border-border bg-secondary/60 px-3 py-1 text-xs font-bold text-foreground hover:bg-secondary transition-colors cursor-pointer"
          >
            <span>▲ 折りたたむ</span>
          </button>
        {/if}
        <span class="text-xs font-bold text-muted-foreground tabular-nums">
          {filteredIllustrations.length} 枚
        </span>
      </div>
    </div>

    <!-- Illustration用 タグ絞り込み -->
    <div class="mb-6 flex flex-wrap items-center gap-2">
      <button
        type="button"
        onclick={() => {
          selectedIllustTag = null;
          illustVisibleCount = INITIAL_COUNT;
        }}
        aria-pressed={selectedIllustTag === null}
        class={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer border ${
          selectedIllustTag === null
            ? 'bg-[#043c78] text-white border-[#043c78] dark:bg-[#00b3ff] dark:text-zinc-950 dark:border-[#00b3ff]'
            : 'bg-secondary/40 text-muted-foreground border-border/60 hover:bg-secondary hover:text-foreground'
        }`}
      >
        <span>ALL</span>
        <span class="text-[11px] opacity-75">({illustrationItems.length})</span>
      </button>

      {#each illustrationTags as [tag, count] (tag)}
        {@const isActive = selectedIllustTag === tag}
        <button
          type="button"
          onclick={() => {
            selectedIllustTag = isActive ? null : tag;
            illustVisibleCount = INITIAL_COUNT;
          }}
          aria-pressed={isActive}
          class={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer border ${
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

    <!-- Illustration 3×3 タイル -->
    <div class="grid grid-cols-2 sm:grid-cols-3 gap-2.5 sm:gap-4">
      {#each visibleIllustrations as item, index (item.id)}
        <button
          type="button"
          onclick={() => openModal('illustration', index)}
          aria-label={`${item.title}を拡大表示`}
          class="group relative aspect-square w-full overflow-hidden rounded-xl border border-border/60 bg-secondary/30 p-0 cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#043c78] dark:focus:ring-[#00b3ff]"
        >
          <img
            src={item.src}
            alt={item.title}
            loading="lazy"
            class="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          />
          <div
            class="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-3 sm:p-4 text-left"
          >
            <p class="text-xs sm:text-sm font-bold text-white line-clamp-1">
              {item.title}
            </p>
          </div>
        </button>
      {/each}
    </div>

    <!-- 下部の もっと見る / 折りたたむ ボタン -->
    {#if filteredIllustrations.length > INITIAL_COUNT}
      <div class="mt-6 flex flex-wrap justify-center gap-3">
        {#if illustVisibleCount < filteredIllustrations.length}
          <button
            type="button"
            onclick={() => (illustVisibleCount += STEP_COUNT)}
            class="inline-flex items-center gap-2 rounded-full border border-border bg-secondary/40 px-5 py-2 text-xs sm:text-sm font-bold text-foreground hover:bg-secondary hover:border-[#043c78]/50 dark:hover:border-[#00b3ff]/50 transition-all cursor-pointer"
          >
            <span>
              ▼ もっと見る（あと {filteredIllustrations.length - illustVisibleCount} 枚）
            </span>
          </button>
        {/if}

        {#if illustVisibleCount > INITIAL_COUNT}
          <button
            type="button"
            onclick={() => (illustVisibleCount = INITIAL_COUNT)}
            class="inline-flex items-center gap-2 rounded-full border border-border bg-background px-5 py-2 text-xs sm:text-sm font-bold text-muted-foreground hover:bg-secondary hover:text-foreground transition-all cursor-pointer"
          >
            <span>▲ 折りたたむ</span>
          </button>
        {/if}
      </div>
    {/if}
  </section>
</div>

<!-- クリック時の拡大モーダル（ライトボックス） -->
{#if selectedItem && activeModal}
  <div
    transition:fade={{ duration: 180 }}
    role="dialog"
    aria-modal="true"
    aria-label={selectedItem.title}
    class="not-prose fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
  >
    <!-- 暗い背景（クリックで閉じる） -->
    <button
      type="button"
      onclick={closeModal}
      aria-label="拡大表示を閉じる"
      class="fixed inset-0 bg-black/80 backdrop-blur-sm border-0 cursor-default"
    ></button>

    <!-- モーダル本体 -->
    <div
      transition:scale={{ duration: 220, start: 0.96, easing: cubicOut }}
      class="relative z-10 w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl border border-border bg-background shadow-2xl flex flex-col lg:flex-row"
    >
      <!-- 閉じるボタン -->
      <button
        type="button"
        onclick={closeModal}
        aria-label="閉じる"
        class="absolute top-3 right-3 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-black/60 text-white hover:bg-black/80 transition-colors cursor-pointer border-0 text-sm"
      >
        ✕
      </button>

      <!-- 画像エリア（はみ出し防止済み） -->
      <div
        class="relative w-full lg:flex-1 shrink-0 overflow-hidden bg-zinc-950 flex items-center justify-center p-3 sm:p-4"
      >
        <img
          src={selectedItem.src}
          alt={selectedItem.title}
          class="block max-h-[52vh] lg:max-h-[82vh] w-auto max-w-full object-contain"
        />

        {#if activeList.length > 1}
          <button
            type="button"
            onclick={showPrev}
            aria-label="前の作品へ"
            class="absolute left-2.5 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full bg-black/55 text-white hover:bg-black/80 transition-colors cursor-pointer border-0 text-lg"
          >
            ‹
          </button>
          <button
            type="button"
            onclick={showNext}
            aria-label="次の作品へ"
            class="absolute right-2.5 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full bg-black/55 text-white hover:bg-black/80 transition-colors cursor-pointer border-0 text-lg"
          >
            ›
          </button>
        {/if}
      </div>

      <!-- タイトル・解説・機材情報 -->
      <div
        class="w-full lg:w-80 shrink-0 p-5 sm:p-6 flex flex-col justify-between gap-5 border-t lg:border-t-0 lg:border-l border-border bg-background"
      >
        <div class="space-y-3">
          <div class="flex flex-wrap items-center gap-2">
            <span
              class="rounded-md bg-[#043c78]/10 dark:bg-[#00b3ff]/15 px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#043c78] dark:text-[#00b3ff]"
            >
              {activeModal.section === 'photo' ? 'Photo' : 'Illustration'}
            </span>
            {#if selectedItem.date}
              <span class="text-xs text-muted-foreground tabular-nums">{selectedItem.date}</span>
            {/if}
          </div>

          <h3 class="text-lg sm:text-xl font-black text-foreground leading-snug">
            {selectedItem.title}
          </h3>

          <p class="text-sm text-muted-foreground leading-relaxed">
            {selectedItem.caption}
          </p>

          {#if selectedItem.tags.length > 0}
            <div class="flex flex-wrap gap-1.5 pt-1">
              {#each selectedItem.tags as tag (tag)}
                <span
                  class="rounded-md bg-secondary/60 border border-border/60 px-2 py-0.5 text-[11px] font-medium text-muted-foreground"
                >
                  #{tag}
                </span>
              {/each}
            </div>
          {/if}
        </div>

        {#if selectedItem.gear || selectedItem.settings}
          <div class="pt-4 border-t border-border/70 space-y-1.5 text-xs text-muted-foreground">
            {#if selectedItem.gear}
              <div class="font-medium text-foreground">{selectedItem.gear}</div>
            {/if}
            {#if selectedItem.settings}
              <div class="font-mono text-[11px] opacity-80">{selectedItem.settings}</div>
            {/if}
          </div>
        {/if}
      </div>
    </div>
  </div>
{/if}
