// Latest posts from the IMKAT Instagram account (Instagram API with Instagram Login).
// Needs INSTAGRAM_ACCESS_TOKEN (a long-lived token for @imkat.homes). Cached for an hour.
export const IG_PROFILE = 'https://www.instagram.com/imkat.homes/';
export const IG_HANDLE = '@imkat.homes';

export async function getInstagramPosts(limit = 6) {
  const token = process.env.INSTAGRAM_ACCESS_TOKEN;
  if (!token) return [];
  const fields = 'id,caption,media_type,media_url,thumbnail_url,permalink,timestamp';
  try {
    const res = await fetch(
      `https://graph.instagram.com/me/media?fields=${fields}&limit=${limit}&access_token=${encodeURIComponent(token)}`,
      { next: { revalidate: 3600, tags: ['instagram'] } }
    );
    if (!res.ok) return [];
    const json = await res.json();
    return (json.data || [])
      .map((p) => ({
        id: p.id,
        url: p.permalink,
        image: p.media_type === 'VIDEO' ? p.thumbnail_url : p.media_url,
        video: p.media_type === 'VIDEO',
        album: p.media_type === 'CAROUSEL_ALBUM',
        caption: (p.caption || '').split('\n')[0].slice(0, 120),
      }))
      .filter((p) => p.image && p.url)
      .slice(0, limit);
  } catch {
    return [];
  }
}
