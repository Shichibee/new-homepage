/**
 * 指定されたURLのページから OGP画像（サムネイル）のURLを自動取得する
 */
export async function fetchOgImage(url: string): Promise<string | undefined> {
  try {
    const res = await fetch(url);
    if (!res.ok) return undefined;
    const html = await res.text();

    // <meta property="og:image" content="..."> を探す
    const match =
      html.match(/<meta[^>]+property=["']og:image["'][^>]+content=["']([^"']+)["']/i) ||
      html.match(/<meta[^>]+content=["']([^"']+)["'][^>]+property=["']og:image["']/i);

    return match?.[1];
  } catch {
    return undefined;
  }
}
