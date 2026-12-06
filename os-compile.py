#!/usr/bin/env python3
"""PixelProTech OS capsule compiler.

Turns a flat, static web app (index.html + css/js/fonts/images) into ONE offline file,
app-<slug>.html, that the OS opens in a window (mode "capsule").

  python3 os-compile.py <source-folder> <slug> [--blob FILE ...]

  python3 os-compile.py ../Pixel-Contacts pixel-contacts
  python3 os-compile.py ../Ugubhela-Simon ugubhela-simon --blob pdf.min.js --blob pdf.worker.min.js

What it does
  - inlines <link rel=stylesheet> and <script src> (classic scripts only)
  - rewrites url(...) in CSS and src/href in HTML to data: URIs
  - drops the manifest and apple-touch-icon links (the OS owns installation)
  - embeds every other local file in a table so fetch('file') still works offline
  - stubs navigator.serviceWorker.register (the OS service worker already caches the capsule)
  - --replace OLD NEW: literal text patch on the final file (must match at least once)
  - --blob FILE: also exposes FILE as a blob: URL via window.__capsuleBlobURL(name), for
    libraries that load themselves with <script src> or new Worker(url)

It refuses (exit 1) when the app uses ES modules or an API on its own origin, because those
cannot be made honest offline capsules.
"""
import base64, mimetypes, os, re, sys

MIME = {".woff2": "font/woff2", ".woff": "font/woff", ".ttf": "font/ttf", ".svg": "image/svg+xml",
        ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".webp": "image/webp",
        ".gif": "image/gif", ".json": "application/json", ".webmanifest": "application/manifest+json",
        ".js": "text/javascript", ".css": "text/css", ".html": "text/html", ".txt": "text/plain"}

def mime(p):
    return MIME.get(os.path.splitext(p)[1].lower()) or mimetypes.guess_type(p)[0] or "application/octet-stream"

def b64(path):
    with open(path, "rb") as f:
        return base64.b64encode(f.read()).decode()

def is_local(u):
    return bool(u) and not re.match(r"^(https?:|//|data:|blob:|#|mailto:|tel:|javascript:)", u.strip(), re.I)

def clean(u):
    return u.strip().split("#")[0].split("?")[0]


def relax_csp(html, has_blobs):
    """Keep the app's no-network promise, but allow what a single-file capsule needs."""
    def fix(m):
        raw = m.group(2)
        d = {}
        for part in raw.split(";"):
            bits = part.split()
            if bits: d[bits[0]] = bits[1:]
        base = d.get("default-src", ["'self'"])
        def want(name, *extra):
            cur = list(d.get(name, base))
            for e in extra:
                if e not in cur: cur.append(e)
            d[name] = cur
        want("script-src", "'unsafe-inline'", *(["blob:"] if has_blobs else []))
        want("style-src", "'unsafe-inline'")
        want("font-src", "data:")
        want("img-src", "data:", "blob:")
        want("connect-src", "data:", "blob:")
        if has_blobs: want("worker-src", "blob:")
        return m.group(1) + "; ".join(k + " " + " ".join(v) for k, v in d.items()) + m.group(3)
    return re.sub(r'(<meta\b[^>]*http-equiv=["\']Content-Security-Policy["\'][^>]*content=")([^"]*)(")', fix, html, flags=re.I)

SHIM = r"""<script>(function(){
var F=__FILES__;
function key(u){try{u=String((u&&u.url)||u);}catch(e){return null}
 u=u.split('#')[0].split('?')[0];
 if(/^(https?:|\/\/|blob:|data:)/.test(u)){try{var o=new URL(u,location.href);if(o.origin!==location.origin)return null;u=o.pathname}catch(e){return null}}
 u=u.replace(/^(\.\/)+/,'').replace(/^\//,'');var b=u.split('/').pop();return F.hasOwnProperty(b)?b:null}
function bytes(b){var s=atob(b),a=new Uint8Array(s.length);for(var i=0;i<s.length;i++)a[i]=s.charCodeAt(i);return a}
var of=window.fetch;
if(of){window.fetch=function(i,o){var k=key(i);if(k){var d=F[k];return Promise.resolve(new Response(bytes(d[1]),{status:200,headers:{'Content-Type':d[0]}}))}return of.apply(this,arguments)}}
var cache={};
window.__capsuleBlobURL=function(n){var k=key(n);if(!k)return n;if(!cache[k]){var d=F[k];cache[k]=URL.createObjectURL(new Blob([bytes(d[1])],{type:d[0]}))}return cache[k]};
try{if(navigator.serviceWorker){navigator.serviceWorker.register=function(){return Promise.resolve({scope:'./',installing:null,waiting:null,active:null,update:function(){return Promise.resolve()},unregister:function(){return Promise.resolve(true)},addEventListener:function(){}})}}}catch(e){}
})();</script>"""

