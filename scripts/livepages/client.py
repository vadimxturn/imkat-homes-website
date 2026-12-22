"""Readers of the client's own sections (the "imk-…" blocks): each gives the typed data of types/clientSections.ts, which
components/sections/client/ draws. read() stops on a section with words, links or photos its reader did not take."""
import json, re
from bs4 import BeautifulSoup
from citypages import widgets as W
from citypages.widgets import Mismatch, inner, kids, parse_photo
from livepages import blocks
from livepages.blocks import classes, need, text_of

TEMPLATE_WORDS = ['→', '★', '+', '*', 'Office', 'Visit Website', 'cities served', 'Don’t see your city?', 'Ask us', ', we may still build there.',
                  'Show all cities', 'On this page']  # drawn by the components


def photo(img):
    aria = img.attrs.pop('aria-hidden', None)
    out = parse_photo(img)
    if aria:
        img['aria-hidden'] = aria
    return out


def words(el):
    """The element's words without the arrow of a button"""
    return W.WS.sub(' ', ''.join(t for t in el.find_all(string=True) if t.parent.get('aria-hidden') != 'true')).strip(W.SPACE)


def own(el):
    """The element's words that are in no element inside it"""
    return W.WS.sub(' ', ''.join(el.find_all(string=True, recursive=False))).strip(W.SPACE)


def cta(a):
    tab = a.get('target') == '_blank'
    need(not tab or ' '.join(a.get('rel', [])) == 'noopener', 'link in a new tab')
    return {'label': words(a), 'href': a['href'], **({'newTab': True} if tab else {})}


def head(sec, eyebrow='.imk-eyebrow', title='h1, h2', text='.imk-svc__text'):
    t, e, p = sec.select_one(title), sec.select_one(eyebrow), sec.select_one(text)
    need(sec.get('aria-labelledby') == t.get('id'), 'section named by another title')
    return {**({'id': t['id']} if t.get('id') else {}), **({'eyebrow': text_of(e)} if e else {}), 'title': text_of(t), **({'text': text_of(p)} if p else {})}


def checks(sec):
    return [text_of(li) for li in sec.select('.imk-svc-checks > li')]


def points(sec):
    return [{'icon': inner(li.select_one('.imk-fin__ico')), 'title': text_of(li.strong), 'text': own(li.strong.parent)} for li in sec.select('.imk-fin__list > li')]


def facts(items, title='strong', text='span'):
    return [{'title': text_of(i.select_one(title)), 'text': text_of(i.select_one(text))} for i in items]


def photo_cards(items):
    return [{'photo': photo(i.img), **facts([i], 'h3', 'p')[0]} for i in items]


def opt(**values):
    return {k: v for k, v in values.items() if v}


def r_svc_hero(s):
    chip, rating, video = s.select_one('.imk-svc-hero__chip'), s.select_one('.imk-svc-hero__rating'), s.select_one('.imk-svc-video')
    d = {'head': head(s, text='.imk-svc-hero__text'), 'ctas': [cta(a) for a in s.select('.imk-svc__ctas > a')], **opt(checks=checks(s), points=points(s))}
    if rating:
        d['rating'] = {'value': text_of(rating.strong), 'text': own(rating)}
    if video:
        return {**d, 'video': {'youtube': video['data-yt'], 'poster': photo(video.img)}}
    if s.select_one('.imk-fin__phone'):
        return {**d, 'phone': photo(s.select_one('.imk-fin__phone'))}
    d['photo'] = photo(s.select_one('.imk-svc-hero__media > img'))
    if chip:
        d['chip'] = {'strong': text_of(chip.strong), 'text': own(chip.strong.parent)} if chip.strong else {'text': own(chip)}
    return d


def r_svc_cta(s):
    box = s.select_one('.imk-svc-cta__box')
    return {'head': head(s, text='.imk-svc-cta__box > div > p:not(.imk-eyebrow)'), 'checks': checks(s), 'ctas': [cta(a) for a in s.select('.imk-svc__ctas > a')],
            'photo': photo(s.select_one('.imk-svc-cta__img')), **opt(person='imk-svc-cta__box--person' in box['class'])}


