"""Writes index.html: six Team options, photos always in full colour (Omid, 28 Dec 2026).
1 is the first version (25 Dec), 2 the portraits row he didn't mind, 3-6 are new. Content is the site's (src/content/site.ts)."""
from pathlib import Path
P = [("Arash Hajikhani", "Founder and CEO", "arash-hajikhani", "https://www.linkedin.com/in/arash-hajikhani-3b0737434/"),
     ("Omid Jafari", "Product builder", "omid-jafari", "https://www.linkedin.com/in/omid-jafari-dev/"),
     ("Madi Moen", "Forward deployed engineer", "madi-moen", "https://www.linkedin.com/in/moein98"),
     ("Mohadese Moradi", "Product designer", "mohadese-moradi", "https://www.linkedin.com/in/mohadese-moradi-405118b8")]
H = '<h2 class="h">The people you\'ll work with.</h2>'
L = '<p class="lead">No account managers in between. You talk to the people who do the work.</p>'
AR = '<svg class="ar" viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 9.5l7-7M4 2.5h5.5V8"/></svg>'
img = lambda s: f'<img src="../../public/team/{s}.jpg" alt="" class="{s}">'
def a(n, u, inner, c=""):
    return f'<a class="{c}" href="{u}" target="_blank" rel="noopener noreferrer" aria-label="{n} on LinkedIn (opens in a new tab)">{inner}</a>'
def ul(f, order=(0, 1, 2, 3)): return "<ul>" + "".join(f(i, *P[k]) for i, k in enumerate(order)) + "</ul>"
def note(i, t, d): return f'<div class="note wrap" id="o{i}"><b>{i}</b><div><h2>{t}</h2><p>{d}</p></div></div>'

first = ul(lambda i, n, r, s, u: f'<li><div class="ph">{img(s)}</div><h3>{n}</h3><p>{r}</p>{a(n, u, "LinkedIn" + AR, "ln")}</li>')
row = ul(lambda i, n, r, s, u: f'<li>{a(n, u, f"<span class=ph>{img(s)}</span><h3>{n}{AR}</h3><p>{r}</p>")}</li>')
over = ul(lambda i, n, r, s, u: f'<li>{a(n, u, f"{img(s)}<span class=go>{AR}</span><div class=tx><h3>{n}</h3><p>{r}</p></div>")}</li>')
steps = ul(lambda i, n, r, s, u: f'<li>{a(n, u, f"<span class=ph>{img(s)}</span><h3>{n}{AR}</h3><p>{r}</p>")}</li>', (2, 3, 1, 0))  # the founder on the top step
blocks = ul(lambda i, n, r, s, u: f'<li>{a(n, u, f"<span class=ph>{img(s)}</span><h3>{n}{AR}</h3><p>{r}</p>")}</li>')
opens = ul(lambda i, n, r, s, u: f'<li class="{"on" if i == 0 else ""}">{img(s)}<button type="button" aria-expanded="{"true" if i == 0 else "false"}" aria-label="Show {n}"></button><div class="tx"><h3><span>{n.split()[0]}</span> <span class="more">{n.split()[1]}</span></h3><div class="more"><p>{r}</p>{a(n, u, "LinkedIn" + AR, "ln")}</div></div></li>')

