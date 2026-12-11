import { getInstagramPosts, IG_PROFILE, IG_HANDLE } from '@/lib/instagram';

const igIcon = (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
  </svg>
);

// "Follow along" strip shown above the footer on every page, with the latest Instagram posts.
export default async function InstagramFeed() {
  const posts = await getInstagramPosts(6);
  return (
    <section className={`imk-ig${posts.length ? '' : ' imk-ig--empty'}`} aria-labelledby="imk-ig-title">
      <div className="imk-ig__inner">
        <div className="imk-ig__head">
          <div>
            <p className="imk-ig__eyebrow"><span />Instagram</p>
            <h2 className="imk-ig__title" id="imk-ig-title">Follow along {IG_HANDLE}</h2>
            <p className="imk-ig__text">New builds, walkthroughs and open houses, straight from the job site.</p>
          </div>
          <a className="imk-ig__btn" href={IG_PROFILE} target="_blank" rel="noopener">
            {igIcon}Follow us
          </a>
        </div>
        {posts.length > 0 && (
          <ul className="imk-ig__grid">
            {posts.map((p) => (
              <li key={p.id}>
                <a className="imk-ig__tile" href={p.url} target="_blank" rel="noopener" aria-label={p.caption || 'View on Instagram'}>
                  <img src={p.image} alt={p.caption || 'IMKAT Homes on Instagram'} loading="lazy" decoding="async" />
                  {(p.video || p.album) && <span className="imk-ig__badge">{p.video ? 'Video' : 'Album'}</span>}
                  <span className="imk-ig__hover">{igIcon}</span>
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
