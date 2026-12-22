// Blocks every post of a site shows word for word: the reviews wall and the common questions. They are kept with the
// site's reference post ("sharedFrom" in content/templates/post-page.json) in content/page-copies/posts/.
import { pageCopies } from '@/lib/data/pageCopies';
import type { PostShared } from '@/types/pageCopy';

export function postShared(from: string): PostShared {
  const shared = pageCopies('posts', from.startsWith('/reno/') ? 'reno' : 'main').get(from)?.shared;
  if (!shared?.reviews || !shared.faq) throw new Error(`content/templates/post-page.json: sharedFrom ${from} has no "shared" blocks in content/page-copies/posts/`);
  return shared;
}
