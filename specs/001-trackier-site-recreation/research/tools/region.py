"""Print text/link/img stream of an HTML region. Usage: region.py file start_marker end_marker [maxchars]"""
import re,html,sys
f,a,b=sys.argv[1:4]; mx=int(sys.argv[4]) if len(sys.argv)>4 else 9000
h=open(f,encoding='utf-8',errors='replace').read()
body=h.find('<body'); s=h.find(a,body); e=h.find(b,s+1) if b!='-' else len(h)
seg=re.sub(r'<(script|style|svg|noscript)[\s\S]*?</\1>','',h[s:e])
seg=re.sub(r'<a [^>]*href="([^"]*)"[^>]*>','\n[A:\\1] ',seg)
seg=re.sub(r'<img [^>]*?(?:data-lazy-src|src)="(?!data:)([^"]*)"[^>]*>','\n[IMG:\\1]\n',seg)
seg=re.sub(r'<(h[1-6])[^>]*>','\n<\\1> ',seg)
seg=re.sub(r'<(?!h[1-6]>)[^>]+>','\n',seg)
out=[]
for l in seg.split('\n'):
    l=' '.join(html.unescape(l).split())
    if l and (not out or out[-1]!=l): out.append(l)
print('\n'.join(out)[:mx])
