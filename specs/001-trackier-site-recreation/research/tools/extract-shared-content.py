"""T014: extract verbatim shared content from the raw reference HTML into src/data/*.js (run: python3 -I <this> <raw html dir> <repo root>).
Produces faqs.js, logos.js, testimonials.js, accolades.js. Images are mapped to local copies via src/assets/asset-manifest.json
(FR-045); copy is never paraphrased (FR-015/FR-016)."""
import html, json, os, re, sys

RAW, ROOT = sys.argv[1], sys.argv[2]
manifest = {a['originalUrl']: a['file'] for a in json.load(open(os.path.join(ROOT, 'src/assets/asset-manifest.json')))['assets']}

def page(name):
    h = open(os.path.join(RAW, f'{name}.html'), encoding='utf-8').read()
    b = h[h.find('data-elementor-type="wp-page"'):]
    return b[:b.find('elementor-location-footer')]

def balanced_div(src, start):
    """Inner HTML of the <div ...> whose opening tag starts at `start` (handles nested divs)."""
    open_end = src.find('>', start) + 1
    depth, i = 1, open_end
    for m in re.finditer(r'<(/?)div\b', src[open_end:]):
        depth += -1 if m.group(1) else 1
        if depth == 0:
            return src[open_end:open_end + m.start()]
    return src[open_end:]

def text(fragment):
    return ' '.join(html.unescape(re.sub(r'<[^>]+>', ' ', fragment)).split())

def img_url(tag):
    m = re.search(r'data-lazy-src="([^"]+)"', tag) or re.search(r'\ssrc="(?!data:)([^"]+)"', tag)
    if not m:
        return None
    u = html.unescape(m.group(1))
    return 'https://trackier.com' + u if u.startswith('/wp-content/') else u

def attr(tag, name):
    m = re.search(rf'\s{name}="([^"]*)"', tag)
    return html.unescape(m.group(1)) if m else None

imports = {}
def asset(url):
    if url not in manifest:
        raise SystemExit(f'not in manifest: {url}')
    f = manifest[url]
    var = 'img' + ''.join(p.capitalize() for p in re.split(r'[^a-zA-Z0-9]+', os.path.splitext(f)[0]) if p)
    imports[var] = f
    return var

def rich(fragment):
    """Paragraphs → list of RichText arrays (strings and {text, href})."""
    fragment = re.sub(r'<br\s*/?>\s*', '\n', fragment)
    paras = re.findall(r'<p[^>]*>([\s\S]*?)</p>', fragment) or [fragment]
    out = []
    for p in paras:
        parts = []
        pos = 0
        for m in re.finditer(r'<a\s[^>]*href="([^"]+)"[^>]*>([\s\S]*?)</a>', p):
            before = html.unescape(re.sub(r'<[^>]+>', '', p[pos:m.start()]))
            if before:
                parts.append(before)
            parts.append({'text': text(m.group(2)), 'href': html.unescape(m.group(1))})
            pos = m.end()
        tail = html.unescape(re.sub(r'<[^>]+>', '', p[pos:]))
        if tail:
            parts.append(tail)
        # normalise whitespace inside string parts, keep single spaces at link boundaries
        norm = []
        for x in parts:
            if isinstance(x, str):
                x = re.sub(r'[ \t\r\f\v]+', ' ', x).replace(' \n', '\n').replace('\n ', '\n')
            norm.append(x)
        if norm and isinstance(norm[0], str):
            norm[0] = norm[0].lstrip()
        if norm and isinstance(norm[-1], str):
            norm[-1] = norm[-1].rstrip()
        norm = [x for x in norm if x != '']
        if norm:
            out.append(norm)
    return out

