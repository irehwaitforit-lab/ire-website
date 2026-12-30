#!/usr/bin/env python3
"""posts.json 으로 검색엔진용 파일을 만들어요.

- posts/<주소>.html  : 글마다 따로 열리는 페이지 (검색 결과에 뜨는 페이지)
- index.html         : 기록 칸에 글을 미리 넣어 둬요 (자바스크립트 없이도 읽히게)
- posts.generated.json : 첫 화면이 쓰는 글 목록 (글 주소 포함)
- sitemap.xml, robots.txt

관리자 화면에서 글을 저장하면 GitHub Actions가 이 파일을 자동으로 돌려요.
"""
import hashlib
import html
import json
import re
from pathlib import Path

import markdown

ROOT = Path(__file__).resolve().parent.parent
SITE = "https://irehwaitforit-lab.github.io/ire-website/"
BASE_PATH = "/ire-website/"
SITE_NAME = "이레의 기록"
COLS = [
    ("작가 이레", "작가", "이레", "w-writer", "내 이야기를 쓴다."),
    ("씀씀", "글쓰기 선생님", "씀씀", "w-ssum", "책을 위한 글쓰기를 함께한다. 2027년 2월에 시작한다."),
    ("웨잇포잇", "출판사 대표", "웨잇포잇출판사", "w-press", "쓴 글을 책으로 만든다."),
]
# 예전 '릴리쌤' 칸의 글은 첫 화면에는 안 나오고, 글 주소로는 계속 열려요.
STEP = 5  # 첫 화면 칸마다 처음 보여 주는 글 수 (index.html 의 STEP 과 맞춤)

e = lambda s: html.escape(str(s or ""), quote=True)


def slug_for(p):
    key = f"{p['date']}|{p['title']}"
    return f"{p['date']}-{hashlib.sha1(key.encode('utf-8')).hexdigest()[:6]}"


def abs_url(path):
    if not path:
        return ""
    if path.startswith("http"):
        return path
    if path.startswith(BASE_PATH):
        path = path[len(BASE_PATH):]
    return SITE + path.lstrip("/")


def rel_img(path):
    """첫 화면 기준 상대 주소로 바꿔요."""
    if not path or path.startswith("http"):
        return path
    if path.startswith(BASE_PATH):
        return path[len(BASE_PATH):]
    return path.lstrip("/")


def plain(body):
    """마크다운 표시(사진·제목 기호·굵게·링크)를 빼고 글만 남겨요."""
    t = YT_LINE.sub("", body)
    t = re.sub(r"^\s*!\[[^\]]*\]\([^)]*\)\s*$", "", t, flags=re.M)
    t = re.sub(r"!\[[^\]]*\]\([^)]*\)", "", t)
    t = re.sub(r"\[([^\]]+)\]\([^)]*\)", r"\1", t)
    t = re.sub(r"^\s{0,3}#{1,6}\s*", "", t, flags=re.M)
    t = re.sub(r"^\s{0,3}>\s?", "", t, flags=re.M)
    t = t.replace("**", "").replace("__", "")
    t = re.sub(r"\n{3,}", "\n\n", t)
    return t.strip()


YT_LINE = re.compile(r"^\s*@youtube\s+([A-Za-z0-9_-]{11})\s*$", re.M)


def youtube_embed(vid):
    return (
        '<div class="video"><iframe src="https://www.youtube-nocookie.com/embed/' + vid + '" '
        'title="YouTube 영상" loading="lazy" allow="encrypted-media; picture-in-picture; fullscreen" '
        'referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div>'
    )


def body_html(body):
    vids = YT_LINE.findall(body)
    src = YT_LINE.sub(lambda m: "\n\nYTEMBED" + m.group(1) + "\n\n", body)
    src = src.replace("&", "&amp;").replace("<", "&lt;")
    h = markdown.markdown(src, extensions=["nl2br", "sane_lists"], output_format="html")
    for v in vids:
        h = h.replace("<p>YTEMBED" + v + "</p>", youtube_embed(v))
    # 문단에 사진만 있으면 설명이 붙은 그림으로 바꿔요
    def fig(m):
        img = m.group(1)
        alt = re.search(r'alt="([^"]*)"', img)
        cap = f"<figcaption>{alt.group(1)}</figcaption>" if alt and alt.group(1) else ""
        img = img.replace("<img ", '<img loading="lazy" ', 1)
        return f"<figure>{img}{cap}</figure>"
    return re.sub(r"<p>\s*(<img [^>]*>)\s*</p>", fig, h)


