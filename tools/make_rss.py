#!/usr/bin/env python3
"""저널(한국어) 글로 rss.xml을 다시 만든다. 저널 글을 새로 올린 뒤 저장소 맨 위에서: python3 tools/make_rss.py"""
import glob, html, os, re
from email.utils import format_datetime
from datetime import datetime, timezone, timedelta

root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
items = []
for path in glob.glob(os.path.join(root, "journal", "*.html")):
    name = os.path.basename(path)
    if name in ("index.html", "zh.html", "en.html", "tw.html", "ja.html") or name.endswith(("-zh.html", "-en.html", "-tw.html", "-ja.html")):
        continue
    text = open(path, encoding="utf-8").read()
    if re.search(r'<meta name="robots" content="[^"]*noindex', text):
        continue
    title = re.search(r"<title>([^<]*)</title>", text)
    desc = re.search(r'<meta name="description" content="([^"]*)"', text)
    date = re.search(r'"datePublished"\s*:\s*"(\d{4}-\d{2}-\d{2})', text)
    if not (title and date):
        continue
    t = html.unescape(title.group(1)).replace(" | 톡스미의원 TOXME CLINIC", "")
    d = datetime.strptime(date.group(1), "%Y-%m-%d").replace(hour=9, tzinfo=timezone(timedelta(hours=9)))
    items.append((d, t, html.unescape(desc.group(1)) if desc else t, "https://toxme.co.kr/journal/" + name))
items.sort(key=lambda x: (x[0], x[3]), reverse=True)
esc = lambda s: html.escape(s, quote=False)
out = ['<?xml version="1.0" encoding="UTF-8"?>',
       '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">', "<channel>",
       "<title>톡스미의원 TOXME CLINIC 저널</title>",
       "<link>https://toxme.co.kr/journal/</link>",
       '<atom:link href="https://toxme.co.kr/rss.xml" rel="self" type="application/rss+xml"/>',
       "<description>한 사람의 손으로, 한 사람의 얼굴을. 톡스미의원 대표원장이 상담부터 시술까지 직접 진료하는 방식을 글로 적어 둡니다.</description>",
       "<language>ko</language>"]
if items:
    out.append("<lastBuildDate>%s</lastBuildDate>" % format_datetime(items[0][0]))
for d, t, desc, url in items:
    out += ["<item>", "<title>%s</title>" % esc(t), "<link>%s</link>" % url, '<guid isPermaLink="true">%s</guid>' % url,
            "<description>%s</description>" % esc(desc), "<pubDate>%s</pubDate>" % format_datetime(d), "</item>"]
out += ["</channel>", "</rss>", ""]
open(os.path.join(root, "rss.xml"), "w", encoding="utf-8").write("\n".join(out))
print(len(items), "items")
