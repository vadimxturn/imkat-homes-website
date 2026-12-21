"""Readers of the blocks WordPress drew on the service, list and landing pages (shortcodes), next to the widgets of
scripts/citypages/widgets.py. Each gives the typed data of types/liveBlocks.ts; lib/render/liveBlocks.ts draws it."""
import json, re, subprocess
from pathlib import Path
from citypages import widgets as W
from citypages.widgets import Mismatch, inner, kids, only, parse_photo


def text_of(el):
    """The words of an element, without its drawings and markup"""
    return W.WS.sub(' ', el.get_text()).strip(W.SPACE)


def classes(el):
    return ' '.join(el.get('class', []))


def need(ok, what):
    if not ok:
        raise Mismatch(what)


def p_calculator(w):
    """The calculator's starting choices: from the site's compact one (lib/calculator/compact.ts) or the live plugin's"""
    calc = only(W.shortcode_body(w), 'div')
    if classes(calc) != 'imk-calc':
        return W.p_calculator(w)
    d = {'size': int(calc.get('data-imk-start', 0)),
         'presets': [{'label': text_of(b.b), 'size': int(b['data-size'])} for b in calc.select('.imk-calc__size')],
         'counties': [text_of(o) for o in calc.select('option')]}
    title = calc.select_one('.imk-calc__title')
    if title:
        d['head'] = {'eyebrow': text_of(calc.select_one('.imk-calc__eyebrow')), 'title': text_of(title), 'text': text_of(calc.select_one('.imk-calc__sub'))}
        if title.get('id'):
            d['head']['id'] = title['id']
    chosen = calc.select_one('option[selected]')
    if chosen:
        d['county'] = text_of(chosen)
    return d


def p_model_filter(w):
    """The model list of one category, or of all: the site's script fills the grid; the page holds the two filters"""
    box = only(W.shortcode_body(w), 'div')
    one = box['id'] == 'models-area-bath-wrapper-category'
    need(set(box.attrs) == ({'data-category', 'id'} if one else {'id'}), 'model filter')
    baths, areas = box.select('select')
    options = lambda s: [{'value': o['value'], 'label': text_of(o)} for o in kids(s)]  # noqa: E731
    return {**({'category': box['data-category']} if one else {}), 'bathrooms': options(baths), 'areas': options(areas)}


def p_featured_project(w):
    """The big photo slider of one finished project; empty where the category has none"""
    box = only(W.shortcode_body(w), 'div', 'featured-model-gallery')
    if not kids(box):
        return {}
    gallery, info = kids(only(box, 'div', 'featured-project'))
    badge, head, meta, desc, link = kids(info)
    facts = [kids(li) for li in kids(meta)]
    return {'project': {'photos': [parse_photo(only(s, 'img')) for s in kids(gallery)], 'badge': text_of(badge), 'title': text_of(head),
                        'facts': [{'icon': str(svg), 'text': text_of(t)} for svg, t in facts], 'description': inner(desc),
                        'link': {'href': link['href'], 'label': text_of(link)}}}


def p_posts(w):
    """The cards of the newest blog posts: the blog's slider, or the other posts under a post"""
    box = only(W.shortcode_body(w), 'div')
    need(classes(box) in ('blog_slider', 'latest-posts-except-current') and box.attrs.get('id') == 'post-results' and set(box.attrs) == {'class', 'id'}, 'post cards box')
    posts, icons = [], {}
    for art in kids(box):
        a = only(art, 'a')
        image, body = kids(a)
        title, date, excerpt = kids(body)
        day = kids(date)
        posts.append({'href': a['href'], 'photo': parse_photo(image.img), 'category': text_of(image.select_one('.post-category')), 'title': text_of(title.h3), 'date': text_of(day[1])})
        need(not text_of(excerpt), 'post card with an excerpt')
        icons = {'arrow': str(title.svg), 'date': str(day[0])}
    return {'posts': posts, 'icons': icons, **({'className': classes(box)} if classes(box) != 'blog_slider' else {})}


def p_packages(w):
    box = only(W.shortcode_body(w), 'div', 'packages-wrapper')
    out = []
    for item in kids(box):
        a = only(item, 'a')
        image, title, text = kids(a)
        h3, name = kids(title)
        out.append({'href': a['href'], 'photo': parse_photo(only(image, 'img')), 'title': text_of(h3), 'name': text_of(name), 'text': text_of(text)})
    return {'packages': out}