def r_split(s):
    media, phone = s.select_one('.imk-svc-split__media > img'), s.select_one('.imk-fin__phone')
    return {'head': head(s), 'cta': cta(s.select_one('.imk-svc-split__copy > a')), **opt(photo=media and photo(media), phone=phone and photo(phone), points=points(s),
            benefits=facts(s.select('.imk-svc-benefits > li')), white=bool(s.select_one('.imk-fin__list--white')))}


def cards(selector):
    return lambda s: {'cards': photo_cards(s.select(selector))}


def shortcode(el):
    """The block as the readers of WordPress's lists expect it: in a widget with the "shortcode" box"""
    box = el if 'elementor-shortcode' in el.get('class', []) else f'<div class="elementor-shortcode">{el}</div>'
    return BeautifulSoup(f'<div>{box}</div>', 'html.parser').div


def r_projects(s):
    boxed = s.select_one('.elementor-shortcode')
    return {'projects': W.p_project_grid(shortcode(boxed or s.select_one('.projects-wrapper'))), **opt(boxed=bool(boxed))}


def r_models(s):
    return {'models': blocks.p_model_cards(shortcode(s.select_one('.elementor-shortcode')))}


def stats(items):
    return [{'value': text_of(i.strong), 'label': text_of(i.span)} for i in items]


def r_stats(s):
    return {'photo': photo(s.select_one('.imk-svc-statwrap__img')), 'stats': stats(s.select('.imk-svc-stats > li'))}


def r_compare(s):
    return {'label': s.select_one('.imk-svc-compare')['aria-label'], 'columns': [text_of(th) for th in s.select('thead th')],
            'rows': [[text_of(c) for c in kids(tr)] for tr in s.select('tbody tr')]}


def r_cases(s):
    return {'cases': [{'photo': photo(a.img), 'title': text_of(a.h3), 'badge': {'text': own(a.select_one('.imk-case__badge')), 'value': text_of(a.select_one('.imk-case__badge strong'))},
                       'specs': [{'name': text_of(x.dt), 'value': text_of(x.dd)} for x in a.select('dl > div')]} for a in s.select('.imk-case__card')]}


def city(li):
    a = li.a
    return {'name': words(li), **({'href': a['href']} if a else {})}


def r_regions(s):
    note = s.select_one('.imk-regions__note')
    return {'regions': [{'title': text_of(r.h3), 'cities': [city(li) for li in r.select('li')]} for r in s.select('.imk-region')], 'note': {'text': own(note), 'link': cta(note.a)}}


def r_care(s):
    out = []
    for a in s.select('.imk-bento__card'):
        kind = next(c[len('imk-bento__card--'):] for c in a['class'] if c.startswith('imk-bento__card--') and not c.endswith('--photo'))
        tag = a.select_one('.imk-bento__tag, .imk-eyebrow')
        p = {k: v for k, v in photo(a.img).items() if k != 'className'}
        out.append({'kind': kind, **opt(tag=tag and text_of(tag)), **facts([a], 'h3', 'p:not(.imk-eyebrow)')[0], **opt(link=a.a and cta(a.a)), 'photo': p})
    return {'cards': out}


def r_office_map(s):
    box = s.select_one('.imk-offmap')
    pins = json.loads(box['data-offices'])
    need([(o['name'], o['url']) for o in pins] == [(text_of(a), a['href']) for a in s.select('.imk-offmap__legend a')], 'offices of the map and its legend')
    return {'label': box['aria-label'], 'offices': pins}


def r_office_list(s):
    out = []
    for o in s.select('.imk-office'):
        body, addr, frame = o.select_one('.imk-office__body'), o.select_one('.imk-office__addr'), o.iframe
        need(frame['title'] == f'Map: {text_of(body.h2)}', 'office map title')
        out.append({'eyebrow': text_of(body.p), 'name': text_of(body.h2), 'text': text_of(kids(body)[2]), 'map': frame['src'], 'address': text_of(addr.strong), 'visit': own(addr),
                    'hours': [{'days': text_of(li.span), 'time': text_of(li.strong)} for li in o.select('.imk-office__hours > li')], 'ctas': [cta(a) for a in o.select('.imk-svc__ctas > a')]})
    return {'offices': out}


