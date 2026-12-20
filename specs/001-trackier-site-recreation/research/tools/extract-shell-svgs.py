"""Extract the reference header/footer inline SVGs into src/assets/icons/ (run with python3 -I).
Usage: python3 -I extract-shell-svgs.py <reference home.html> <repo root>
Each SVG is mapped to the menu label that follows it in the markup (see research notes, 2026-12-20).
Logo fills become CSS variables (--logo-mark / --logo-accent) so one file serves both header themes;
menu icon paths keep their hover classes, renamed: blacktoblue → icon-ink (black → #356AFF on hover),
whitetoblue → icon-reveal (transparent → #356AFF on hover)."""
import html, os, re, sys

src, root = sys.argv[1], sys.argv[2]
h = open(src, encoding='utf-8').read()
b = h[h.find('<body'):]
header = b[b.find('elementor-location-header'):b.find('data-elementor-type="wp-page"')]
footer = b[b.find('elementor-location-footer'):]
footer = footer[:footer.find('</footer')]
out = os.path.join(root, 'src/assets/icons')
os.makedirs(out, exist_ok=True)

def slug(s):
    return re.sub(r'[^a-z0-9]+', '-', s.lower()).strip('-')

def clean(svg):
    svg = re.sub(r'\s(width|height)="[^"]*"', '', svg, count=2)  # size comes from CSS
    svg = svg.replace('class="blacktoblue"', 'class="icon-ink"').replace('class="whitetoblue"', 'class="icon-reveal"')
    return svg

svgs = [(m.start(), m.end(), m.group(0)) for m in re.finditer(r'<svg[\s\S]*?</svg>', header)]
written = []
labels = {}
for i, (s, e, svg) in enumerate(svgs):
    text = ' '.join(html.unescape(re.sub(r'<[^>]+>', ' ', header[e:e + 1500])).split())
    cls = re.search(r'class="([^"]+)"', svg)
    cls = cls.group(1) if cls else ''
    if 'main-icon-trackier-logo' in svg and i == 0:
        name = 'logo'
        svg = svg.replace('class="main-icon-trackier-logo-black"', 'fill="var(--logo-mark)"').replace('class="main-icon-trackier-logo-blue"', 'fill="var(--logo-accent)"')
    elif 'e-fas-caret-down' in cls and 'caret-down' not in labels.values():
        name = 'caret-down'
    elif 'e-fas-caret-up' in cls and 'caret-up' not in labels.values():
        name = 'caret-up'
    elif 'e-fas-arrow-right' in cls and 'menu-arrow' not in labels.values():
        name = 'menu-arrow'
    elif 'e-eicon-menu-bar' in cls:
        name = 'menu-bar'
    elif 'e-eicon-close' in cls:
        name = 'menu-close'
    elif cls.startswith('e-font-icon-svg'):
        continue  # duplicate carets/arrows
    else:
        label = text.split(' Close ')[0].split(' Built for You')[0].split(' Best in Class')[0]
        for stop in ['Fraud Prevention', 'Security and Compliance', 'Social Impact', 'Newsroom', 'Watchroom', 'Pricing']:
            if label.startswith(stop):
                label = stop
        known = ['Marketing Analytics', 'Automated Invoicing', 'Campaign Management', 'Marketing Automation', 'Fraud Prevention',
                 'E-Commerce', 'Banking', 'Fintech', 'Travel', 'Media & Networks', 'SaaS', 'Performance Marketing Software',
                 'Affiliate Tracking Software', 'Partner Ecosystem', 'Glossary', 'Blogs', 'Case Studies', 'E-Books and Guides',
                 'Industry Reports', 'Checklist', 'Product Updates', 'Whitepaper', 'Watchroom', 'Who We Are', 'Careers',
                 'Newsroom', 'Contact Us', 'Compare Us', 'Security and Compliance', 'Social Impact']
        match = next((k for k in known if label.startswith(k)), None)
        if not match:
            continue
        name = 'menu-' + slug(match)
    labels[i] = name
    open(os.path.join(out, f'{name}.svg'), 'w').write(clean(svg) + '\n')
    written.append(name)

social_names = ['linkedin', 'facebook', 'instagram', 'youtube', 'x']
for name, m in zip(social_names, re.finditer(r'<svg[\s\S]*?</svg>', footer)):
    open(os.path.join(out, f'social-{name}.svg'), 'w').write(clean(m.group(0)) + '\n')
    written.append(f'social-{name}')

open(os.path.join(out, 'SOURCES.md'), 'w').write(
    '# Icon sources\n\nInline SVG markup extracted from the reference header and footer on 2026-12-20 '
    '(`https://trackier.com/`, `research/tools/extract-shell-svgs.py`). They are reproduced for this unofficial recreation only (FR-045).\n\n'
    + '\n'.join(f'- `{n}.svg`' for n in sorted(set(written))) + '\n')
print(len(set(written)), 'icons:', ', '.join(sorted(set(written))))