CSS = """
@font-face{font-family:'Mona Sans';src:url('../../brand/fonts/MonaSans[wdth,wght].ttf');font-weight:200 900;font-stretch:75% 125%}
:root{--mist:#f4f5f7;--ink:#0a0b0d;--dim:#5b5f6a;--line:#e3e5ea;--blue:#0022ff;--settle:cubic-bezier(.22,1,.36,1)}
*{box-sizing:border-box;min-width:0}html{scroll-padding-top:72px}body{margin:0;color:var(--ink);font:400 16px/1.6 'Mona Sans',system-ui,sans-serif;overflow-x:clip}
h2,h3,p,ul{margin:0;padding:0}ul{list-style:none}a{color:inherit;text-decoration:none}button{font:inherit;border:0;background:none;padding:0;cursor:pointer}:focus-visible{outline:2px solid var(--blue);outline-offset:4px;border-radius:8px}
.wrap{max-width:1200px;margin-inline:auto;padding-inline:clamp(16px,3vw,32px)}
.top{position:sticky;top:0;z-index:9;background:#fff;border-bottom:1px solid var(--line)}.top .wrap{display:flex;gap:8px;align-items:center;padding-block:10px}.top span{margin-right:auto;font-weight:600}.top a{display:grid;place-items:center;width:44px;height:44px;border-radius:99px;background:var(--mist);font-weight:600}.top a:hover{background:var(--blue);color:#fff}
.note{display:flex;gap:16px;padding-block:72px 28px;align-items:flex-start}.note b{flex:none;display:grid;place-items:center;width:44px;height:44px;border-radius:12px;background:var(--ink);color:#fff;font-size:20px}.note h2{font-size:18px;line-height:1.3;font-weight:600}.note p{color:var(--dim);font-size:14px;max-width:80ch}
section{padding-block:64px 96px}
.h{font-size:clamp(32px,4vw,56px);line-height:1.02;letter-spacing:-.03em;font-weight:600;font-stretch:112%;text-wrap:balance;max-width:14ch}.lead{color:var(--dim);max-width:44ch;text-wrap:pretty}
h3{font-size:22px;line-height:1.2;letter-spacing:-.015em;font-weight:600}li p{font-size:14px;line-height:1.5;color:var(--dim)}
img{display:block;width:100%;height:100%;object-fit:cover}.ph{display:block;overflow:hidden;border-radius:24px;background:var(--mist)}
.ar{width:12px;height:12px;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round;transition:transform .32s var(--settle)}a:hover .ar{transform:translate(2px,-2px)}h3 .ar{margin-left:8px}
.ln{display:inline-flex;gap:8px;align-items:center;height:44px;font-size:14px;font-weight:500;color:var(--blue)}
.hd{display:grid;grid-template-columns:7fr 5fr;gap:20px 32px;align-items:end;margin-bottom:48px}
.g4{display:grid}.o1 ul,.o2 ul{display:grid;grid-template-columns:repeat(4,1fr);gap:40px 24px}
/* 1, 2 */
.o1 .ph{aspect-ratio:4/5;margin-bottom:16px}.o1 li p{margin-top:4px}.o1 .ln{margin-top:4px}
.o2 .ph{aspect-ratio:1;margin-bottom:16px}.o2 h3{font-size:18px}
/* 3 name on the photo */
.o3 .hdc{text-align:center;margin-bottom:48px}.o3 .h{max-width:none}.o3 .lead{margin:16px auto 0}
.o3 ul{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;max-width:1440px;margin:auto;padding-inline:12px}.o3 li a{position:relative;display:block;aspect-ratio:3/4;border-radius:32px;overflow:hidden;color:#fff;background:#000}
.o3 li a::after,.o6 li::after{content:"";position:absolute;inset:62% 0 0;background:linear-gradient(#0a0b0d00,#0a0b0de0);pointer-events:none}
.o3 .tx{position:absolute;z-index:1;inset:auto 24px 24px}.o3 h3{font-size:clamp(20px,1.9vw,28px);letter-spacing:-.025em}.o3 li p{color:#fff;font-size:15px;margin-top:4px}
.o3 .go{position:absolute;z-index:1;top:16px;right:16px;display:grid;place-items:center;width:44px;height:44px;border-radius:99px;background:#fff;color:var(--ink)}.o3 .go .ar{width:14px;height:14px}.o3 a:hover .go{background:var(--blue);color:#fff}
/* 4 blue */
.o4{margin-inline:12px;border-radius:32px;background:var(--blue);color:#fff;padding-block:72px}.o4 .wrap{display:grid;grid-template-columns:5fr 7fr;gap:40px 32px}.o4 .tt{display:flex;flex-direction:column;justify-content:space-between;gap:24px}.o4 .lead,.o4 li p{color:#fff}.o4 .lead{max-width:32ch;font-size:19px;line-height:1.5}
.o4 ul{display:grid;grid-template-columns:1fr 1fr;gap:36px 24px}.o4 .ph{aspect-ratio:4/3;margin-bottom:14px}.o4 .ph img{object-position:50% 12%}.o4 .ph .mohadese-moradi{object-position:50% 50%}.o4 h3{font-size:20px}.o4 li p{font-size:15px}.o4 :focus-visible{outline-color:#fff}
/* 5 steps */
.o5 .wrap{position:relative}.o5 .tt{position:absolute;z-index:1;top:0;left:clamp(16px,3vw,32px)}.o5 .lead{margin-top:20px;max-width:26ch}
.o5 ul{display:grid;grid-template-columns:repeat(4,1fr);gap:24px}.o5 li:nth-child(1){margin-top:264px}.o5 li:nth-child(2){margin-top:176px}.o5 li:nth-child(3){margin-top:88px}.o5 .ph{aspect-ratio:4/5;margin-bottom:16px}.o5 h3{font-size:20px}
/* 6 one opens */
.o6 ul{--s:min(520px,44vw);display:flex;gap:12px;height:var(--s)}.o6 li{position:relative;flex:1 1 0;overflow:hidden;border-radius:32px;background:#000;color:#fff;transition:flex-basis .7s var(--settle),flex-grow .7s var(--settle)}.o6 li.on{flex:0 0 var(--s)}.o6 li img{position:absolute;inset:0}.o6 .omid-jafari{object-position:54% 50%}
.o6 button{position:absolute;inset:0;z-index:2;width:100%}.o6 button:focus-visible{outline-color:#fff;outline-offset:-6px;border-radius:26px}.o6 .on button{pointer-events:none}.o6 .tx{position:absolute;z-index:3;left:24px;bottom:24px;white-space:nowrap;pointer-events:none}.o6 .on .tx{pointer-events:auto}
.o6 h3{font-size:20px}.o6 .on h3{font-size:32px;letter-spacing:-.03em}.o6 li p{color:#fff;font-size:16px;margin-top:4px}.o6 .ln{position:absolute;right:0;bottom:0;padding:0 18px;border-radius:99px;background:#fff;color:var(--ink)}.o6 .more{display:none}.o6 .on span.more{display:inline}.o6 .on div.more{display:block;animation:in .5s .15s both}.o6 .on .tx{right:24px}.o6 .on .ln:hover{background:var(--blue);color:#fff}@keyframes in{from{opacity:0}}
footer{height:96px}
@media(max-width:1023px){.o1 ul,.o2 ul,.o3 ul{grid-template-columns:1fr 1fr}.o1 ul,.o2 ul{column-gap:16px}.hd,.o4 .wrap{grid-template-columns:1fr}.h{max-width:none}
.o5 .tt{position:static;margin-bottom:40px}.o5 .lead{max-width:44ch}.o5 ul{grid-template-columns:1fr 1fr;gap:0 16px}.o5 li:nth-child(n){margin-top:0;margin-bottom:32px}.o5 li:nth-child(4){order:1}.o5 li:nth-child(3){order:2}.o5 li:nth-child(1){order:3}.o5 li:nth-child(2){order:4}.o5 li:nth-child(2),.o5 li:nth-child(3){transform:translateY(48px)}.o5 ul{padding-bottom:32px}}
@media(max-width:767px){section{padding-block:32px 64px}.note{padding-block:56px 20px}.top span{display:none}.top .wrap{justify-content:space-between;gap:4px}.ph{border-radius:20px}li h3,.o1 h3,.o2 h3,.o4 h3,.o5 h3{font-size:16px}h3 .ar{display:none}
.o3 ul{gap:8px;padding-inline:8px}.o3 li a{border-radius:20px;aspect-ratio:5/8}.o3 li a::after{inset:66% 0 0}.o3 .tx{inset:auto 14px 14px}.o3 h3{font-size:17px}.o3 li p{font-size:13px;line-height:1.35;}.o3 .go{top:10px;right:10px}
.o4{margin-inline:8px;border-radius:24px;padding-block:48px}.o4 ul{gap:24px 12px}.o4 .ph{aspect-ratio:1}.o4 li p{font-size:14px;line-height:1.35}.o4 .lead{font-size:16px}
.o6 ul{flex-direction:column;height:596px;gap:8px}.o6 li{border-radius:20px}.o6 li.on{flex-basis:320px}.o6 li img{object-position:50% 28%}.o6 .mohadese-moradi{object-position:50% 50%!important}.o6 .tx{left:18px;bottom:16px}.o6 .on .tx{right:18px}.o6 .on h3{font-size:22px}.o6 li p{font-size:14px}}
@media(prefers-reduced-motion:reduce){*{transition:none!important;animation:none!important}}
"""
JS = """document.querySelectorAll('.o6 li').forEach((li,i,all)=>{const go=()=>all.forEach(l=>{const on=l===li;l.classList.toggle('on',on);l.querySelector('button').setAttribute('aria-expanded',on)});li.querySelector('button').onclick=go;li.onpointerenter=e=>{if(e.pointerType==='mouse')go()}})"""
html = f"""<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>G2MEX team options</title><link rel="icon" href="../../brand/favicon.svg"><style>{CSS}</style></head><body>
<nav class="top"><div class="wrap"><span>Team options</span>{"".join(f'<a href="#o{i}">{i}</a>' for i in range(1,7))}</div></nav><main>
{note(1, "The first version", "From 25 December, before the badges. Now with everyone's photo and role in it.")}
<section class="o1"><div class="wrap"><div class="hd">{H}{L}</div>{first}</div></section>
{note(2, "Four portraits", "Number 1 from the last page, now in colour.")}
<section class="o2"><div class="wrap"><div class="hd">{H}{L}</div>{row}</div></section>
{note(3, "Name on the photo", "New. Big photos across the whole screen, with the name on each one.")}
<section class="o3"><div class="wrap hdc">{H}{L}</div>{over}</section>
{note(4, "Blue panel", "New. Your brand blue does the work, and the four photos sit on it two by two.")}
<section class="o4"><div class="wrap"><div class="tt">{H}{L}</div>{blocks}</div></section>
{note(5, "Steps", "New. The portraits climb from left to right, and the heading sits in the space they leave.")}
<section class="o5"><div class="wrap"><div class="tt">{H}{L}</div>{steps}</div></section>
{note(6, "One opens", "New. One person is open and the others wait beside them. Point at someone, or tap, to open them.")}
<section class="o6"><div class="wrap"><div class="hd">{H}{L}</div>{opens}</div></section>
</main><footer></footer><script>{JS}</script></body></html>"""
Path(__file__).with_name("index.html").write_text(html)