def summary(body, n=150):
    t = re.sub(r"\s+", " ", plain(body)).strip()
    return t if len(t) <= n else t[: n - 1].rstrip() + "…"


def load_posts():
    data = json.loads((ROOT / "posts.json").read_text(encoding="utf-8"))
    posts = []
    for p in data.get("posts") or []:
        if not p or not p.get("title"):
            continue
        p = dict(p)
        p["date"] = str(p.get("date") or "")[:10]
        p["body"] = str(p.get("body") or "")
        p["card"] = plain(p["body"])
        p["slug"] = slug_for(p)
        posts.append(p)
    posts.sort(key=lambda p: p["date"], reverse=True)
    return posts


POST_TMPL = """<!DOCTYPE html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title} | {site}</title>
<meta name="description" content="{desc}">
<link rel="canonical" href="{url}">
<meta property="og:type" content="article">
<meta property="og:site_name" content="{site}">
<meta property="og:title" content="{title}">
<meta property="og:description" content="{desc}">
<meta property="og:url" content="{url}">
{og_image}<meta name="twitter:card" content="summary_large_image">
<meta property="article:published_time" content="{date}">
<script type="application/ld+json">{ld}</script>
<!-- Google tag (gtag.js) -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-F93SZ6MJQL"></script>
<script>window.dataLayer=window.dataLayer||[];function gtag(){{dataLayer.push(arguments);}}gtag('js',new Date());gtag('config','G-F93SZ6MJQL');</script>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Gaegu:wght@400;700&family=Gowun+Batang:wght@400;700&family=Noto+Sans+KR:wght@400;500;700&display=swap" rel="stylesheet">
<style>
:root{{--bg:#fff;--ink:#151515;--soft:#6b6b6b;--line:#e6e6e6;--acc:#24407a}}
*{{box-sizing:border-box}}
body{{margin:0;background:var(--bg);color:var(--ink);font:17px/1.85 "Noto Sans KR",system-ui,sans-serif;word-break:keep-all}}
a{{color:inherit}}
nav{{border-bottom:1px solid var(--line);padding:0 max(5vw,16px)}}
nav div{{max-width:760px;margin:0 auto;min-height:60px;display:flex;align-items:center;justify-content:space-between}}
.logo{{font-family:"Gowun Batang",serif;font-size:20px;font-weight:700;text-decoration:none}}
nav .back{{font-size:15px;color:var(--soft);text-decoration:none}}
main{{max-width:760px;margin:0 auto;padding:clamp(32px,6vw,72px) max(5vw,16px)}}
.k{{color:var(--acc);font-size:14px;font-weight:500}}
h1{{font-family:"Gowun Batang",serif;font-size:clamp(28px,5vw,40px);line-height:1.3;letter-spacing:-.02em;margin:8px 0 10px}}
time{{color:var(--soft);font-size:15px}}
figure{{margin:28px 0}}
img{{display:block;width:100%;height:auto;border-radius:8px;border:1px solid var(--line)}}
figcaption{{font-size:14px;color:var(--soft);margin-top:8px}}
.body p{{margin:0 0 1.2em}}
.body h2,.body h3{{font-family:"Gowun Batang",serif;font-size:24px;line-height:1.35;margin:1.8em 0 .6em}}
.body ul,.body ol{{padding-left:1.3em;margin:0 0 1.2em}}
.body blockquote{{margin:0 0 1.2em;padding-left:16px;border-left:3px solid var(--line);color:var(--soft)}}
.video{{position:relative;aspect-ratio:16/9;margin:28px 0;border-radius:8px;overflow:hidden;background:#000}}
.video iframe{{position:absolute;inset:0;width:100%;height:100%;border:0}}
.more{{margin-top:48px;padding-top:20px;border-top:1px solid var(--line);font-size:15px}}
footer{{border-top:1px solid var(--line);padding:28px max(5vw,16px);font-size:13px;color:var(--soft);text-align:center}}
</style>
<link rel="stylesheet" href="../doodle.css">
</head>
<body>
<nav><div><a class="logo" href="../">이레</a><a class="back" href="../#{col_id}">← 기록 전체 보기</a></div></nav>
<main>
<article>
<div class="k">{cat}</div>
<h1>{title}</h1>
<time datetime="{date}">{date}</time>
{figure}<div class="body">
{paras}
</div>
</article>
<div class="more"><a href="../#{col_id}">{col_name}의 다른 기록 보기</a></div>
</main>
<footer>© 2026 이레 · 웨잇포잇출판사. All rights reserved.</footer>
</body>
</html>
"""