def r_coverage(s):
    box = s.select_one('.imk-cov__map')
    pins, offices = json.loads(box['data-offices']), s.select('.imk-cov__office')
    need(len(pins) == len(offices), 'offices of the map and the list')
    out = []
    for pin, o in zip(pins, offices):
        page, = o.select('.imk-cov__office-links > a')
        need((pin['name'], pin['addr'], pin['url']) == (text_of(o.h3) if o.h3 else None, text_of(o.select_one('.imk-cov__office-addr')), page['href']), f'office {pin["name"]} on the map and in the list')
        out.append({**pin, 'serves': text_of(o.select_one('.imk-cov__office-serves'))})
    return {'head': head(s, text='.imk-cov__text'), 'label': box['aria-label'], 'stats': stats(s.select('.imk-cov__stats > div')), 'offices': out}


def r_areas(s):
    cities = [city(li) for li in s.select('.imk-areas__grid > li')]
    need(all(c['name'] for c in cities), 'a city without a name')
    need(int(text_of(s.select_one('.imk-areas__count b'))) == len(cities), 'number of cities')
    d = head(s, text='.imk-areas__text')
    return {'head': d, 'suffix': d.pop('id')[len('imk-areas-title'):], **opt(directory='imk-areas--cities' in s['class']), 'cities': cities, 'contactHref': s.select_one('.imk-areas__empty a')['href']}


def r_legal_hero(s):
    return {'head': head(s, text='.imk-legal-hero__text'), **opt(offices='imk-legal-hero--offices' in s['class'])}


def r_legal_text(s):
    body, toc = s.select_one('.imk-legal__body'), s.select('.imk-legal__toc a')
    need(not toc or [(a['href'], text_of(a)) for a in toc] == [(f'#{h["id"]}', text_of(h)) for h in body.select('h2')], 'list of headings')
    return {**opt(contents=bool(toc)), 'html': inner(body)}


def r_intro(s):
    badge = s.select_one('.imk-intro__badge')
    figures = [{'value': own(x.dt), 'label': text_of(x.dd), 'star': True} if x.select_one('.imk-star') else {'value': text_of(x.dt.span), 'label': text_of(x.dd)} for x in s.select('dl > div')]
    return {'eyebrow': text_of(s.select_one('.imk-intro__eyebrow')), 'title': inner(s.h2), 'text': text_of(s.select_one('.imk-intro__text')), 'ctas': [cta(a) for a in s.select('.imk-intro__ctas > a')],
            'stats': figures, 'photos': [photo(i) for i in s.select('.imk-intro__photo > img')], 'badge': {'title': text_of(badge.strong), 'text': text_of(badge.small)},
            'trust': {'label': text_of(s.select_one('.imk-intro__trust-label')), 'logos': [photo(i) for i in s.select('.imk-intro__trust > img')]}}


def r_open_house(s):
    t = s.select_one('.imk-oh__ticket')
    need(t['href'] == t['data-imk-next-event'], 'address of the events')
    return {'head': head(s, '.imk-oh__eyebrow', text='.imk-oh__text'), 'steps': [{'title': text_of(li.strong), 'text': own(li.span)} for li in s.select('.imk-oh__steps > li')],
            'ctas': [cta(a) for a in s.select('.imk-oh__ctas > a')], 'photo': photo(s.select_one('.imk-oh__media > img')),
            'ticket': {'href': t['href'], **{k: text_of(t.select_one(f'.imk-oh__ticket-{c}')) for k, c in (('label', 'label'), ('title', 'title'), ('text', 'meta'))}}}


def r_interior(s):
    return {'head': head(s, '.imk-int__eyebrow', text='.imk-int__text'), 'photo': photo(s.select_one('.imk-int__media > img')), 'packages': facts(s.select('.imk-int__pkgs > li')),
            'cta': cta(s.select_one('.imk-int__btn')), 'note': text_of(s.select_one('.imk-int__note'))}


