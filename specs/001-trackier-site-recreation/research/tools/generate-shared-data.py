"""T014: write src/data/{faqs,logos,testimonials,accolades}.js from extract-shared-content.py output.
Usage: python3 -I extract-shared-content.py <rawdir> <repo> > shared.json && python3 -I generate-shared-data.py shared.json <repo>"""
import json, os, re, sys

d = json.load(open(sys.argv[1]))
ROOT = sys.argv[2]
man = {a['originalUrl']: a for a in json.load(open(os.path.join(ROOT, 'src/assets/asset-manifest.json')))['assets']}
norm = lambda u: 'https://trackier.com' + u if u.startswith('/wp-content/') else u
js = lambda x: json.dumps(x, ensure_ascii=False)
slug = lambda t: re.sub(r'[^a-z0-9]+', '-', t.lower()).strip('-')
HDR = "// Verbatim from trackier.com (captured 2026-12-19/20) via research/tools/extract-shared-content.py + generate-shared-data.py.\n// Do not paraphrase (FR-015/FR-016).\n"


class Imports:
    def __init__(self):
        self.vars = {}

    def __call__(self, url):
        a = man[norm(url)]
        f = a['file']
        var = 'img' + ''.join(p.capitalize() for p in re.split(r'[^a-zA-Z0-9]+', os.path.splitext(f)[0]) if p)
        self.vars[var] = f
        return var, a

    def header(self):
        return '\n'.join(f"import {v} from '../assets/{f}';" for v, f in sorted(self.vars.items()))


def write(name, body):
    open(os.path.join(ROOT, 'src/data', name), 'w').write(body)


# faqs.js
out = [HDR, "// FaqItem.answer = paragraphs; each paragraph is RichText (strings and { text, href }); '\\n' = reference <br>.\n"]
for key, items in d['faqs'].items():
    out.append(f"export const {key}Faqs = [")
    for it in items:
        out.append(f"  {{ id: {js(slug(it['question'])[:60])}, question: {js(it['question'])}, answer: {js(it['answer'])} }},")
    out.append("];\n")
write('faqs.js', '\n'.join(out))

# logos.js
imp = Imports()
rows, seen = [], {}
for l in d['logos']:
    var, a = imp(l['url'])
    name = l['name'] or os.path.splitext(os.path.basename(a['file']))[0]
    i = slug(name) or slug(a['file'])
    seen[i] = seen.get(i, 0) + 1
    if seen[i] > 1:
        i = f'{i}-{seen[i]}'
    rows.append(f"  {{ id: {js(i)}, name: {js(name)}, image: {{ src: {var}, alt: {js(name)}, width: {a['width']}, height: {a['height']} }} }},")
write('logos.js', HDR + "// Home logo strip, reference order (90 logos). Alt text = reference alt.\n" + imp.header() + "\n\nexport const CUSTOMER_LOGOS = [\n" + '\n'.join(rows) + "\n];\n")

# testimonials.js
imp = Imports()
out = ["/** Home \"Accolades & Appreciations\" vertical carousel: quote + attribution line (reference order, 16). */", "export const HOME_ACCOLADE_TESTIMONIALS = ["]
for p in d['homePairs']:
    out.append(f"  {{ id: {js(slug(p['attribution'].split(',')[0]))}, quote: {js(p['quote'])}, attribution: {js(p['attribution'])} }},")
out.append("];\n")
for const, lst, doc in [('PERFORMANCE_TESTIMONIALS', d['perf'], 'Performance Marketing "See How Leading Brands Drive Growth" (6, with photo + 5-star rating).'),
                        ('REQUEST_DEMO_TESTIMONIALS', d['demo'], 'Request Demo "What Our Clients Have to Say" (16, with photo/logo + 5-star rating).')]:
    out.append(f"/** {doc} */")
    out.append(f"export const {const} = [")
    for t in lst:
        ph = ''
        if t['photo']:
            var, a = imp(t['photo'])
            ph = f", photo: {{ src: {var}, alt: '', width: {a['width']}, height: {a['height']} }}"
        out.append(f"  {{ id: {js(slug(t['name']))}, name: {js(t['name'])}, role: {js(t['role'])}, quote: {js(t['quote'])}{ph} }},")
    out.append("];\n")
var, a = imp('/wp-content/uploads/2025/01/rating.svg')
out.append(f"/** 5-star rating graphic on the Performance and Request Demo testimonial cards. */\nexport const RATING_STARS = {{ src: {var}, alt: '5 out of 5 stars', width: {a['width']}, height: {a['height']} }};\n")
write('testimonials.js', HDR + "// Photos are decorative (the name is in text), so alt is empty.\n" + imp.header() + "\n\n" + '\n'.join(out))

# accolades.js
imp = Imports()
out = ["export const RATINGS = ["] + [f"  {{ score: {js(r['score'])}, platform: {js(r['platform'])} }}," for r in d['ratings']] + ["];\n", "export const AWARD_BADGES = ["]
seen = set()
for u, alt, w, h in d['awards']:
    if u in seen:
        continue
    seen.add(u)
    var, a = imp(u)
    out.append(f"  {{ src: {var}, alt: {js(alt)}, width: {a['width']}, height: {a['height']} }},")
out.append("];\n")
write('accolades.js', HDR + imp.header() + "\n\n" + '\n'.join(out))
print('written faqs.js logos.js testimonials.js accolades.js')
