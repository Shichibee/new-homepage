<script lang="ts">
  import { slide, fade } from 'svelte/transition';
  import { cubicOut } from 'svelte/easing';

  interface SkillItem {
    id: string;
    name: string;
    icon: string;
    note: string;
  }

  interface SkillGroup {
    label: string;
    items: SkillItem[];
  }

  // ★ スキルを増やしたい・文章を変えたいときはここを編集するだけでOK！
  const skillGroups: SkillGroup[] = [
    {
      label: 'Languages',
      items: [
        {
          id: 'c',
          name: 'C',
          icon: 'simple-icons/c',
          note: '大学の実験や講義で格闘中。「基本って感じだな」と思いつつ理解を深めています。',
        },
        {
          id: 'csharp',
          name: 'C#',
          icon: 'mdi/language-csharp',
          note: 'Unityでのゲーム制作で勉強中。',
        },
        {
          id: 'html',
          name: 'HTML',
          icon: 'mdi/language-html5',
          note: '中学時代のScratchからのステップアップで触り始め、このポートフォリオやWebサイト制作で奮闘中。',
        },
        {
          id: 'css',
          name: 'CSS',
          icon: 'mdi/language-css3',
          note: 'レイアウトやアニメーションの微調整と日々戦っています。',
        },
        {
          id: 'javascript',
          name: 'JavaScript',
          icon: 'mdi/language-javascript',
          note: 'サイトにちょっとした動きや仕掛けをつけるために勉強中。',
        },
        {
          id: 'java',
          name: 'Java',
          icon: 'mdi/language-java',
          note: '大学の講義で習得。大学3年の2週間のインターンシップではJava、SQL、SpringBootによるシステム開発を体験しました。実務レベルで使うとなると本当に難しいです。',
        },
        {
          id: 'python',
          name: 'Python',
          icon: 'simple-icons/python',
          note: '今後必要になる場面に向けてキャッチアップしたい言語。',
        },
      ],
    },
    {
      label: 'Software & Environment',
      items: [
        {
          id: 'gemini',
          name: 'Gemini',
          icon: 'simple-icons/googlegemini',
          note: '大学生無料プランの餌食に...。学習・コーディング・アイデア出しの相棒。',
        },
        {
          id: 'chatgpt',
          name: 'ChatGPT',
          icon: 'simple-icons/openai',
          note: 'ここぞというときにGeminiのセカンドオピニオンとして利用しています。',
        },
        {
          id: 'vscode',
          name: 'VS Code',
          icon: 'mdi/microsoft-visual-studio-code',
          note: '日常の開発・LaTeXレポート執筆の拠点。',
        },
        {
          id: 'obsidian',
          name: 'Obsidian',
          icon: 'simple-icons/obsidian',
          note: 'Markdownで授業ノートや日々の思考を整理するナレッジベース。',
        },
        {
          id: 'inkscape',
          name: 'Inkscape',
          icon: 'simple-icons/inkscape',
          note: 'スポチャンの広報ビラ制作、ベクターイラスト、画像処理など。',
        },
        {
          id: 'ibispaint',
          name: 'ibisPaint',
          icon: 'mdi/brush',
          note: 'ちびキャライラストや画像処理など。',
        },
        {
          id: 'unity',
          name: 'Unity',
          icon: 'simple-icons/unity',
          note: '3D・2Dゲーム制作のメインツール。',
        },
      ],
    },
  ];

  // どのアイコンが選ばれているかを記憶する（最初は空っぽ＝何も表示しない）
  let selectedId = $state<string | null>(null);

  function toggleSkill(id: string) {
    selectedId = selectedId === id ? null : id;
  }
</script>

<div class="not-prose my-4 space-y-8">
  {#each skillGroups as group (group.label)}
    {@const activeSkill = group.items.find((item) => item.id === selectedId)}
    <div>
      <h3 class="text-sm font-bold tracking-wider text-foreground mb-4">
        {group.label}
      </h3>

      <!-- ロゴ一覧 -->
      <div class="grid grid-cols-3 sm:grid-cols-5 md:grid-cols-7 gap-y-6 gap-x-3">
        {#each group.items as skill (skill.id)}
          {@const isSelected = selectedId === skill.id}
          <button
            type="button"
            onclick={() => toggleSkill(skill.id)}
            aria-pressed={isSelected}
            class={`group flex flex-col items-center gap-2 bg-transparent border-0 p-1 cursor-pointer transition-all duration-200 active:scale-95 focus:outline-none ${
              isSelected
                ? 'text-[#043c78] dark:text-[#00b3ff]'
                : 'text-muted-foreground hover:text-[#043c78] dark:hover:text-[#00b3ff]'
            }`}
          >
            <!-- 単色マスクで表示することで、ホバー時にロゴの色も綺麗に変わる -->
            <span
              class={`block w-10 h-10 transition-transform duration-200 ${
                isSelected ? '-translate-y-1' : 'group-hover:-translate-y-0.5'
              }`}
              style={`background-color: currentColor; -webkit-mask: url(https://api.iconify.design/${skill.icon}.svg) no-repeat center / contain; mask: url(https://api.iconify.design/${skill.icon}.svg) no-repeat center / contain;`}
              aria-hidden="true"
            ></span>
            <span class="text-xs font-medium tracking-wide text-center leading-tight">
              {skill.name}
            </span>
          </button>
        {/each}
      </div>

      <!-- クリックされたときだけぬるっと出るひとこと欄 -->
      {#if activeSkill}
        <div transition:slide={{ duration: 260, easing: cubicOut }} class="overflow-hidden">
          <div
            class="mt-5 px-4 py-3 rounded-xl border border-border/70 bg-secondary/30 text-sm text-foreground leading-relaxed flex items-start justify-between gap-3"
          >
            {#key activeSkill.id}
              <div in:fade={{ duration: 200 }}>
                <span class="font-bold text-[#043c78] dark:text-[#00b3ff] mr-2">
                  {activeSkill.name}
                </span>
                <span class="text-muted-foreground">{activeSkill.note}</span>
              </div>
            {/key}
            <button
              type="button"
              onclick={() => (selectedId = null)}
              aria-label="閉じる"
              class="text-xs text-muted-foreground hover:text-foreground shrink-0 px-1.5 py-0.5 rounded cursor-pointer bg-transparent border-0"
            >
              ✕
            </button>
          </div>
        </div>
      {/if}
    </div>
  {/each}
</div>