def r_financing(s):
    return {'head': head(s, text='.imk-fin__text'), 'points': points(s), 'cta': cta(s.select_one('.imk-fin__btn')), 'note': text_of(s.select_one('.imk-fin__note')), 'phone': photo(s.select_one('.imk-fin__phone'))}


def r_journey(s):
    phases = []
    for e in kids(s.select_one('.imk-jrn__track'))[1:]:
        t = lambda c: text_of(e.select_one(c))  # noqa: E731,B023
        if 'imk-jrn__phase' in e['class']:
            phases.append({'title': t('h3'), 'text': t('.imk-jrn__phase-text'), 'steps': []})
            need(t('.imk-jrn__phase-tag') == f'Phase {len(phases)}', 'number of a phase')
        elif 'imk-jrn__step' in e['class']:
            phases[-1]['steps'].append({'photo': photo(e.img), 'title': t('h3'), 'text': t('h3 + p')})
            need(t('.imk-jrn__num') == f'Step {t(".imk-jrn__node")}' and int(t('.imk-jrn__node')) == sum(len(p['steps']) for p in phases), 'number of a step')
        else:
            phases[-1]['fact'] = {'photo': photo(e.img), **{k: t(f'.imk-jrn__fact-{k}') for k in ('tag', 'title', 'text')}}
    return {'head': head(s, text='.imk-jrn__lead'), 'phases': phases}


def r_contact(s):
    form = s.form
    value = {i['name']: i.get('value') for i in form.select('input[type=hidden]')}
    name = lambda f: re.fullmatch(r'form_fields\[([\w-]+)\]', f['name'])[1]  # noqa: E731
    need(form['name'] == form['aria-label'] and value['post_id'] == value['queried_id'], 'contact form')
    fields = []
    for box in form.select('.imk-contact__field'):
        f = box.select_one('input, textarea')
        fields.append({'name': name(f), 'id': f['id'], 'label': words(box.label), 'placeholder': f['placeholder'], **opt(type=f.get('type'), autocomplete=f.get('autocomplete'),
                       required='required' in f.attrs, half='imk-contact__field--half' in box['class'])})
    items = []
    for a in s.select('.imk-contact__item'):
        body = a.select_one('.imk-contact__body')
        link = cta(a)
        items.append({'icon': inner(a.select_one('.imk-contact__icon')), 'label': text_of(body.small), 'value': text_of(body.strong), 'text': text_of(body.em), 'href': link['href'], **opt(newTab=link.get('newTab'))})
    frame = s.iframe
    return {'head': head(s, '.imk-contact__eyebrow', 'h1', '.imk-contact__text'), 'items': items, 'map': {'src': frame['src'], 'title': frame['title']},
            'card': {'title': text_of(s.select_one('.imk-contact__card-title')), 'text': text_of(s.select_one('.imk-contact__card-text'))},
            'form': {'name': form['name'], 'post': value['post_id'], 'id': value['form_id'], 'pageTitle': value['referer_title'],
                     'hidden': [{'name': name(i), **opt(value=i.get('value'))} for i in form.select('input[type=hidden]') if i['name'].startswith('form_fields')],
                     'fields': fields, 'submit': text_of(form.button)}}


def r_thank_you(s):
    figure = s.figure
    return {'head': head(s, text='.imk-ty__text'), 'next': text_of(s.select_one('.imk-ty__next')), 'steps': facts(s.select('.imk-ty__steps > li'), 'strong', 'div > span'),
            'ctas': [cta(a) for a in s.select('.imk-svc__ctas > a')], 'photo': photo(figure.img), 'caption': own(figure.figcaption)}


def r_estimate_card(s):
    """The estimate banner of the city lists: the stored copies keep live's Elementor section, the site draws the owner's card"""
    words_, title, a = s.select('.elementor-widget-text-editor'), s.select('h2'), s.select('a')
    need((len(words_), len(title), len(a)) == (2, 1, 1), 'estimate banner')
    return {'eyebrow': text_of(words_[0]), 'title': text_of(title[0]), 'text': text_of(words_[1]), 'button': cta(a[0])}


