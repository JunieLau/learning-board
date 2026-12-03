"""Render both public funding views into HTML, with data from funding/snapshot.js."""
import json
import re
from html import escape
from pathlib import Path
from urllib.parse import urlsplit, quote

root = Path(__file__).resolve().parents[1] / 'funding'
snapshot = (root / 'snapshot.js').read_text()
data = json.loads(snapshot.split('=', 1)[1].strip().rstrip(';'))
funding, studio = data['funding'], data['studio']
audit = studio['audit']

def e(text=''):
    return escape(str(text if text is not None else ''))

def external(url):
    return bool(url and urlsplit(url).scheme in ('http', 'https') and urlsplit(url).netloc)

def link(url, label, css=''):
    if not external(url):
        return ''
    return f'<a class="{e(css)}" href="{e(url)}" target="_blank" rel="noopener noreferrer">{e(label or url)}</a>'

def links(rows):
    return ''.join(link(x.get('url'), x.get('label')) for x in rows)

def figure(asset, title):
    asset = asset or {}
    url = asset.get('url')
    bg = asset.get('bg', '')
    bg = f' style="background:{e(bg)}"' if re.fullmatch(r'#[0-9a-fA-F]{3,8}', bg) else ''
    fallback = f'<span class="finance-cover-fallback">{e(re.split("[｜|]",title)[0])}</span>'
    if not external(url):
        return f'<figure><div class="finance-heroart">{fallback}</div><figcaption>资料标题 · 非官方封面</figcaption></figure>'
    fit = 'cover' if asset.get('fit') == 'cover' else 'contain'
    credit = asset.get('credit') or title
    return (f'<figure><div class="finance-heroart"{bg}>{fallback}<img src="{e(url)}" alt="{e(asset.get("alt") or title)}" style="object-fit:{fit}" loading="lazy" decoding="async"></div>'
            f'<figcaption>{link(asset.get("href"),credit,"finance-cover-credit") or e(credit)}</figcaption></figure>')

def date(row):
    raw = row.get('sortDate') or funding.get('overrides', {}).get(row['id']) or row.get('date','')
    m = re.match(r'^((?:19|20)\d{2})(?:-(0[1-9]|1[0-2])(?:-(0[1-9]|[12]\d|3[01]))?)?(?![\d-])',raw)
    return tuple(int(x or 0) for x in m.groups()) if m else (0, 0, 0)

def card(id, row, images):
    name, summary = row['name'], row['summary']
    tag = row.get('tag') or ' · '.join(x for x in [row.get('statusLabel'),row.get('group')] if x)
    excerpt = summary
    if len(summary) >= 105:
        b = summary[:106]
        i = max(b.rfind('。'), b.rfind('；'))
        excerpt = b[:i+1] if i>=65 else b[:105]+'…'
    refs = row.get('links',[])
    primary = next((link(x.get('url'), x.get('label') or '查看来源', 'case-primary') for x in refs if external(x.get('url'))), '')
    text = '<h3>资料说明</h3><p>'+e(summary)+'</p>'
    if row.get('typeLabel'):
        text += '<h3>资料类型</h3><p>'+e(row['typeLabel'])+'</p>'
    if row.get('insight'):
        text += '<h3>给创作者的启发</h3><p>'+e(row['insight'])+'</p>'
    if links(refs):
        text += '<h3>原始资料与出处</h3><p class="links">'+links(refs)+'</p>'
    if len(images)>1:
        text += '<div class="finance-gallery">'+''.join(figure(x,x.get('name',name)) for x in images[1:])+'</div>'
    for cid in row.get('cardIds', []):
        if cid in deals:
            title = audit['cardTitles'].get(cid, deals[cid]['name'])
            text += f'<p class="links"><a href="?card={quote(cid,safe="")}#{quote(cid,safe="")}">{e(title)}</a></p>'
    when = row.get('date') or row.get('asOf')
    money = row.get('amount')
    return (f'<article class="card finance-card" id="{e(id)}">{figure(images[0] if images else None,name)}<div class="meta">'
            f'<p class="badge">{e(tag)}</p><h2>{e(name)}</h2>'
            + (f'<p class="when">{e(when)}</p>' if when else '') + (f'<p class="finance-money">{e(money)}</p>' if money else '')
            + f'<p>{e(excerpt)}</p><div class="case-footer">{primary}<details class="case-detail"><summary>资料详情</summary><div class="case-detail-body">{text}</div></details></div></div></article>')

deals = {x['id']: x for x in funding['items']}
deals_html = '\n'.join(card(x['id'], x, [funding['covers'].get(x['id'])]) for x in sorted(deals.values(), key=date, reverse=True))
studio_html = '\n'.join(card(x['id'], x,[studio['covers'].get(x['id'])]) for x in studio['items']) + '\n'
studio_html += '\n'.join(card(x.get('key', f'audit-record-{i}'), x, x.get('images',[])) for i,x in enumerate(audit['rows']) if not x.get('contextOnly'))
context_html = ''.join(f'<li>{e(x["name"])}（{e(x.get("group"))}）：{e(x["summary"])}<p class="links">{links(x.get("links",[]))}</p></li>' for x in audit['rows'] if x.get('contextOnly'))
section = f'''<div class="finance-scope">
<p>{e(audit['title'])}</p><p>{e(audit['intro'])}</p><p>{e(audit['preview'])}</p><p>核查截至 {e(audit['asOf'])}</p>
<details><summary>核查范围与限制</summary><p>{e(audit['scopeNote'])}</p></details><p class="links">{links(audit['sources'])}</p>
</div><div class="catalog-grid">{studio_html}</div>
<details class="finance-context"><summary>原文具名提及 · 非独立访谈</summary><ul>{context_html}</ul></details>'''

related_html = '\n'.join(card(x['key'], {**x, 'tag': x['origin']}, x.get('images',[])) for x in funding.get('related',[]))

index = root / 'index.html'
html = index.read_text()
for key, body in [('DEALS', deals_html), ('AUDIT', section), ('RELATED', related_html)]:
    start, end = f'<!-- {key}:START -->', f'<!-- {key}:END -->'
    assert html.count(start) == html.count(end) == 1
    a,b = html.index(start)+len(start),html.index(end)
    html = html[:a]+'\n'+body+'\n'+html[b:]
html = re.sub(r'(<span class="catalog-count" id="finance-count" role="status">)[^<]*',lambda m:m[1]+str(len(deals))+' 条资料',html)
index.write_text(html)