def write_post_pages(posts):
    out = ROOT / "posts"
    out.mkdir(exist_ok=True)
    keep = set()
    col_of = {c: (cid, name) for c, _, name, cid, _d in COLS}
    for p in posts:
        url = f"{SITE}posts/{p['slug']}.html"
        img = abs_url(p.get("image", ""))
        desc = summary(p["body"])
        paras = body_html(p["body"])
        figure = ""
        og_image = ""
        if img:
            alt = p.get("alt") or p["title"]
            figure = f'<figure><img src="{e(img)}" alt="{e(alt)}"><figcaption>{e(alt)}</figcaption></figure>\n'
            og_image = f'<meta property="og:image" content="{e(img)}">\n'
        ld = {
            "@context": "https://schema.org",
            "@type": "Article",
            "headline": p["title"],
            "datePublished": p["date"],
            "author": {"@type": "Person", "name": "이레"},
            "publisher": {"@type": "Organization", "name": "웨잇포잇출판사"},
            "mainEntityOfPage": url,
            "description": desc,
        }
        if img:
            ld["image"] = [img]
        cid, cname = col_of.get(p.get("cat"), ("work", "이레"))
        page = POST_TMPL.format(
            title=e(p["title"]), site=SITE_NAME, desc=e(desc), url=e(url),
            og_image=og_image, date=e(p["date"]),
            ld=json.dumps(ld, ensure_ascii=False).replace("</", "<\\/"),
            cat=e(p.get("cat")), figure=figure, paras=paras,
            col_id=cid, col_name=e(cname),
        )
        name = f"{p['slug']}.html"
        (out / name).write_text(page, encoding="utf-8")
        keep.add(name)
    for f in out.glob("*.html"):
        if f.name not in keep:
            f.unlink()


def post_card(p):
    img = rel_img(p.get("image", ""))
    pic = f'<img class="pimg" src="{e(img)}" alt="{e(p.get("alt") or p["title"])}" loading="lazy">' if img else ""
    return (
        f'<article class="post"><time>{e(p["date"])}</time>'
        f'<h4><a href="posts/{p["slug"]}.html">{e(p["title"])}</a></h4>{pic}'
        f'<div class="body">{e(p["card"])}</div>'
        f'<div class="pacts"><a class="lnk" href="posts/{p["slug"]}.html">전체 읽기</a></div></article>'
    )


def update_index(posts):
    idx = ROOT / "index.html"
    s = idx.read_text(encoding="utf-8")
    cols = []
    for c, k, h, cid, d in COLS:
        lst = [p for p in posts if p.get("cat") == c]
        inner = "".join(post_card(p) for p in lst) or '<div class="empty">아직 올라온 기록이 없어요.</div>'
        cols.append(
            f'<article class="work" id="{cid}"><div class="k">{k}</div><h3>{h}</h3><p class="lead">{d}</p>'
            f'<div class="plist" data-col="{c}">{inner}</div></article>'
        )
    block = "<!--STATIC-POSTS-->" + "".join(cols) + "<!--/STATIC-POSTS-->"
    s2, n = re.subn(r"<!--STATIC-POSTS-->.*?<!--/STATIC-POSTS-->", lambda m: block, s, flags=re.S)
    assert n == 1, "index.html 에 STATIC-POSTS 표시가 없어요"
    if s2 != s:
        idx.write_text(s2, encoding="utf-8")


def write_generated(posts):
    (ROOT / "posts.generated.json").write_text(
        json.dumps({"posts": posts}, ensure_ascii=False, indent=1), encoding="utf-8"
    )


def write_sitemap(posts):
    newest = posts[0]["date"] if posts else ""
    rows = [f"  <url><loc>{SITE}</loc>{f'<lastmod>{newest}</lastmod>' if newest else ''}</url>"]
    rows += [f"  <url><loc>{SITE}posts/{p['slug']}.html</loc><lastmod>{p['date']}</lastmod></url>" for p in posts]
    (ROOT / "sitemap.xml").write_text(
        '<?xml version="1.0" encoding="UTF-8"?>\n'
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + "\n".join(rows) + "\n</urlset>\n",
        encoding="utf-8",
    )
    (ROOT / "robots.txt").write_text(
        f"User-agent: *\nAllow: /\nDisallow: {BASE_PATH}admin/\n\nSitemap: {SITE}sitemap.xml\n", encoding="utf-8"
    )


if __name__ == "__main__":
    posts = load_posts()
    write_post_pages(posts)
    update_index(posts)
    write_generated(posts)
    write_sitemap(posts)
    print(f"글 {len(posts)}개 반영")
