"""Outline a saved HTML page: menus, headings/text/CTAs in document order, forms, images.
Usage: python3 -I outline.py <file.html> [menu|outline|forms|images|all]"""
import sys, re
from html.parser import HTMLParser

SKIP = {"script", "style", "noscript", "svg", "template"}
VOID = {"area","base","br","col","embed","hr","img","input","link","meta","param","source","track","wbr"}

class P(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.stack = []; self.skip = 0; self.events = []; self.cur_a = None; self.cur_h = None
        self.cur_btn = None; self.forms = []; self.cur_form = None; self.imgs = []; self.menu_depth = 0
    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag in SKIP: self.skip += 1
        if tag not in VOID: self.stack.append((tag, a))
        cls = a.get("class", "") or ""
        if tag == "section" or (tag == "div" and re.search(r"\belementor-top-section\b|\be-con-boxed\b|\be-parent\b", cls)):
            self.events.append(("SEC", f"{tag}.{cls[:90]} id={a.get('id','')} bg={a.get('data-settings','')[:0]}"))
        if tag in ("h1","h2","h3","h4","h5","h6"): self.cur_h = [tag, ""]
        if tag == "a": self.cur_a = [a.get("href",""), "", cls]
        if tag == "button": self.cur_btn = [cls, ""]
        if tag == "form": self.cur_form = {"attrs": {k:a.get(k) for k in ("id","class","action","method")}, "fields": []}
        if tag in ("input","select","textarea") and self.cur_form is not None:
            self.cur_form["fields"].append({k:a.get(k) for k in ("type","name","placeholder","required","aria-label","id") if a.get(k) is not None} | {"tag":tag})
        if tag == "label" and self.cur_form is not None: self.cur_form["fields"].append({"label":""})
        if tag == "img": self.imgs.append((a.get("data-lazy-src") or a.get("src",""), a.get("alt",""), a.get("width"), a.get("height")))
        if tag == "ul" and re.search(r"menu", cls): self.events.append(("UL", cls[:60]))
    def handle_endtag(self, tag):
        if tag in SKIP: self.skip = max(0, self.skip-1)
        if self.cur_h and tag == self.cur_h[0]:
            t = " ".join(self.cur_h[1].split());
            if t: self.events.append(("H", f"{tag}: {t}"))
            self.cur_h = None
        if tag == "a" and self.cur_a:
            t = " ".join(self.cur_a[1].split())
            self.events.append(("A", (self.cur_a[0], t, self.cur_a[2]))); self.cur_a = None
        if tag == "button" and self.cur_btn:
            self.events.append(("BTN", " ".join(self.cur_btn[1].split()))); self.cur_btn = None
        if tag == "form" and self.cur_form: self.forms.append(self.cur_form); self.cur_form = None
        for i in range(len(self.stack)-1, -1, -1):
            if self.stack[i][0] == tag: del self.stack[i:]; break
    def handle_data(self, d):
        if self.skip: return
        if self.cur_h is not None: self.cur_h[1] += d
        if self.cur_a is not None: self.cur_a[1] += d
        if self.cur_btn is not None: self.cur_btn[1] += d
        if self.cur_form is not None and self.cur_form["fields"] and "label" in self.cur_form["fields"][-1]:
            self.cur_form["fields"][-1]["label"] += d.strip()
        t = " ".join(d.split())
        if t and self.cur_h is None and self.cur_a is None and self.cur_btn is None and len(t) > 2:
            self.events.append(("T", t))

def main():
    f = sys.argv[1]; mode = sys.argv[2] if len(sys.argv) > 2 else "outline"
    p = P(); p.feed(open(f, encoding="utf-8", errors="replace").read())
    if mode in ("outline","all"):
        last = None
        for k, v in p.events:
            if k == "A":
                href, t, cls = v
                if t: print(f"  [link] {t} -> {href}" + ("  (btn)" if "button" in cls or "btn" in cls else ""))
            elif k == "T":
                if v != last: print(f"    {v[:220]}")
                last = v
            elif k == "SEC": print(f"--- {v}")
            else: print(f"{'#' if k=='H' else k} {v}")
    if mode in ("forms","all"):
        for fm in p.forms: print("FORM", fm["attrs"]); [print("   ", x) for x in fm["fields"]]
    if mode in ("images","all"):
        for s, alt, w, h in p.imgs:
            if s and not s.startswith("data:"): print(f"IMG {s}  alt={alt!r} {w}x{h}")
    if mode == "menu":
        for k, v in p.events:
            if k == "UL": print("UL", v)
            if k == "A" and v[1]: print(f"  {v[1]} -> {v[0]}")
            if k == "H": print("H", v)
main()