def p_model_cards(w):
    """A fixed choice of models (retirement page)"""
    box = only(W.shortcode_body(w), 'div')
    need(box.get('id') == 'models-grid' and classes(box) == 'models-wrapper models-grid retirement-models', 'model cards')
    out, icons = [], {}
    for card in kids(box):
        image, details = kids(card)
        a = only(image, 'a')
        photo, hover = kids(a)
        title, place, desktop, mobile = kids(only(details, 'a'))
        facts = [text_of(p) for p in kids(desktop)]
        need(facts == [text_of(p) for p in kids(mobile)] and details.a['href'] == a['href'], 'model card: phone facts')
        out.append({'href': a['href'], 'photo': parse_photo(photo), 'hover': parse_photo(hover), 'title': text_of(title.h3), 'location': text_of(place), 'facts': facts})
        icons = {'arrow': str(title.svg), 'location': str(place.svg), 'facts': [str(p.svg) for p in kids(desktop)]}
    return {'cards': out, 'icons': icons}


def p_map(w):
    frame = only(only(w, 'div', 'elementor-custom-embed'), 'iframe')
    m = re.fullmatch(r'https://maps\.google\.com/maps\?q=[^&]*&t=m&z=(\d+)&output=embed&iwloc=near', frame['src'])
    need(m, f'map address {frame["src"]}')
    return {'address': frame['title'], 'zoom': int(m[1])}


def p_landing_reviews(w):
    return {}


def p_model_tabs(w):
    """All models with bedroom tabs and a bathroom filter; the site's script fills the list"""
    box = only(W.shortcode_body(w), 'div')
    return {'tabs': [{'value': li['data-bedroom'], 'label': text_of(li)} for li in kids(box.select_one('#our-models-tabs'))],
            'bathrooms': [{'value': o['value'], 'label': text_of(o)} for o in kids(box.select_one('#bathroom-select'))]}


def p_post_filter(w):
    """The blog's category buttons; the site's script fills the list"""
    return {'topics': [{'value': b['data-term'], 'label': text_of(b)} for b in kids(kids(W.shortcode_body(w))[0])]}


def p_project_list(w):
    """All projects with bedroom filters: big cards, small ones for phones, and the list's own script"""
    box, script = kids(W.shortcode_body(w))
    need(classes(box) == 'projects-filter-wrapper' and script.name == 'script' and dict(script.attrs) == {'type': 'text/imkat-inline'}, 'project list parts')
    cards, icons, small, small_icons = [], {}, [], {}
    for wrap in kids(box.select_one('#projects-wrapper')):
        need(set(wrap.attrs) == {'class', 'data-bedroom', 'data-project-id'}, 'project card wrapper')
        c, i = W.p_card(only(wrap))
        own = {k: v for k, v in i.items() if icons.setdefault(k, v) != v}
        cards.append({**c, 'id': wrap['data-project-id'], 'bedrooms': wrap['data-bedroom'], **({'icons': own} if own else {})})
    for wrap in kids(box.select_one('#projects-wrapper-mobile')):
        need(set(wrap.attrs) == {'class', 'data-bedroom', 'data-project-id'}, 'small project card wrapper')
        c, i = W.p_phone_card(only(wrap))
        own = {k: v for k, v in i.items() if small_icons.setdefault(k, v) != v}
        small.append({**c, 'id': wrap['data-project-id'], 'bedrooms': wrap['data-bedroom'], **({'icons': own} if own else {})})
    end = box.select_one('#projects-end-msg')
    return {**({'endMessage': text_of(end)} if end else {}), 'filters': [{'value': b['data-bedroom'], 'label': text_of(b)} for b in kids(box.select_one('.projects-filters'))],
            'cards': cards, 'icons': icons, 'small': small, 'smallIcons': small_icons, 'script': script.string}


def p_floor_plans(w):
    box = only(W.shortcode_body(w), 'div')
    out = []
    for s in kids(box):
        image, text = kids(s)
        img = only(image, 'img')
        need(set(img.attrs) - {'loading'} == {'alt', 'data-lazy'} and img.get('loading', 'lazy') == 'lazy', 'floor plan photo')
        out.append({'photo': img['data-lazy'], 'alt': img['alt'], 'title': text_of(text.h3), 'size': text_of(text.select_one('.floorplan-text')), **({'lazy': True} if img.get('loading') else {})})
    return {'plans': out}


