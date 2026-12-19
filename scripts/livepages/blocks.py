"""Readers of the blocks WordPress drew on the service, list and landing pages (shortcodes), next to the widgets of
scripts/citypages/widgets.py. Each gives the typed data of types/liveBlocks.ts; lib/render/liveBlocks.ts draws it."""
import re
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
    """The cards of the newest blog posts"""
    box = only(W.shortcode_body(w), 'div', 'blog_slider')
    posts, icons = [], {}
    for art in kids(box):
        a = only(art, 'a')
        image, body = kids(a)
        title, date, excerpt = kids(body)
        day = kids(date)
        posts.append({'href': a['href'], 'photo': parse_photo(image.img), 'category': text_of(image.select_one('.post-category')), 'title': text_of(title.h3), 'date': text_of(day[1])})
        need(not text_of(excerpt), 'post card with an excerpt')
        icons = {'arrow': str(title.svg), 'date': str(day[0])}
    return {'posts': posts, 'icons': icons}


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
        need(set(img.attrs) == {'alt', 'data-lazy'}, 'floor plan photo')
        out.append({'photo': img['data-lazy'], 'alt': img['alt'], 'title': text_of(text.h3), 'size': text_of(text.select_one('.floorplan-text'))})
    return {'plans': out}


def p_note(w):
    p = only(W.shortcode_body(w), 'p')
    return {'text': text_of(p), **({'className': classes(p)} if classes(p) else {})}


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
}
SHORTCODES = {'imk-calc': 'calculator', 'featured-model-gallery': 'featuredProject', 'blog_slider': 'posts', 'packages-wrapper': 'packages',
              'imk-rev imk-rev--landing': 'landingReviews', 'projects-filter-wrapper': 'projectList', 'models-floorplan-slider slick-slider': 'floorPlans',
              'models-wrapper models-grid retirement-models': 'modelCards'}
IDS = {'models-area-bath-wrapper': 'modelFilter', 'models-area-bath-wrapper-category': 'modelFilter', 'our-models-wrapper': 'modelTabs', 'post-filters': 'postFilter'}
WIDGETS = {'google_maps': 'map', 'divider': 'divider', 'posts': 'cityLinks'}
SHARED_TYPES = {'CalculatorData', 'MapData'}  # those of types/cityPageWidgets.ts


def kind_of(w):
    t = w['data-widget_type'].split('.')[0]
    if t in WIDGETS:
        return WIDGETS[t]
    if t == 'shortcode':
        parts = kids(W.shortcode_body(w))
        if len(parts) == 1 and parts[0].name == 'p':
            return 'note'
        if parts and parts[0].get('id') in IDS:
            return IDS[parts[0]['id']]
        if parts and classes(parts[0]) in SHORTCODES:
            return SHORTCODES[classes(parts[0])]
    return W.kind_of(w)
