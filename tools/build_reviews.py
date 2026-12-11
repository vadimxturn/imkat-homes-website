"""Build the Google reviews wall (two offset rows, opposite drift) from content/reviews.json.

Writes content/overrides/_global/reviews.html, which apply_overrides.py swaps in for every
"Homeowners Love Building With IMKAT" testimonials section on the site.
"""
import html, json, os, sys

REPO = sys.argv[1] if len(sys.argv) > 1 else "."
data = json.load(open(os.path.join(REPO, "content", "reviews.json")))
url = html.escape(data["url"], quote=True)

G_ICON = ('<svg class="imk-rev__g" width="20" height="20" viewBox="0 0 48 48" aria-label="Google review" role="img">'
          '<path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/>'
          '<path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/>'
          '<path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z"/>'
          '<path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"/></svg>')
STAR = '<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path fill="#FBBC05" d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6-4.9-4.6 6.6-.8z"/></svg>'
COLORS = ["#5A4B38", "#B8915F", "#0F0F0F", "#7A6A55", "#9C7A4E"]


def card(r, i, hidden=False):
    name = html.escape(r["n"])
    initial = html.escape(r["n"].strip()[:1].upper())
    avatar = (f'<span class="imk-rev__avatar" style="background:{COLORS[i % len(COLORS)]}">'
              f'<span>{initial}</span>'
              f'<img src="{html.escape(r["a"], quote=True)}" alt="" width="40" height="40" loading="lazy" referrerpolicy="no-referrer" onerror="this.remove()"></span>')
    aria = ' aria-hidden="true"' if hidden else ""
    tab = ' tabindex="-1"' if hidden else ""
    return (
        f'<article class="imk-rev__card"{aria}>'
        f'<header class="imk-rev__head">{avatar}<span class="imk-rev__who"><strong>{name}</strong><small>{html.escape(r["d"])}</small></span><span class="imk-rev__gi" role="img" aria-label="Google review"></span></header>'
        f'<div class="imk-rev__stars" role="img" aria-label="Rated 5 out of 5"></div>'
        f'<p class="imk-rev__text">{html.escape(r["t"])}</p>'
        f'<a class="imk-rev__more" href="{url}" target="_blank" rel="noopener"{tab}>Read more<span class="screen-reader-text"> of {name}’s review on Google</span></a>'
        f'</article>'
    )


reviews = data["reviews"]
half = (len(reviews) + 1) // 2
rows = [reviews[:half], reviews[half:]]


def row(items, offset, direction):
    base = "".join(card(r, offset + i) for i, r in enumerate(items))
    # the second copy needed for a seamless loop is cloned in the browser (app.js)
    return f'<div class="imk-rev__row imk-rev__row--{direction}"><div class="imk-rev__track" data-loop>{base}</div></div>'


out = f'''<section class="imk-rev" aria-labelledby="imk-rev-title">
  <div class="imk-rev__intro">
    <p class="imk-rev__eyebrow"><span aria-hidden="true"></span>Testimonials</p>
    <h2 id="imk-rev-title" class="imk-rev__title">Homeowners Love Building With IMKAT.</h2>
    <p class="imk-rev__sub">With hundreds of successful ADU projects completed, we’re proud to be one of the most trusted ADU builders across California. See what real homeowners have to say about working with our team.</p>
    <a class="imk-rev__badge" href="{url}" target="_blank" rel="noopener">
      {G_ICON}
      <span class="imk-rev__badge-score">{data["rating"]}</span>
      <span class="imk-rev__badge-stars" aria-hidden="true">{STAR * 5}</span>
      <span class="imk-rev__badge-count">{data["count"]} Google reviews</span>
    </a>
  </div>
  <div class="imk-rev__wall">
    {row(rows[0], 0, "left")}
    {row(rows[1], half, "right")}
  </div>
</section>
'''
os.makedirs(os.path.join(REPO, "content", "overrides", "_global"), exist_ok=True)
open(os.path.join(REPO, "content", "overrides", "_global", "reviews.html"), "w").write(out)
print(f"reviews section: {len(reviews)} reviews, {len(out)} bytes")