def p_note(w):
    """One line: a <p>, or a <span> (a post's category badge)"""
    p = only(W.shortcode_body(w))
    need(p.name in ('p', 'span') and not kids(p) and set(p.attrs) <= {'class'}, 'note')
    return {'text': text_of(p), **({'className': classes(p)} if classes(p) else {}), **({'tag': 'span'} if p.name == 'span' else {})}


def p_divider(w):
    need(text_of(only(only(w, 'div', 'elementor-divider'), 'span', 'elementor-divider-separator')) == '', 'divider with text')
    return {}


def p_city_links(w):
    """The list of city pages (Elementor's "posts" widget without photos)"""
    box = w.select_one('.elementor-posts-container')
    need(box is not None and classes(box) == 'elementor-posts-container elementor-posts elementor-posts--skin-classic elementor-grid', 'city links')
    out = []
    for art in kids(box):
        a = only(only(only(art, 'div', 'elementor-post__text'), 'h3', 'elementor-post__title'), 'a')
        need(art.name == 'article' and dict(a.attrs) == {'href': a['href'], 'target': '"_blank"'}, 'city link')
        out.append({'href': a['href'], 'name': text_of(a), 'className': classes(art)})
    return {'cities': out, **({'boxed': True} if w.select_one('.elementor-widget-container') else {})}


def p_spacer(w):
    need(text_of(w) == '' and not w.select('*:not(.elementor-spacer):not(.elementor-spacer-inner)'), 'spacer with content')
    only(only(w, 'div', 'elementor-spacer'), 'div', 'elementor-spacer-inner')
    return {}


def p_countdown(w):
    """Elementor's countdown to a date (seconds since 1970); its script fills the digits"""
    box = only(w, 'div', 'elementor-countdown-wrapper')
    need(set(box.attrs) == {'class', 'data-date'}, 'countdown options')
    units, shown = [], []
    for item in kids(box):
        digits, label = kids(item)
        unit = classes(digits).removeprefix('elementor-countdown-digits elementor-countdown-')
        need(classes(item) == 'elementor-countdown-item' and classes(label) == 'elementor-countdown-label' and unit.isalpha(), 'countdown unit')
        units.append({'unit': unit, 'label': text_of(label)})
        shown.append(text_of(digits))
    d = {'date': int(box['data-date']), 'units': units}
    if any(shown):
        need(len(set(shown)) == 1, 'countdown digits')
        d['digits'] = shown[0]  # what the page shows before the script runs
    return d


def p_rating(w):
    """Elementor's star rating"""
    box = only(w, 'div', 'e-rating')
    worst, best, stars = kids(box)
    need(worst['itemprop'] == 'worstRating' and best['itemprop'] == 'bestRating' and classes(stars) == 'e-rating-wrapper', 'rating parts')
    icons = {W.WS.sub(' ', str(x)).strip() for x in stars.select('.e-icon-wrapper > *')}
    need(len(icons) == 1 and len(kids(stars)) == int(best['content']), 'rating stars')
    for s_ in kids(stars):
        need([classes(x) for x in kids(s_)] == ['e-icon-wrapper e-icon-marked', 'e-icon-wrapper e-icon-unmarked'], 'rating star')
    need(stars['content'].isdigit() and stars['aria-label'] == f'Rated {stars["content"]} out of {best["content"]}', 'rating label (whole stars)')
    return {'rating': int(stars['content']), 'scale': int(best['content']), 'worst': int(worst['content']), 'icon': icons.pop()}


def p_nav_menu(w):
    """A WordPress menu (Elementor's nav menu widget): the menu and its copy for the drop-down"""
    main, drop = kids(w)
    need(dict(main.attrs) == {'aria-label': 'Menu', 'class': main['class']} and classes(drop) == 'elementor-nav-menu--dropdown elementor-nav-menu__container', 'menu boxes')
    ul = only(main, 'ul')
    need(not ul.select('ul') and ul.get('id') == f'menu-1-{w["data-id"]}', 'menu with sub-menus or its own id')
    items = []
    for li in kids(ul):
        a = only(li, 'a')
        need(set(a.attrs) - {'rel'} == {'class', 'href'} and classes(a) == 'elementor-item', 'menu link')
        items.append({'className': classes(li), 'href': a['href'], 'label': text_of(a), **({'rel': a['rel'] if isinstance(a['rel'], str) else ' '.join(a['rel'])} if a.get('rel') else {})})
    return {'nav': classes(main), 'list': classes(ul), 'items': items}