# ---------------- FAQs ----------------
faqs = {}
for key, name in [('home', 'home'), ('affiliateTracking', 'affiliate-tracking-software'), ('affiliatePlatform', 'affiliate-marketing-platform'), ('pricing', 'pricing')]:
    b = page(name)
    b = b[b.find('Frequently Asked'):]
    items = []
    for m in re.finditer(r'<div class="elementor-accordion-item">', b):
        item = balanced_div(b, m.start())
        q = re.search(r'class="elementor-accordion-title"[^>]*>([\s\S]*?)</a>', item)
        c = re.search(r'<div id="elementor-tab-content[^"]*"', item)
        if q and c:
            items.append({'question': text(q.group(1)), 'answer': rich(balanced_div(item, c.start()))})
    faqs[key] = items

# ---------------- Logos (home logo strip = first image-carousel) ----------------
home = page('home')
car = home[home.find('elementor-widget-image-carousel'):]
car = car[:car.find('</swiper-container>') if '</swiper-container>' in car else car.find('elementor-widget', 40)]
logos = []
seen = set()
for tag in re.findall(r'<img\b[^>]*>', car):
    u = img_url(tag)
    if not u or u in seen:
        continue
    seen.add(u)
    logos.append({'name': attr(tag, 'alt') or '', 'url': u, 'width': attr(tag, 'width'), 'height': attr(tag, 'height')})

# ---------------- Testimonials ----------------
def testimonial_widget(name):
    b = page(name)
    out, seen = [], set()
    for m in re.finditer(r'<div class="swiper-slide"[^>]*>([\s\S]*?)(?=<div class="swiper-slide"|<div class="swiper-pagination|$)', b):
        blk = m.group(1)
        if 'testimonial_box' not in blk:
            continue
        nm = re.search(r'<h3[^>]*>([\s\S]*?)</h3>', blk)
        sp = re.search(r'<span[^>]*>([\s\S]*?)</span>', blk[blk.find('testimonial_box'):])
        qt = re.search(r'<p[^>]*>([\s\S]*?)</p>', blk[blk.find('testimonial_box'):])
        ft = blk[blk.find('elementor-testimonial__footer'):] if 'elementor-testimonial__footer' in blk else ''
        im = re.search(r'<img\b[^>]*>', ft)
        if not (nm and qt):
            continue
        name_ = text(nm.group(1)); quote = text(qt.group(1)).strip('“”"')
        role = text(sp.group(1)) if sp else ''
        if role.startswith(name_):
            role = role[len(name_):].strip()
        key = (name_, quote[:40])
        if key in seen:
            continue
        seen.add(key)
        out.append({'name': name_, 'role': role, 'quote': quote, 'photo': img_url(im.group(0)) if im else None})
    return out

perf = testimonial_widget('performance-marketing-software')
demo = testimonial_widget('request-demo')

# Home accolades (vertical premium carousel): quote paragraph followed by "Name, Role, Company" in yellow.
acc = home[home.find('Accolades &amp; Appreciations') if 'Accolades &amp; Appreciations' in home else home.find('Accolades & Appreciations'):]
acc = acc[:acc.find('Curious to See')]
paras = [text(x) for x in re.findall(r'<p[^>]*>([\s\S]*?)</p>', acc)]
home_pairs, seen_q = [], set()
for q, who in zip(paras, paras[1:]):
    if len(q) > 100 and ',' in who and len(who) < 90 and q not in seen_q:
        seen_q.add(q)
        home_pairs.append({'quote': q, 'attribution': who})

# ---------------- Accolades ----------------
ratings = []
for score, platform in re.findall(r'>\s*([0-9.]+/[0-9]+)\s*<[\s\S]{0,400}?>\s*(G2|Capterra|Trustradius)\s*<', acc):
    ratings.append({'score': score, 'platform': platform})
award_imgs = []
for tag in re.findall(r'<img\b[^>]*>', acc):
    u = img_url(tag)
    if u and u not in award_imgs:
        award_imgs.append((u, attr(tag, 'alt') or '', attr(tag, 'width'), attr(tag, 'height')))

json.dump({'faqs': faqs, 'logos': logos, 'perf': perf, 'demo': demo, 'homePairs': home_pairs, 'ratings': ratings, 'awards': award_imgs},
          open('/dev/stdout', 'w'), indent=1, ensure_ascii=False)
