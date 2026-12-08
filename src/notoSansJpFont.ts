const loadFontBase64 = async () => {
  const response = await fetch(`${import.meta.env.BASE_URL}fonts/NotoSansJP-Regular.ttf`);
  if (!response.ok) throw new Error(`Failed to load the font: ${response.status} ${response.statusText}`);
  return new Uint8Array(await response.arrayBuffer()).toBase64();
};

/** 日本語フォント (Noto Sans JP) の Base64 文字列。モジュールの読み込み時にフェッチを始める。失敗時は undefined。 */
export const notoSansJpBase64 = loadFontBase64().catch((error) => {
  console.error("Error preloading fonts:", error);
  return undefined;
});