def in_section(read):
    """A section body under the usual head"""
    def whole(s):
        link = s.select_one('.imk-svc__head--row > a')
        tone = next((t for t in ('cream', 'dark') if f'imk-svc-sec--{t}' in s['class']), None)
        return {'head': {**head(s), **opt(link=link and cta(link))}, **opt(tone=tone, anchor=s.get('id')), **read(s)}
    return whole


# Elementor sections the owner had redesigned: drawn by a component of the client's sections instead of the live look
BY_ID = {'243c93d': ('estimateCard', r_estimate_card)}  # owner, 2026-12-21
# what a section holds -> (its name in the page data, its reader); the first that fits
BY_CLASS = {'imk-svc-hero': ('svcHero', r_svc_hero), 'imk-svc-cta': ('svcCta', r_svc_cta), 'imk-intro': ('intro', r_intro), 'imk-oh': ('openHouse', r_open_house), 'imk-int': ('interior', r_interior),
            'imk-fin': ('financing', r_financing), 'imk-areas': ('cityAreas', r_areas), 'imk-cov': ('coverage', r_coverage), 'imk-jrn': ('journey', r_journey), 'imk-contact': ('contact', r_contact),
            'imk-legal-hero': ('legalHero', r_legal_hero), 'imk-legal': ('legalText', r_legal_text), 'imk-offmap-sec': ('officeMap', r_office_map), 'imk-ty': ('thankYou', r_thank_you),
            'imk-ty-proj': ('thankYouProjects', in_section(r_projects))}
BY_BODY = {'.imk-svc-split': ('split', lambda s: {k: v for k, v in in_section(r_split)(s).items()}), '.imk-svc-grid--photo': ('photoGrid', in_section(cards('.imk-svc-grid > li'))),
           '.imk-who': ('photoList', in_section(cards('.imk-who > li'))), '.imk-steps7': ('steps', in_section(cards('.imk-steps7 > li'))), '.projects-wrapper': ('projectRow', in_section(r_projects)),
           '.models-wrapper': ('modelRow', in_section(r_models)), '.imk-svc-statwrap': ('stats', in_section(r_stats)), '.imk-svc-compare': ('compare', in_section(r_compare)),
           '.imk-case': ('cases', in_section(r_cases)), '.imk-regions': ('regions', in_section(r_regions)), '.imk-bento': ('care', in_section(r_care)), '.imk-offices': ('officeList', r_office_list)}


def taken(sec, data):
    """Every word, link and photo of the section is in its data or drawn by the component"""
    text = W.WS.sub(' ', ' '.join(strings(data)))
    plain = W.WS.sub(' ', re.sub(r'<[^>]+>', ' ', text))
    for t in sec.find_all(string=True):
        t = W.WS.sub(' ', t).strip(W.SPACE)
        if t and t not in text and t not in plain and t.replace('&', '&amp;') not in text and t not in TEMPLATE_WORDS and not re.fullmatch(r'\d+|(Step|Phase) \d+', t):
            raise Mismatch(f'words the reader does not take: "{t[:80]}"')
    for e in sec.select('[href], [src]'):
        link = e.get('href') or e.get('src')
        need(link.startswith('#l') or link in text or link.replace('&', '&amp;') in text, f'link or photo the reader does not take: {link[:90]}')


def strings(value):
    if isinstance(value, dict):
        for v in value.values():
            yield from strings(v)
    elif isinstance(value, list):
        for v in value:
            yield from strings(v)
    elif isinstance(value, str):
        yield value


def read(sec):
    """(name, data) of one of the client's sections; None when it is none of them"""
    found = BY_ID.get(sec.get('data-id')) or next((BY_CLASS[c] for c in reversed(sec.get('class', [])) if c in BY_CLASS), None)
    if not found and 'imk-svc-sec' in sec.get('class', []):
        found = next((v for sel, v in BY_BODY.items() if sec.select_one(sel)), None)
    if not found:
        return None
    name, reader = found
    try:
        data = reader(sec)
        taken(sec, data)
    except (AttributeError, KeyError, TypeError, StopIteration) as e:
        raise Mismatch(f'{name} in another shape than its reader knows: {type(e).__name__} {e}')
    return f'client/{name}', data
