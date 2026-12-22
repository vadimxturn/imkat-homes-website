#!/usr/bin/env python3
"""Takes the rules out of the stylesheets copied from WordPress (public/wp/) that can never apply: every selector of the
rule needs a class that is on no page of the build and is written nowhere in the site's code, data or scripts.

usage: npx next build && python3 scripts/prune-css.py [--check] [other checkout ...]
       --check          only say how much would go
       other checkout   a folder of another session's work, whose classes are kept too

Not touched: the site's own and the client's stylesheets (custom.css, site-extra.css, fixes.css, buyer.css, packages.css,
landing/). A page copied again from live may need a rule that is gone: take it back from git
(git log -- public/wp/css/global.css)."""
import glob, html, os, re, sys

OWN = {'custom.css', 'site-extra.css', 'fixes.css', 'buyer.css', 'packages.css'}
# classes that public/wp/js/app.js, or a browser script written like it, puts together from pieces, and those of widgets
# loaded from elsewhere in the browser (ti-: the Instagram strip in the footer, cdn.trustindex.io)
MADE = re.compile(r'(slick|swiper|e-form|e-|elementor-(message|popup|lightbox|slideshow|animated|animation|invisible|sticky|active|field|error|widget-form)|dialog|animated|fade|zoom|slide|bounce|imk|she-|is-(?!layout)|leaflet|flatpickr|ti-)')
WORD = re.compile(r'[A-Za-z_][\w-]*')
CODE = ('.ts', '.tsx', '.js', '.jsx', '.mjs', '.json', '.html')
check = '--check' in sys.argv
others = [a for a in sys.argv[1:] if a != '--check']


def words():
    found = set()
    built = [f for f in glob.glob('.next/server/app/**/*', recursive=True) if f.endswith(('.html', '.body')) and '/wp-css/' not in f]
    if len(built) < 800:
        sys.exit(f'only {len(built)} built pages in .next: run "npx next build" first')
    files = built + [f for root in ['.'] + others for d in ('app', 'components', 'lib', 'content', 'public/wp') for f in glob.glob(f'{root}/{d}/**/*', recursive=True)
                     if f.endswith(CODE) or os.path.basename(f) in OWN]
    for f in files:
        if not os.path.isfile(f):  # another session may be changing its files right now
            continue
        found |= set(WORD.findall(html.unescape(open(f, errors='ignore').read())))
    return found


# comments, strings and url(...) are taken whole, so a brace inside them does not count
PIECE = re.compile(r'/\*.*?\*/|"(?:\\.|[^"\\])*"|\'(?:\\.|[^\'\\])*\'|url\((?:\s*(?:"[^"]*"|\'[^\']*\')\s*|[^)]*)\)|[{}]', re.S)


def blocks(css, at=0, end=None):
    """(start, brace, close) of each block between `at` and `end`, not of those inside them"""
    depth, start, brace = 0, at, None
    for m in PIECE.finditer(css, at, len(css) if end is None else end):
        if m[0] == '{':
            if depth == 0:
                brace = m.start()
            depth += 1
        elif m[0] == '}':
            depth -= 1
            if depth < 0:
                raise ValueError('a } too many')
            if depth == 0:
                yield start, brace, m.end()
                start = m.end()
    if depth:
        raise ValueError('a { without its }')


def selectors(head):
    return re.split(r',(?![^(\[]*[)\]])', head)


def dead(head, known):
    head = re.sub(r'/\*.*?\*/', '', head, flags=re.S)
    head = head.rsplit(';', 1)[-1]  # an @import or @charset before it
    if '\\' in head or not head.strip():
        return False
    for s in selectors(head):
        plain = re.sub(r'\[[^\]]*\]', '', s)
        if re.search(r':(is|where|has|matches)\(', plain):
            return False
        plain = re.sub(r':not\([^)]*\)', '', plain)
        if all(c in known or MADE.match(c) for c in re.findall(r'\.([A-Za-z_][\w-]*)', plain)):
            return False
    return True


def prune(css, known, at=0, end=None):
    out, last = [], at
    for start, brace, close in blocks(css, at, end):
        head = css[start:brace]
        name = re.sub(r'/\*.*?\*/', '', head, flags=re.S).rsplit(';', 1)[-1].strip()
        if re.match(r'@(media|supports|container|layer)\b', name):
            inner = prune(css, known, brace + 1, close - 1)
            out.append(css[last:brace + 1] + inner + '}' if inner.strip() else keep(head))
        elif name.startswith('@') or not dead(head, known):
            out.append(css[last:close])
        else:
            out.append(keep(head))
        last = close
    return ''.join(out) + css[last:len(css) if end is None else end]


def keep(head):
    """What stands before a removed rule and is not part of it (@charset, @import)"""
    i = re.sub(r'"[^"]*"|\'[^\']*\'|\([^)]*\)', lambda m: 'x' * len(m[0]), head).rfind(';')
    return head[:i + 1]


known = words()
before = after = changed = 0
for f in sorted(glob.glob('public/wp/**/*.css', recursive=True)):
    if os.path.basename(f) in OWN or '/landing/' in f:
        continue
    css = open(f, encoding='utf-8', newline='').read()
    try:
        new = prune(css, known)
    except ValueError as e:
        print(f'{f}: left as it is ({e})')
        continue
    before += len(css)
    after += len(new)
    changed += new != css
    if new != css and not check:
        open(f, 'w', encoding='utf-8', newline='').write(new)
print(f'{changed} stylesheets, {before // 1024} KB -> {after // 1024} KB' + (' (nothing written)' if check else ''))
