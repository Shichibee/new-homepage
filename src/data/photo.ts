import type { GalleryItem } from './gallery';

// サンプル用のダミー画像（すべて自分の画像に差し替えたら消してOK）
const sampleSvg = (label: string, bg1: string, bg2: string) =>
  `data:image/svg+xml;utf8,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="800" viewBox="0 0 800 800">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${bg1}"/>
          <stop offset="100%" stop-color="${bg2}"/>
        </linearGradient>
      </defs>
      <rect width="800" height="800" fill="url(#g)"/>
      <circle cx="400" cy="360" r="90" fill="white" fill-opacity="0.22"/>
      <text x="400" y="510" font-family="sans-serif" font-size="32" font-weight="bold" fill="white" text-anchor="middle">${label}</text>
    </svg>`
  )}`;

// ★ 写真コーナーのデータ（public/gallery/photo/ に画像を入れてここに追加）
export const photoItems: GalleryItem[] = [
  {
    id: 'photo-1',
    title: '紅葉谷',
    src: '/gallery/photo/IMG_1988.jpg',
    caption:
      '高校生の時に撮った写真。山梨県で撮影。雨が降る中、頑張って撮った記憶があります。高校写真展に出展した記憶があるような、ないような。(受賞とかはなし)',
    tags: ['Digital', 'Canon EOS Kiss M2'],
    gear: 'Canon EOS Kiss M2 / EF-M15-45mm f/3.5-6.3 IS STM',
    settings: '16mm · F3.5 · 1/250s · ISO 2000',
    date: '2021.10.31',
  },
  {
    id: 'photo-2',
    title: '眼光',
    src: '/gallery/photo/IMG_3475.jpg',
    caption:
      '高校の写真部の撮影会で撮影。北浦和公園。たまたま来てくれていた講師の先生にちょっと褒められた記憶がある。高校写真展に出展した。(受賞とかはなし)',
    tags: ['Digital', 'Canon EOS Kiss M2'],
    gear: 'Canon EOS Kiss M2 / EF-M55-200mm f/4.5-6.3 IS STM',
    settings: '200mm · F6.3 · 1/1000s · ISO 10000',
    date: '2022.03.31',
  },
  {
    id: 'photo-3',
    title: '毛づくろい',
    src: '/gallery/photo/IMG_5439.jpg',
    caption: '高校の修学旅行中に撮影。',
    tags: ['Digital', 'Canon EOS Kiss M2'],
    gear: 'Canon EOS Kiss M2 / EF-M55-200mm f/4.5-6.3 IS STM',
    settings: '127mm · F5.6 · 1/500s · ISO 320',
    date: '2022.11.24',
  },
  {
    id: 'photo-4',
    title: '大坂城in桜',
    src: '/gallery/photo/IMG_6208.jpg',
    caption: '大阪城。家族旅行の間に撮影。桜のフォトフレームみたいになってるのがお気に入り。',
    tags: ['Digital', 'Canon EOS Kiss M2'],
    gear: 'Canon EOS Kiss M2 / EF-M15-45mm f/3.5-6.3 IS STM',
    settings: '44mm · F11 · 1/400s · ISO 200',
    date: '2023.03.28',
  },
  {
    id: 'photo-5',
    title: '秋富士',
    src: '/gallery/photo/IMG_9274.jpg',
    caption: '山梨県の百蔵山から撮影した富士山。',
    tags: ['Digital', 'Canon EOS Kiss M2'],
    gear: 'Canon EOS Kiss M2 / EF-M55-200mm f/4.5-6.3 IS STM',
    settings: '60mm · F4.5 · 1/2000s · ISO 100',
    date: '2024.11.09',
  },
  {
    id: 'photo-6',
    title: '夜の大観覧車',
    src: '/gallery/photo/IMG_9588.jpg',
    caption: 'よみうりランドで撮影。夜って難しい。苦手。',
    tags: ['Digital', 'Canon EOS Kiss M2'],
    gear: 'Canon EOS Kiss M2 / EF-M15-45mm f/3.5-6.3 IS STM',
    settings: '15mm · F3.5 · 1/60s · ISO 3200',
    date: '2024.12.16',
  },
  {
    id: 'photo-150a2513',
    title: '裸体は凍えず', // ★ タイトルを書き換えてね
    src: '/gallery/photo/150A2513.jpg',
    caption:
      '雪の中の撮影。自分自身も寒さに凍えながら撮影していたのだが、私より寒そうな銅像が堂々とした佇まいをしていた。', // ★ ひとこと解説をここに
    tags: ['Digital', 'Canon EOS R6'],
    gear: 'Canon EOS R6 / EF50mm f/1.8 STM',
    settings: '50mm · F4 · 1/400s · ISO 100',
    date: '2026.02.08',
  },
  {
    id: 'photo-150a2916',
    title: 'クラゲのダンス', // ★ タイトルを書き換えてね
    src: '/gallery/photo/150A2916.jpg',
    caption: 'サークル旅行で行った海遊館のクラゲ。縦横無尽さを見習いたい。', // ★ ひとこと解説をここに
    tags: ['Digital', 'Canon EOS R6'],
    gear: 'Canon EOS R6 / EF50mm f/1.8 STM',
    settings: '50mm · F1.8 · 1/125s · ISO 20000',
    date: '2026.03.04',
  },
  {
    id: 'photo-150a3129',
    title: '閉ざされた闇', // ★ タイトルを書き換えてね
    src: '/gallery/photo/150A3129.jpg',
    caption: '猿島で撮影した1枚。2026年度の調布祭写真展にも出展。', // ★ ひとこと解説をここに
    tags: ['Digital', 'Canon EOS R6'],
    gear: 'Canon EOS R6 / RF24-105mm F4-7.1 IS STM',
    settings: '29mm · F4.5 · 1/400s · ISO 25600',
    date: '2026.03.09',
  },
  {
    id: 'photo-150a3921',
    title: '空を仰ぐ', // ★ タイトルを書き換えてね
    src: '/gallery/photo/150A3921.jpg',
    caption: '凛とした花の姿に憧れ、周りよりも背が高く空へ向かってまっすぐ伸びる一輪を探した。', // ★ ひとこと解説をここに
    tags: ['Digital', 'Canon EOS R6'],
    gear: 'Canon EOS R6 / RF24-105mm F4-7.1 IS STM',
    settings: '105mm · F7.1 · 1/2000s · ISO 250',
    date: '2026.04.18',
  },
  {
    id: 'photo-150a3953',
    title: '菜の花', // ★ タイトルを書き換えてね
    src: '/gallery/photo/150A3953.jpg',
    caption:
      '2026年度写真研究部新歓撮影会にて。菜の花は個人的に好きな花なので、これからもより良い菜の花の写真を撮影したいなと思っている。', // ★ ひとこと解説をここに
    tags: ['Digital', 'Canon EOS R6'],
    gear: 'Canon EOS R6 / RF24-105mm F4-7.1 IS STM',
    settings: '102mm · F7.1 · 1/8000s · ISO 2000',
    date: '2026.04.18',
  },
  {
    id: 'photo-150a4044',
    title: '大木', // ★ タイトルを書き換えてね
    src: '/gallery/photo/150A4044.jpg',
    caption: '2026年度写真研究部新歓撮影会にて。新宿御苑', // ★ ひとこと解説をここに
    tags: ['Digital', 'Canon EOS R6'],
    gear: 'Canon EOS R6',
    date: '2026.04.19',
  },
  {
    id: 'photo-150a4437',
    title: '緑の脈動', // ★ タイトルを書き換えてね
    src: '/gallery/photo/150A4437.jpg',
    caption:
      '一人で御岳山へ登った際に撮影。木漏れ日に照らされる新緑と水の躍動感に、山の生命力を感じた。', // ★ ひとこと解説をここに
    tags: ['Digital', 'Canon EOS R6'],
    gear: 'Canon EOS R6 / RF24-105mm F4-7.1 IS STM',
    settings: '80mm · F18 · 1/8s · ISO 320',
    date: '2026.05.05',
  },
  {
    id: 'photo-150a5182',
    title: '夏夜の連なり', // ★ タイトルを書き換えてね
    src: '/gallery/photo/150A5182.jpg',
    caption:
      '地元の盆踊り大会で、光と影が織りなす夏祭り特有の楽しい空気感を切り取った。2026年度の調布祭写真展にも出展。', // ★ ひとこと解説をここに
    tags: ['Digital', 'Canon EOS R6'],
    gear: 'Canon EOS R6 / RF24-105mm F4-7.1 IS STM',
    settings: '105mm · F7.1 · 1/2500s · ISO 20000',
    date: '2026.08.30',
  },
  {
    id: 'photo-150a5278~2',
    title: '白一点', // ★ タイトルを書き換えてね
    src: '/gallery/photo/150A5278~2.jpg',
    caption: '埼玉県の権現堂にて。彼岸花は基本赤ばかりだったがたまに白もあったのが綺麗だった。', // ★ ひとこと解説をここに
    tags: ['Digital', 'Canon EOS R6'],
    gear: 'Canon EOS R6 / EF50mm f/1.8 STM',
    settings: '50mm · F2.8 · 1/400s · ISO 100',
    date: '2026.09.24',
  },
  {
    id: 'photo-150a5737',
    title: '稜線の索道', // ★ タイトルを書き換えてね
    src: '/gallery/photo/150A5737.jpg',
    caption: '谷川岳のふもとで撮影。ロープウェイがダイナミックになったかなと思う。', // ★ ひとこと解説をここに
    tags: ['Digital', 'Canon EOS R6'],
    gear: 'Canon EOS R6 / RF24-105mm F4-7.1 IS STM',
    settings: '105mm · F11 · 1/250s · ISO 200',
    date: '2026.10.03',
  },
  {
    id: 'photo-150a6035',
    title: 'Splash!!', // ★ タイトルを書き換えてね
    src: '/gallery/photo/150A6035.jpg',
    caption: '大学の噴水をズームで切り取った。ちなみに大顎の噴水は稼働しているのがとても珍しい。', // ★ ひとこと解説をここに
    tags: ['Digital', 'Canon EOS R6'],
    gear: 'Canon EOS R6 / RF24-105mm F4-7.1 IS STM',
    settings: '65mm · F6.3 · 1/800s · ISO 10000',
    date: '2026.11.21',
  },
  {
    id: 'photo-150a6048_1',
    title: 'LOVE', // ★ タイトルを書き換えてね
    src: '/gallery/photo/150A6048_1.jpg',
    caption: '埼玉県寄居町で撮影。たまたまこんな形になった。空の快晴さがいい感じ。', // ★ ひとこと解説をここに
    tags: ['Digital', 'Canon EOS R6'],
    gear: 'Canon EOS R6 / RF24-105mm F4-7.1 IS STM',
    settings: '85mm · F7.1 · 1/125s · ISO 100',
    date: '2026.11.29',
  },
  {
    id: 'photo-150a6158',
    title: '秋の番傘', // ★ タイトルを書き換えてね
    src: '/gallery/photo/150A6158.jpg',
    caption: '埼玉県寄居町で撮影。紅葉に傘がすごくマッチしている。公園側が傘を置いてくれていた。', // ★ ひとこと解説をここに
    tags: ['Digital', 'Canon EOS R6'],
    gear: 'Canon EOS R6 / EF70-300mm f/4-5.6 IS STM USM',
    settings: '143mm · F5 · 1/125s · ISO 100',
    date: '2026.11.29',
  },
  {
    id: 'photo-fphoto03',
    title: 'fphoto03', // ★ タイトルを書き換えてね
    src: '/gallery/photo/fphoto03_1.jpg',
    caption: 'なんと、セルフポートレート。Kiss7が手に入った勢いで撮ったらいい感じになった。', // ★ ひとこと解説をここに
    tags: ['Film', 'Canon EOS Kiss 7'],
    gear: 'Canon EOS Kiss 7 / EF50mm F1.8 STM',
    date: '2026.06.06',
  },
  {
    id: 'photo-fphoto04',
    title: '夕陽', // ★ タイトルを書き換えてね
    src: '/gallery/photo/fphoto04.jpg',
    caption:
      '自動車の免許合宿で行った山形県鶴岡市で撮影。こんなにきれいな夕陽を自分の目とフィルムに焼き付けるのは初めてだった。', // ★ ひとこと解説をここに
    tags: ['Film', 'Canon EOS Kiss'],
    gear: 'Canon EOS Kiss / EF35-80mm F4-5.6 USM',
    date: '2025.08.16',
  },
  {
    id: 'photo-fphoto09(4)',
    title: 'たいりくポケモン', // ★ タイトルを書き換えてね
    src: '/gallery/photo/fphoto09(4).jpg',
    caption:
      '東京日本橋近くで行われた「ポケモンレジェンズリサーチ」で撮影。数々の伝説モニュメントの中で一番上手く撮れたのがグラードン。後ろにカイオーガがいるのもポイント。', // ★ ひとこと解説をここに
    tags: ['Film', 'Canon EOS Kiss 7'],
    gear: 'Canon EOS Kiss 7 / EF50mm F1.8 STM',
    date: '2026.09.28',
  },
  {
    id: 'photo-fphoto11(1)',
    title: '海辺の特等席', // ★ タイトルを書き換えてね
    src: '/gallery/photo/fphoto11(1).jpg',
    caption: '猿島で撮影。穏やかな時間に「立ち入り禁止」をひとつまみ。', // ★ ひとこと解説をここに
    tags: ['Film', 'Canon EOS Kiss'],
    gear: 'Canon EOS Kiss / EF35-80mm F4-5.6 USM',
    date: '2026.03.09',
  },
  {
    id: 'photo-fphoto13',
    title: 'ピンクの紫陽花', // ★ タイトルを書き換えてね
    src: '/gallery/photo/fphoto13.jpg',
    caption: 'Kiss7が届いて、電池を電機屋で自転車で買いに行ってすぐに撮った一枚。', // ★ ひとこと解説をここに
    tags: ['Film', 'Canon EOS Kiss 7'],
    gear: 'Canon EOS Kiss 7 / EF50mm F1.8 STM',
    date: '2026.06.06',
  },
  {
    id: 'photo-fphoto20(4)',
    title: 'ナイスグッド', // ★ タイトルを書き換えてね
    src: '/gallery/photo/fphoto20(4).jpg',
    caption:
      '石川県能登の「ポケモンwithのと里山空港」で撮った一枚。キャラクターモニュメントの「良さ」に、より虜になった。', // ★ ひとこと解説をここに
    tags: ['Film', 'Canon EOS Kiss 7'],
    gear: 'Canon EOS Kiss 7 / EF50mm F1.8 STM',
    date: '2026.09.16',
  },
  {
    id: 'photo-fphoto22(1)_1',
    title: '雑談日和', // ★ タイトルを書き換えてね
    src: '/gallery/photo/fphoto22(1)_1.jpg',
    caption:
      '野川での秋刀魚焼き大会の合間に撮影した一枚。釣り人おじいちゃんたちは何を話していたんだろう。', // ★ ひとこと解説をここに
    tags: ['Film', 'Canon EOS Kiss 7'],
    gear: 'Canon EOS Kiss 7 / EF50mm F1.8 STM',
    date: '2026.11.03',
  },
  {
    id: 'photo-fphoto25(2)',
    title: 'したたかな猫', // ★ タイトルを書き換えてね
    src: '/gallery/photo/fphoto25(2).jpg',
    caption:
      '陣馬山→高尾山のソロ登山の道中にみかけた黒猫。自由に闊歩していたところを撮らせてもらった。山にフィルムカメラを持っていくのが初めての試みだったが、とても良い結果となった。', // ★ ひとこと解説をここに
    tags: ['Film', 'Canon EOS Kiss 7'],
    gear: 'Canon EOS Kiss 7 / EF70-300mm f/4-5.6 IS STM USM',
    date: '2026.08.26',
  },
  {
    id: 'photo-fphoto28(1)',
    title: '七夕祭り', // ★ タイトルを書き換えてね
    src: '/gallery/photo/fphoto28(1).jpg',
    caption: '仙台で撮影。なんと、本物の七夕祭りは撮影前日で最終日だった...。', // ★ ひとこと解説をここに
    tags: ['Film', 'Canon EOS Kiss 7'],
    gear: 'Canon EOS Kiss 7 / EF50mm F1.8 STM',
    date: '2026.08.10',
  },
  {
    id: 'photo-fphoto29(3)~2',
    title: 'ちいさな森', // ★ タイトルを書き換えてね
    src: '/gallery/photo/fphoto29(3)~2.jpg',
    caption: '舎人公園にて撮影。小雨が降る中の、しっとりした感じがきちんと写ったと思う', // ★ ひとこと解説をここに
    tags: ['Film', 'Canon EOS Kiss 7'],
    gear: 'Canon EOS Kiss 7 / EF50mm F1.8 STM',
    date: '2026.09.28',
  },
  {
    id: 'photo-fphoto31(2)',
    title: '陣馬の白馬', // ★ タイトルを書き換えてね
    src: '/gallery/photo/fphoto31(2).jpg',
    caption: '陣馬山山頂で撮影。山頂にそびえる姿が美しい。', // ★ ひとこと解説をここに
    tags: ['Film', 'Canon EOS Kiss 7'],
    gear: 'Canon EOS Kiss 7 / EF70-300mm f/4-5.6 IS STM USM',
    date: '2026.08.26',
  },
  {
    id: 'photo-img_0162',
    title: '祖先', // ★ タイトルを書き換えてね
    src: '/gallery/photo/IMG_0162.jpg',
    caption:
      '静岡の小室山で撮影。迫力満点。生き物の祖先である恐竜にはロマンが詰まっているなと感じる。2025年度の調布祭写真展にも出展。', // ★ ひとこと解説をここに
    tags: ['Digital', 'Canon EOS Kiss M2'],
    gear: 'Canon EOS Kiss M2 / EF-M22mm f/2 STM',
    settings: '22mm · F4 · 1/1600s · ISO 200',
    date: '2025.03.26',
  },
  {
    id: 'photo-img_0258',
    title: 'あくび', // ★ タイトルを書き換えてね
    src: '/gallery/photo/IMG_0258 (1).jpg',
    caption:
      '静岡旅行中、神社の境内で出会った。この猫ちゃんには、いつまでも観光客を気にせず、のんびり過ごしてほしいものです。2025年度の調布祭写真展にも出展。', // ★ ひとこと解説をここに
    tags: ['Digital', 'Canon EOS Kiss M2'],
    gear: 'Canon EOS Kiss M2 / EF-M55-200mm f/4.5-6.3 IS STM',
    settings: '167mm · F6.3 · 1/40s · ISO 100',
    date: '2025.03.26',
  },
  {
    id: 'photo-img_0305',
    title: '蛇滝', // ★ タイトルを書き換えてね
    src: '/gallery/photo/IMG_0305.jpg',
    caption: '静岡の河津七滝のうちの一つ、蛇滝を撮影。蛇の鱗のような岩肌が不思議でかっこいい。', // ★ ひとこと解説をここに
    tags: ['Digital', 'Canon EOS Kiss M2'],
    gear: 'Canon EOS Kiss M2 / EF-M22mm f/2 STM',
    settings: '22mm · F2 · 1/320s · ISO 125',
    date: '2025.03.27',
  },
  {
    id: 'photo-img_0535',
    title: '桜道のバス渋滞', // ★ タイトルを書き換えてね
    src: '/gallery/photo/IMG_0535.jpg',
    caption: '写真研究部の撮影会で撮影。桜並木がきれい。', // ★ ひとこと解説をここに
    tags: ['Digital', 'Canon EOS Kiss M2'],
    gear: 'Canon EOS Kiss M2 / EF-M55-200mm f/4.5-6.3 IS STM',
    settings: '55mm · F4.5 · 1/80s · ISO 100',
    date: '2025.03.31',
  },
  {
    id: 'photo-img_0791',
    title: '午後の蓮の葉', // ★ タイトルを書き換えてね
    src: '/gallery/photo/IMG_0791.jpg',
    caption: 'たしか、御岳山あたりで撮影。影の感じがお気に入り。', // ★ ひとこと解説をここに
    tags: ['Digital', 'Canon EOS Kiss M2'],
    gear: 'Canon EOS Kiss M2 / EF-M55-200mm f/4.5-6.3 IS STM',
    settings: '200mm · F6.3 · 1/500s · ISO 400',
    date: '2025.05.05',
  },
  {
    id: 'photo-img_20220621_224355',
    title: '雲の上の富士', // ★ タイトルを書き換えてね
    src: '/gallery/photo/IMG_20220621_224355.jpg',
    caption: '金峰山で撮影。雲の上の富士山は突き抜けている感じがしてかっこいい。', // ★ ひとこと解説をここに
    tags: ['Digital', 'Canon EOS Kiss M2'],
    gear: 'Canon EOS Kiss M2 / EF-M55-200mm f/4.5-6.3 IS STM',
    date: '2022.06.19',
  },
  {
    id: 'photo-img_20250612_181533',
    title: '初フィルム(※フィルムの期限は20年前)', // ★ タイトルを書き換えてね
    src: '/gallery/photo/IMG_20250612_181533.jpg',
    caption:
      '母から譲り受けたフィルムカメラで初めての撮影。家の中で練習した。20年前のフィルムは色味も粒子感も流石にやばかった笑。', // ★ ひとこと解説をここに
    tags: ['Film', 'Canon EOS Kiss'],
    gear: 'Canon EOS Kiss / EF35-80mm F4-5.6 USM',
    date: '2025.06.06',
  },
  {
    id: 'photo-img_20250828_211243',
    title: '水草の揺らぎ', // ★ タイトルを書き換えてね
    src: '/gallery/photo/IMG_20250828_211243.jpg',
    caption: '母の実家近くで撮影。フィルムの淡い感じがマッチした。', // ★ ひとこと解説をここに
    tags: ['Film', 'Canon EOS Kiss'],
    gear: 'Canon EOS Kiss / EF35-80mm F4-5.6 USM',
    date: '2025.08.28',
  },
  {
    id: 'photo-img_8726',
    title: '青と翼', // ★ タイトルを書き換えてね
    src: '/gallery/photo/IMG_8726.jpg',
    caption:
      '岩手県宮古市にて撮影。縦横無尽に飛び回る群れの中で、ひときわ大きな翼が、雄大に青空を滑空していく。 その一瞬を、夢中で切り取りました。2025年度の調布祭写真展にも出展。', // ★ ひとこと解説をここに
    tags: ['Digital', 'Canon EOS Kiss M2'],
    gear: 'Canon EOS Kiss M2 / EF-M15-45mm f/3.5-6.3 IS STM',
    settings: '45mm · F6.3 · 1/800s · ISO 320',
    date: '2024.08.08',
  },
  {
    id: 'photo-img_9806',
    title: '夜空の灯台', // ★ タイトルを書き換えてね
    src: '/gallery/photo/IMG_9806.jpg',
    caption: '春休みに行った江の島シーキャンドル。イルミネーションを見ると冬って感じがする。', // ★ ひとこと解説をここに
    tags: ['Digital', 'Canon EOS Kiss M2'],
    gear: 'Canon EOS Kiss M2 / EF-M22mm f/2 STM',
    settings: '22mm · F2.2 · 1/160s · ISO 2000',
    date: '2025.02.20',
  },
  {
    id: 'photo-pict0007(3)',
    title: 'ロボット?', // ★ タイトルを書き換えてね
    src: '/gallery/photo/PICT0007(3).jpg',
    caption:
      '京王線沿線の駅を回る長距離徒歩の間に見つけたガンダム似のモニュメント。Charmeraに合う被写体を探すのも、それもまた「撮影力」なのかもしれない。', // ★ ひとこと解説をここに
    tags: ['Digital', 'Toy Camera', 'KODAK CHARMERA'],
    gear: 'KODAK CHARMERA',
    date: '2026.10.14',
  },
  {
    id: 'photo-pict0022(2)',
    title: '現代の建物', // ★ タイトルを書き換えてね
    src: '/gallery/photo/PICT0022 (2).jpg',
    caption: 'Kodak Charmeraは、すぐブレるので難しいが、慣れるとすごく楽しい。軽いし。', // ★ ひとこと解説をここに
    tags: ['Digital', 'Toy Camera', 'KODAK CHARMERA'],
    gear: 'KODAK CHARMERA',
    date: '2026.06.25',
  },
  {
    id: 'photo-pict0032(3)',
    title: '上野の雑踏', // ★ タイトルを書き換えてね
    src: '/gallery/photo/PICT0032(3).jpg',
    caption:
      'Kodak Charmeraはゴチャゴチャしてる所にあっているのかも知れない。空が白飛びしやすいのも、それはそれで味かな。', // ★ ひとこと解説をここに
    tags: ['Digital', 'Toy Camera', 'KODAK CHARMERA'],
    gear: 'KODAK CHARMERA',
    date: '2026.06.25',
  },
  {
    id: 'photo-0011',
    title: '木陰の大樹', // ★ タイトルを書き換えてね
    src: '/gallery/photo/0011.jpg',
    caption: '2026年度写真研究部新歓撮影会にて。たしか昭和記念公園(新宿御苑かも)', // ★ ひとこと解説をここに
    tags: ['Film', 'Canon EOS Kiss'],
    gear: 'Canon EOS Kiss',
    date: '2026.04.18',
  },
  {
    id: 'photo-0338',
    title: '仮設', // ★ タイトルを書き換えてね
    src: '/gallery/photo/0338.jpg',
    caption:
      '多摩川河川敷にて。ぽつんと立つ仮設トイレ。モノクロにするだけでトイレの庶民感が少し減るのは面白い。', // ★ ひとこと解説をここに
    tags: ['Film', 'Canon EOS Kiss 7'],
    gear: 'Canon EOS Kiss 7 / EF50mm f/1.8 STM',
    date: '2026.07.11',
  },
  {
    id: 'photo-0355',
    title: 'ビルと雑草', // ★ タイトルを書き換えてね
    src: '/gallery/photo/0355.jpg',
    caption: '多摩川河川敷にて。ビルと雑草のコントラストを切り取った。', // ★ ひとこと解説をここに
    tags: ['Film', 'Canon EOS Kiss 7'],
    gear: 'Canon EOS Kiss 7 / EF50mm f/1.8 STM',
    date: '2026.07.11',
  },
  {
    id: 'photo-0754',
    title: '曇天東京', // ★ タイトルを書き換えてね
    src: '/gallery/photo/0754.jpg',
    caption: '東京歩きスナップ。曇天さとフィルム独特のピンクがいい感じに合わさったのが良かった。', // ★ ひとこと解説をここに
    tags: ['Film', 'Canon EOS Kiss 7'],
    gear: 'Canon EOS Kiss 7 / EF50mm F1.8 STM',
    date: '2026.08.03',
  },
  {
    id: 'photo-7',
    title: '苔むす守護者', // ★ タイトルを書き換えてね
    src: '/gallery/photo/IMG_1.jpg',
    caption:
      '群馬・箱島不動尊を護る一対の像のうち、より深く苔むした吽像を捉えた。2026年度の調布祭写真展にも出展。', // ★ ひとこと解説をここに
    tags: ['Digital', 'Canon EOS R6'],
    gear: 'Canon EOS R6 / RF24-105mm F4-7.1 IS STM',
    settings: '35mm · F4.5 · 1/400s · ISO 1600',
    date: '2026.06.14',
  },
];