def p_form(w):
    """Elementor's form, read and drawn again by the site's own code (scripts/livepages/form-data.mjs)"""
    form = str(only(w, 'form'))
    out = json.loads(subprocess.check_output(['node', str(Path(__file__).with_name('form-data.mjs'))], input=json.dumps([form]), text=True, stderr=subprocess.DEVNULL))[0]
    need(W.same(out['html'], form), f'form does not come out of its data the same: {W.first_difference(form, out["html"]) if out else ""}')
    return out['form']


def p_events(w):
    """The cards of the coming events (the CMS's events; lib/data/eventEdits.ts applies its edits to the drawn cards), or
    the line WordPress shows when there are none"""
    body = only(W.shortcode_body(w))
    if body.name == 'p':
        need(body.attrs == {'class': ['no-found']}, 'no events line')
        return {'events': [], 'icons': {}, 'none': text_of(body)}
    grid = only(W.shortcode_body(w), 'div', 'events-grid')
    cards, icons = [], {}
    for card in kids(grid):
        need(card.attrs == {'class': ['event-card']}, 'event card')
        image, content = kids(card)
        need(classes(image) == 'event-image' and classes(content) == 'event-content', 'event card parts')
        title, place, timing, more = kids(content)
        a = only(only(title, 'h3', 'event-title'), 'a')
        loc = only(place, 'div', 'event-location')
        time, date = kids(timing)
        link = only(more, 'a', 'event-link')
        need([classes(x) for x in (title, place, timing, more, time, date)] == ['event-title-wrapper', 'event-location-wrapper', 'event-timing-details', 'event-details-tab', 'event-time', 'event-date'], 'event card boxes')
        need(set(a.attrs) == {'href'} and link['href'] == a['href'], 'event links')
        parts = {k: kids(x) for k, x in (('location', loc), ('time', time), ('date', date))}
        for k, (svg, p) in parts.items():
            need(svg.name == 'svg' and p.name == 'p', f'event {k}')
            icons.setdefault(k, str(svg))
            need(icons[k] == str(svg), f'event {k} icon')
        cards.append({'href': a['href'], 'photo': W.parse_photo(only(image, 'img')), 'title': text_of(a), **{k: text_of(p) for k, (_, p) in parts.items()}, 'more': text_of(link)})
    return {'events': cards, 'icons': icons}


def p_faq_list(w):
    """The client's questions (components/sections/shared/FaqSection.tsx FaqList) inside an Elementor accordion"""
    box = only(w, 'div', 'imk-faq__list')
    items = []
    for i, d in enumerate(kids(box)):
        need(d.name == 'details' and d.attrs == {'class': ['imk-faq__item'], 'name': 'imk-faq-0', **({'open': ''} if i == 0 else {})}, 'question box')
        summary, answer = kids(d)
        q, icon = kids(summary)
        need(q.name == 'span' and not kids(q) and icon.attrs == {'aria-hidden': 'true', 'class': ['imk-faq__icon']} and answer.attrs == {'class': ['imk-faq__a']}, 'question parts')
        items.append({'question': text_of(q), 'answerHtml': W.inner(answer)})
    return {'items': items}


def p_blog_slider(w):
    """The featured posts slider of the blog: one slide per post, turned by its own script"""
    box, script = kids(W.shortcode_body(w))
    need(classes(box) == 'featured-blog-slider' and script.name == 'script' and dict(script.attrs) == {'type': 'text/imkat-inline'}, 'blog slider parts')
    slides, icon = [], None
    for item in kids(box):
        bg = only(item, 'div', 'slide-bg')
        m = re.fullmatch(r"background: url\('([^']+)'\) center / cover no-repeat,#FBF7F3;", bg.get('style', ''))
        need(classes(item) == 'slide-item' and m and set(bg.attrs) == {'class', 'style'}, 'blog slide')
        overlay, content = kids(bg)
        meta, title, excerpt, link = kids(content)
        badge, date = kids(meta)
        svg, day = kids(date)
        need([classes(x) for x in (overlay, content, meta, badge, date, title, excerpt, link)] == ['slide-overlay', 'slide-content', 'post-meta-details', 'featured-badge', 'slide-date', 'slide-title', 'slide-excerpt', 'slide-btn']
             and set(link.attrs) == {'class', 'href'} and not kids(overlay), 'blog slide parts')
        icon = icon or str(svg)
        need(icon == str(svg), 'blog slide date icon')
        slides.append({'photo': m[1], 'badge': text_of(only(badge, 'span')), 'date': text_of(day), 'title': text_of(title), 'excerpt': W.inner(excerpt), 'href': link['href'], 'more': text_of(link)})
    return {'slides': slides, 'dateIcon': icon, 'script': script.string}


