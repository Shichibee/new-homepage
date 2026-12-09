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

// ★ イラストコーナーのデータ（public/gallery/art/ に画像を入れてここに追加）
export const illustrationItems: GalleryItem[] = [
  {
    id: 'illust-1',
    title: 'オリジナルちびキャラ',
    src: sampleSvg('Illustration 01', '#0082c8', '#667db6'),
    caption: 'Inkscapeで描いたベクターのちびキャライラスト。',
    tags: ['Vector', 'Inkscape'],
    gear: 'Inkscape',
    date: '2026.11',
  },
  {
    id: 'illust-2',
    title: 'キャラクターイラスト',
    src: sampleSvg('Illustration 02', '#1d4350', '#a43931'),
    caption: 'ibisPaintで描いたイラスト。',
    tags: ['Raster', 'ibisPaint'],
    gear: 'ibisPaint',
    date: '2026.11',
  },
];
