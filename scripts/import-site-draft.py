"""Import the MYCURE website draft (25 static pages) into content/site/pages.json.
Usage: python3 scripts/import-site-draft.py <draft-dir with pages/<route>/index.html>
Rewrites relative links to site routes, assets to /site/, and draft-site legal links to local routes."""
import json, os, re, sys, html, urllib.parse

src = sys.argv[1]
B = "https://www.mycure.md/"
LOCAL = {"https://www.mycure.md/privacy-policy": "/privacy-policy",
         "https://www.mycure.md/terms-and-conditions": "/terms-and-conditions"}
out = {}
for root, _, files in os.walk(os.path.join(src, "pages")):
    if "index.html" not in files: continue
    route = "/" + os.path.relpath(root, os.path.join(src, "pages")).strip(".").strip("/")
    h = open(os.path.join(root, "index.html")).read()
    base = "https://x" + (route.rstrip("/") + "/")
    def fix(m):
        attr, v = m.group(1), m.group(2)
        if v in LOCAL: return f'{attr}="{LOCAL[v]}"'
        if re.match(r"^(https?:|mailto:|tel:|#)", v): return m.group(0)
        u = urllib.parse.urljoin(base, v)[len("https://x"):]
        if u.startswith("/assets/"): u = "/site" + u
        elif u != "/": u = u.rstrip("/")
        return f'{attr}="{u}"'
    main = re.search(r"<main[^>]*>(.*)</main>", h, re.S).group(1)
    scripts = re.findall(r"<script>(.*?)</script>", main, re.S)
    main = re.sub(r"<script>.*?</script>", "", main, flags=re.S)
    main = re.sub(r'(href|src)="([^"]*)"', fix, main)
    meta = lambda n: html.unescape(re.search(rf'<meta name="{n}" content="([^"]*)"', h).group(1))
    out[route] = {
        "title": html.unescape(re.search(r"<title>(.*?)</title>", h).group(1)),
        "description": meta("description"),
        "jsonld": [json.loads(j) for j in re.findall(r'<script type="application/ld\+json">(.*?)</script>', h, re.S)],
        "main": main.strip(),
        "scripts": scripts,
    }
os.makedirs("content/site", exist_ok=True)
json.dump(dict(sorted(out.items())), open("content/site/pages.json", "w"), ensure_ascii=False, indent=1)
print(len(out), "pages")