def city_cards(items, base, extra):
    """City cards (scripts/citypages/widgets.py p_city_card) and the arrow most of them have; a card with another keeps its own"""
    read = [W.p_city_card(item, base, extra) for item in items]
    arrow = max({a for _, a in read}, key=lambda x: sum(a == x for _, a in read)) if read else ''
    return [{**c, **({'arrow': a} if a != arrow else {})} for c, a in read], arrow


def p_city_region(w):
    """The city cards of one region with a "Show more" button (the Bay Area list), and its own script"""
    box, script = kids(W.shortcode_body(w))
    need(box['class'] == ['adu-cities-dir', 'adu-cities-dir--cards', 'cities-by-region'] and set(box.attrs) == {'class', 'data-region'}
         and script.name == 'script' and dict(script.attrs) == {'type': 'text/imkat-inline'}, 'region city list parts')
    grid, morewrap = kids(box)
    need(classes(grid) == 'adu-cities-dir__grid' and classes(morewrap) == 'adu-cities-dir__morewrap', 'region city list boxes')
    btn = only(morewrap, 'button', 'adu-cities-dir__more cbr-more')
    label, icon = kids(btn)
    need(set(btn.attrs) == {'class', 'type'} and label.name == 'span', 'region city list button')
    cards, arrow = city_cards(kids(grid), 'model-city-item adu-cities-dir__card', 'cbr-extra')
    return {'region': box['data-region'], 'cards': cards, 'more': text_of(label), 'icons': {'arrow': arrow, 'more': str(icon)}, 'script': script.string}


def p_city_cards(w):
    """Cards of all the cities of an office, without a button (the Reno list)"""
    cards, arrow = city_cards(kids(only(W.shortcode_body(w), 'div', 'model-cities-wrapper')), 'model-city-item', '')
    return {'cards': cards, 'arrow': arrow}


def p_post_info(w):
    """A post's details line (Elementor's post info): its date"""
    ul = only(w, 'ul', 'elementor-icon-list-items elementor-post-info')
    items = []
    for li in kids(ul):
        m = re.fullmatch(r'elementor-icon-list-item elementor-repeater-item-(\w+)', classes(li))
        icon, text = kids(li)
        t = re.fullmatch(r'elementor-icon-list-text elementor-post-info__item elementor-post-info__item--type-(\w+)', classes(text))
        need(m and t and set(li.attrs) <= {'class', 'itemprop'} and classes(icon) == 'elementor-icon-list-icon' and set(text.attrs) == {'class'}, 'post info item')
        items.append({'id': m[1], **({'itemprop': li['itemprop']} if li.get('itemprop') else {}), 'type': t[1], 'icon': W.inner(icon), 'html': W.inner(text)})
    return {'items': items}


def p_article(w):
    """A post's article: the menu of its parts and the parts (components/sections/post/Article.tsx ArticleBody)"""
    box = only(W.shortcode_body(w), 'div', 'adu-blog-content-wrapper')
    nav, content = kids(box)
    need(classes(nav) == 'adu-blog-nav' and classes(content) == 'adu-blog-content', 'article parts')
    items = []
    for li in kids(only(nav, 'ul')):
        a = only(li, 'a')
        need(set(a.attrs) == {'href'} and a['href'].startswith('#'), 'article menu link')
        items.append({'anchor': a['href'][1:], 'label': text_of(a)})
    return {'nav': items, 'bodyHtml': W.inner(content)}