def main():
    args = sys.argv[1:]
    if len(args) < 2:
        print(__doc__); sys.exit(2)
    src, slug = os.path.abspath(args[0]), args[1]
    blobs = [args[i + 1] for i, a in enumerate(args) if a == "--blob"]
    repls = [(args[i + 1], args[i + 2]) for i, a in enumerate(args) if a == "--replace"]
    out = f"app-{slug}.html"
    assert re.fullmatch(r"[a-z0-9-]+", slug), "slug must be lowercase letters, digits, dashes"

    def read(name):
        with open(os.path.join(src, name), encoding="utf-8") as f:
            return f.read()

    html = read("index.html")
    problems, used = [], set()

    if re.search(r"<script[^>]+type=[\"']module[\"']", html, re.I):
        problems.append("uses ES modules (type=module)")
    for js in [f for f in os.listdir(src) if f.endswith(".js") and f not in ("sw.js", "service-worker.js")]:
        t = read(js) if os.path.getsize(os.path.join(src, js)) < 3_000_000 else ""
        if re.search(r"fetch\(\s*[`'\"]/api", t):
            problems.append(f"{js} calls its own /api backend")
    if problems:
        print("REFUSED:", "; ".join(problems)); sys.exit(1)

    def data_uri(rel, base=src):
        p = os.path.normpath(os.path.join(base, clean(rel)))
        if not os.path.isfile(p):
            print("  warn: missing asset", rel); return None
        used.add(os.path.basename(p))
        return f"data:{mime(p)};base64,{b64(p)}"

    def inline_css(css, base):
        def sub(m):
            u = m.group(2).strip()
            if not is_local(u) or u.startswith("%23"): return m.group(0)
            d = data_uri(u, base)
            return f"url({m.group(1)}{d}{m.group(1)})" if d else m.group(0)
        return re.sub(r"url\((['\"]?)([^)'\"]+)\1\)", sub, css)

    # manifest / apple-touch-icon / other icons
    html = re.sub(r"<link\b[^>]*rel=[\"'](?:manifest|apple-touch-icon)[\"'][^>]*>\s*", "", html, flags=re.I)
    def icon(m):
        h = re.search(r'href=["\']([^"\']+)["\']', m.group(0))
        if h and is_local(h.group(1)):
            d = data_uri(h.group(1))
            if d: return m.group(0).replace(h.group(1), d)
        return m.group(0)
    html = re.sub(r"<link\b[^>]*rel=[\"']icon[\"'][^>]*>", icon, html, flags=re.I)

    html = relax_csp(html, bool(blobs))

    # media tags only (scripts are inlined below, not turned into data: URIs)
    def attr(m):
        u = m.group(2)
        if not is_local(u): return m.group(0)
        d = data_uri(u)
        return f'{m.group(1)}="{d}"' if d else m.group(0)
    html = re.sub(r"<(?:img|source|video|audio|image)\b[^>]*>",
                  lambda t: re.sub(r'\b(src|poster)="([^"]+)"', attr, t.group(0)), html, flags=re.I)

    # stylesheets
    def sheet(m):
        tag = m.group(0)
        if not re.search(r'rel=["\']stylesheet["\']', tag, re.I): return tag
        h = re.search(r'href=["\']([^"\']+)["\']', tag)
        if not h or not is_local(h.group(1)): return tag
        p = os.path.join(src, clean(h.group(1)))
        used.add(os.path.basename(p))
        return "<style>" + inline_css(open(p, encoding="utf-8").read(), os.path.dirname(p)) + "</style>"
    html = re.sub(r"<link\b[^>]*>", sheet, html, flags=re.I)

    # classic scripts
    def script(m):
        tag, body = m.group(1), m.group(2)
        s = re.search(r'src=["\']([^"\']+)["\']', tag)
        if not s or not is_local(s.group(1)): return m.group(0)
        name = clean(s.group(1)); used.add(os.path.basename(name))
        code = read(name).replace("</script", "<\\/script")
        return "<script>" + code + "</script>"
    html = re.sub(r"(<script\b[^>]*>)(\s*)</script>", script, html, flags=re.I)

    # files that are still fetched by name at runtime
    table = {}
    for f in sorted(os.listdir(src)):
        p = os.path.join(src, f)
        if not os.path.isfile(p): continue
        if f in blobs or (f in ("manifest.webmanifest",) ) or (f.endswith((".json", ".txt", ".webmanifest")) and f not in ("package.json", "package-lock.json")):
            table[f] = [mime(p), b64(p)]
    shim = SHIM.replace("__FILES__", "{" + ",".join(f'"{k}":["{v[0]}","{v[1]}"]' for k, v in table.items()) + "}")
    html = re.sub(r"<head[^>]*>", lambda m: m.group(0) + shim, html, count=1, flags=re.I)

    for old, new in repls:
        if old not in html:
            print("REFUSED: --replace text not found:", old); sys.exit(1)
        html = html.replace(old, new)
    with open(out, "w", encoding="utf-8") as f:
        f.write(html)
    print(f"{out}: {os.path.getsize(out)/1024:.0f} KB, inlined {len(used)} files, {len(table)} runtime files")
    leftover = re.findall(r'(?:src|href)="((?!https?:|//|data:|#|mailto:|tel:|blob:|javascript:)[^"]+)"', html)
    for l in leftover[:8]: print("  note: still references", l)

if __name__ == "__main__":
    main()
