from pathlib import Path
from PIL import Image, ImageOps
import re

# フォルダとファイルの設定
RAW_DIR = Path("raw_photos")                        # 元データ（高画質・EXIFあり）を入れる場所
OUT_PHOTO_DIR = Path("site/assets/gallery/photo")   # サイト公開用（軽量化済み）の出力先
GALLERY_TS = Path("src/data/photo.ts")              # 登録済みチェック用
OUT_FILE = Path("scripts/generated_photos.txt")     # 生成したTSコードの出力先

# 圧縮の設定
MAX_SIZE = 1600     # 長辺の最大ピクセル数（1600pxあればPCでも十分綺麗です）
JPEG_QUALITY = 85   # 画質（80〜85が見た目と軽さのバランス最強）

# 出力先フォルダがなければ自動で作る
OUT_PHOTO_DIR.mkdir(parents=True, exist_ok=True)

# すでに photo.ts に登録されている画像パスを調べる
existing_text = GALLERY_TS.read_text(encoding="utf-8") if GALLERY_TS.exists() else ""
existing_srcs = set(re.findall(r"src:\s*['\"]([^'\"]+)['\"]", existing_text))


def format_exposure(val):
    if val is None:
        return None
    f = float(val)
    if f <= 0:
        return None
    if f < 1:
        return f"1/{round(1 / f)}s"
    return f"{f:g}s"


def read_exif(img: Image.Image):
    exif = img.getexif()
    if not exif:
        return {}

    model = str(exif.get(272, "")).strip()  # カメラ名
    sub = exif.get_ifd(0x8769) or {}

    lens = str(sub.get(42036, "")).strip()  # レンズ名
    focal = sub.get(37386)                  # 焦点距離
    fnumber = sub.get(33437)                # F値
    exposure = sub.get(33434)               # シャッタースピード
    iso = sub.get(34855)                    # ISO感度
    date_raw = str(sub.get(36867, "")).strip()  # 撮影日時

    if isinstance(iso, tuple) and iso:
        iso = iso[0]

    date_str = ""
    if date_raw:
        date_str = date_raw.split(" ")[0].replace(":", ".")

    short_model = model.replace("Canon ", "") if model else ""

    parts = []
    if focal is not None:
        parts.append(f"{round(float(focal))}mm")
    if fnumber is not None:
        parts.append(f"F{float(fnumber):g}")
    exp_str = format_exposure(exposure)
    if exp_str:
        parts.append(exp_str)
    if iso is not None:
        parts.append(f"ISO {iso}")

    gear = " / ".join([p for p in [short_model, lens] if p])
    settings = " · ".join(parts)

    return {
        "model": short_model,
        "gear": gear,
        "settings": settings,
        "date": date_str,
    }


def compress_and_save(img: Image.Image, dest_path: Path):
    # 縦向き写真の回転情報（EXIF Orientation）を画像データ自体に反映する
    fixed_img = ImageOps.exif_transpose(img)

    # 縦横比を保ったまま、長辺が MAX_SIZE 以下になるように縮小（元が小さければ拡大しない）
    fixed_img.thumbnail((MAX_SIZE, MAX_SIZE), Image.Resampling.LANCZOS)

    # EXIF（GPS情報など）を含めずに軽量保存する
    suffix = dest_path.suffix.lower()
    if suffix == ".png":
        fixed_img.save(dest_path, format="PNG", optimize=True)
    elif suffix == ".webp":
        fixed_img.save(dest_path, format="WEBP", quality=JPEG_QUALITY)
    else:
        # JPEG保存時はRGBに変換（透過付き画像などが混ざってもエラーにならないように）
        if fixed_img.mode in ("RGBA", "P"):
            fixed_img = fixed_img.convert("RGB")
        fixed_img.save(dest_path, format="JPEG", quality=JPEG_QUALITY, optimize=True)


if not RAW_DIR.exists():
    print(f"⚠️ {RAW_DIR} フォルダが見つかりません。プロジェクト直下に作成してください。")
    raise SystemExit(1)

exts = {".jpg", ".jpeg", ".png", ".webp"}
files = sorted(
    [p for p in RAW_DIR.iterdir() if p.is_file() and p.suffix.lower() in exts],
    key=lambda p: p.name.lower(),
)

blocks = []
compressed_count = 0

for p in files:
    # 拡張子を小文字に統一（.JPG や .jpeg もぜんぶ .jpg に揃える）
    ext = ".jpg" if p.suffix.lower() in {".jpg", ".jpeg"} else p.suffix.lower()
    out_name = f"{p.stem}{ext}"
    dest_path = OUT_PHOTO_DIR / out_name
    src = f"/gallery/photo/{out_name}"

    with Image.open(p) as img:
        # 1. まだ公開用フォルダに軽量化版がなければ圧縮して保存
        if not dest_path.exists():
            compress_and_save(img, dest_path)
            compressed_count += 1

        # 2. まだ photo.ts に未登録ならEXIFを読み取ってコードを生成
        if src not in existing_srcs:
            info = read_exif(img)
            item_id = f"photo-{p.stem.lower()}"

            # 機材情報があるときだけ Digital とカメラ名をタグに入れる（なければ空配列）
            tags = []
            if info.get("gear"):
                tags.append("Digital")
                if info.get("model"):
                    tags.append(info["model"])
            tags_str = ", ".join([f"'{t}'" for t in tags])

            lines = [
                "  {",
                f"    id: '{item_id}',",
                f"    title: '{p.stem}', // ★ タイトルを書き換えてね",
                f"    src: '{src}',",
                "    caption: '', // ★ ひとこと解説をここに",
                f"    tags: [{tags_str}],",
            ]
            if info.get("gear"):
                lines.append(f"    gear: '{info['gear']}',")
            else:
                lines.append("    gear: '', // ★ 機材をここに")

            if info.get("settings"):
                lines.append(f"    settings: '{info['settings']}',")
            if info.get("date"):
                lines.append(f"    date: '{info['date']}',")
            lines.append("  },")
            blocks.append("\n".join(lines))

print(f"🖼️ {compressed_count} 枚の画像を軽量化して {OUT_PHOTO_DIR} に保存しました！")

if blocks:
    OUT_FILE.write_text("\n".join(blocks) + "\n", encoding="utf-8")
    print(f"✨ {len(blocks)} 枚分のデータを {OUT_FILE} に出力しました！")
else:
    print("📝 photo.ts に未登録の新しい写真はありませんでした。")