# kind -> (reader, component, its data type, name of its field in a section's data)
BLOCKS = {
    'calculator': (p_calculator, 'Calculator', 'CalculatorData', 'calculator'),
    'modelFilter': (p_model_filter, 'ModelFilter', 'ModelFilterData', 'models'),
    'featuredProject': (p_featured_project, 'FeaturedProject', 'FeaturedProjectData', 'featured'),
    'posts': (p_posts, 'Posts', 'PostsData', 'posts'),
    'packages': (p_packages, 'Packages', 'PackagesData', 'packages'),
    'modelCards': (p_model_cards, 'ModelCards', 'ModelCardsData', 'models'),
    'landingReviews': (p_landing_reviews, 'LandingReviews', 'LandingReviewsData', 'reviews'),
    'modelTabs': (p_model_tabs, 'ModelTabs', 'ModelTabsData', 'models'),
    'postFilter': (p_post_filter, 'PostFilter', 'PostFilterData', 'posts'),
    'projectList': (p_project_list, 'ProjectList', 'ProjectListData', 'projects'),
    'floorPlans': (p_floor_plans, 'FloorPlans', 'FloorPlansData', 'plans'),
    'note': (p_note, 'Note', 'NoteData', 'note'),
    'divider': (p_divider, 'Divider', 'DividerData', 'divider'),
    'cityLinks': (p_city_links, 'CityLinks', 'CityLinksData', 'cities'),
    'map': (p_map, 'GoogleMap', 'MapData', 'map'),
    'spacer': (p_spacer, 'Spacer', 'SpacerData', 'spacer'),
    'countdown': (p_countdown, 'Countdown', 'CountdownData', 'countdown'),
    'rating': (p_rating, 'Rating', 'RatingData', 'rating'),
    'navMenu': (p_nav_menu, 'NavMenu', 'NavMenuData', 'menu'),
    'form': (p_form, 'Form', 'FormData', 'form'),
    'events': (p_events, 'Events', 'EventsData', 'events'),
    'faqList': (p_faq_list, 'FaqList', 'FaqListData', 'questions'),
    'blogSlider': (p_blog_slider, 'BlogSlider', 'BlogSliderData', 'slider'),
    'cityRegion': (p_city_region, 'CityRegion', 'CityRegionData', 'cities'),
    'cityCards': (p_city_cards, 'OfficeCities', 'OfficeCitiesData', 'cities'),
    'postInfo': (p_post_info, 'PostInfo', 'PostInfoData', 'info'),
    'article': (p_article, 'Article', 'ArticleData', 'article'),
}
SHORTCODES = {'imk-calc': 'calculator', 'featured-model-gallery': 'featuredProject', 'blog_slider': 'posts', 'packages-wrapper': 'packages',
              'imk-rev imk-rev--landing': 'landingReviews', 'projects-filter-wrapper': 'projectList', 'models-floorplan-slider slick-slider': 'floorPlans',
              'models-wrapper models-grid retirement-models': 'modelCards', 'events-grid': 'events', 'featured-blog-slider': 'blogSlider',
              'adu-cities-dir adu-cities-dir--cards cities-by-region': 'cityRegion', 'model-cities-wrapper': 'cityCards',
              'adu-blog-content-wrapper': 'article', 'latest-posts-except-current': 'posts'}
IDS = {'models-area-bath-wrapper': 'modelFilter', 'models-area-bath-wrapper-category': 'modelFilter', 'our-models-wrapper': 'modelTabs', 'post-filters': 'postFilter'}
# Elementor widget type -> kind, for the widgets that are not shortcodes
WIDGETS = {'google_maps': 'map', 'divider': 'divider', 'posts': 'cityLinks', 'spacer': 'spacer', 'countdown': 'countdown', 'rating': 'rating', 'nav-menu': 'navMenu', 'form': 'form', 'post-info': 'postInfo'}
SHARED_TYPES = {'CalculatorData', 'MapData'}  # those of types/cityPageWidgets.ts


def kind_of(w):
    t = w['data-widget_type'].split('.')[0]
    if t == 'nested-accordion' and [classes(k) for k in kids(w)] == ['imk-faq__list']:
        return 'faqList'
    if t == 'theme-post-featured-image':
        return 'image'  # a post's photo: an image widget
    if t in WIDGETS:
        return WIDGETS[t]
    if t == 'shortcode':
        parts = kids(W.shortcode_body(w))
        if len(parts) == 1 and parts[0].name in ('p', 'span'):
            return 'events' if classes(parts[0]) == 'no-found' else 'note'
        if parts and parts[0].get('id') in IDS:
            return IDS[parts[0]['id']]
        if parts and classes(parts[0]) in SHORTCODES:
            return SHORTCODES[classes(parts[0])]
    return W.kind_of(w)
