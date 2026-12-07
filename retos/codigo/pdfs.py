# -*- coding: utf-8 -*-
"""PDF 1 (Reto, carta) y PDF 2 (Explicación 9:16) con HTML + Chromium."""
import html, json, re, sys, urllib.parse
from pathlib import Path
import qrcode
from datos import ITEMS, TITULO, GANCHO, PAST
import graficas as G

BASE = Path(__file__).resolve().parents[1]
B = BASE / 'build'; OUT = BASE / 'salida'
GRAIN = BASE / 'recursos' / 'grano.png'
def E(t):
    t = re.sub(r'(\d) (h|min|km|kg|cm|mm|m|m²|m³|L|%)(?=\W|$)', '\\1\u00a0\\2', str(t)); t = re.sub(r'(\u00a0h) (\d)', '\\1\u00a0\\2', t)
    t = html.escape(t); t = re.sub(r'\^\{([^}]*)\}', r'<sup>\1</sup>', t); return re.sub(r'_\{([^}]*)\}', r'<sub>\1</sub>', t)
def EC(t):
    t = re.sub(r'(\d) (h|min|km|kg|cm|mm|m|L|%)(?=\W|$)', '\\1\u00a0\\2', t); t = re.sub(r'(km); (\d)', '\\1;\u00a0\\2', t); t = re.sub(r'(\d h) (\d)', '\\1\u00a0\\2', t).replace('L(t) = 12 + 7 · sen', 'L(t)\u00a0=\u00a012\u00a0+\u00a07\u00a0·\u00a0sen').replace('C(n) = 6.000.000/n + ', 'C(n)\u00a0=\u00a06.000.000/n\u00a0+\u00a0').replace('h(x) = 8 − x', 'h(x)\u00a0=\u00a08\u00a0−\u00a0x')
    return E(re.sub(r'(\u00a0h) (\d)', '\\1\u00a0\\2', t))
RETOS = {10: dict(titulo=TITULO, gancho=GANCHO)}

def scene(n, m='a'): return f'file://{B}/jpg/e{n:02d}{m}.jpg'

def strip_svg_size(s):
    return re.sub(r'(<svg[^>]*?) width="\d+" height="\d+"', r'\1 preserveAspectRatio="xMidYMid meet"', s, count=1)

FONTS = '''
:root{--ink:#23323F;--red:#C8102E;--teal:#0E7C86;--gold:#E0A526;--cream:#FFF7EA}
*{box-sizing:border-box;margin:0;padding:0}
sup,sub{font-size:.64em;line-height:0}
body{font-family:Inter,sans-serif;color:var(--ink)}
.grain{position:absolute;inset:0;background:url("file://%s");background-size:220px;mix-blend-mode:multiply;opacity:.32;pointer-events:none}
''' % GRAIN

AUTOFIT = '''
<script>
function fit(sel, kmax, kmin){
  document.querySelectorAll(sel).forEach(p=>{
    let k=kmax; p.style.setProperty('--k',k);
    const over=()=>{ if(p.scrollHeight>p.clientHeight+1) return true;
      for(const c of p.querySelectorAll('.fitbox,.gopts')){ if(c.scrollHeight>c.clientHeight+1) return true;}
      const r=p.querySelector('.rep'), tb=r&&r.querySelector('table'); if(tb && tb.offsetHeight+8>r.clientHeight) return true; if(r && r.clientHeight < (+r.dataset.min||0)) return true; return false;};
    while(over() && k>kmin){ k=+(k-0.02).toFixed(2); p.style.setProperty('--k',k); }
    p.dataset.k=k;
  });
}
</script>'''

# ======================================================================= RETO
RETO_CSS = FONTS + '''
@page{size:8.5in 11in;margin:0}
.page{width:8.5in;height:11in;position:relative;overflow:hidden;page-break-after:always;background:#FFFCF6;
  padding:.42in .55in .38in;display:flex;flex-direction:column;gap:calc(.11in*var(--k,1))}
.hdr{display:flex;justify-content:space-between;align-items:center;border-bottom:3px solid var(--ink);padding-bottom:6px}
.hdr .t{font:700 11pt Poppins;letter-spacing:.4px}
.logo{font:800 13pt Poppins;color:#fff;background:var(--red);padding:3px 12px;border-radius:6px}
.qrow{display:flex;align-items:center;gap:12px}
.qn{font:800 calc(17pt*var(--k,1)) Poppins;color:#fff;background:var(--ink);padding:4px 14px;border-radius:8px;white-space:nowrap}
.qname{font:700 calc(14pt*var(--k,1)) Poppins;color:var(--teal)}
.ill{width:var(--wi,100%);margin:0 auto;aspect-ratio:2.5;border-radius:12px;background-size:cover;background-position:center;box-shadow:0 3px 8px #2a344033;flex:none}
.ctx{font-size:calc(14pt*var(--k,1));line-height:1.36;text-align:left}
.rep{flex:1 1 auto;min-height:0;display:flex;align-items:center;justify-content:center}
.rep svg{max-width:100%;max-height:100%;width:auto;height:100%}
table.tb{border-collapse:separate;border-spacing:0;font-size:calc(13.5pt*var(--k,1));min-width:70%;border-radius:10px;overflow:hidden;box-shadow:0 2px 6px #2a344022}
.tb th{background:var(--teal);color:#fff;font:700 calc(13pt*var(--k,1)) Poppins;padding:7px 14px;text-align:center}
.tb td{padding:6px 14px;text-align:center;border-bottom:1px solid #dfe6ea;background:#fff}
.tb tr:nth-child(even) td{background:#F2F7F8}
.tb td:first-child{text-align:left;font-weight:600}
.q{font:700 calc(15.5pt*var(--k,1)) Poppins;line-height:1.3}
.opts{display:grid;grid-template-columns:1fr 1fr;gap:calc(7px*var(--k,1)) 14px}
.opts.list{grid-template-columns:1fr}
.op{display:flex;gap:10px;align-items:flex-start;font-size:calc(14.5pt*var(--k,1));line-height:1.3;background:#fff;border:2px solid #D7E1E6;border-radius:10px;padding:calc(6px*var(--k,1)) 12px}
.op b{font:800 calc(14.5pt*var(--k,1)) Poppins;color:var(--red);min-width:22px}
.gopts{display:grid;grid-template-columns:1fr 1fr;gap:8px 16px;flex:1 1 auto;min-height:0}
.gop{position:relative;display:flex;align-items:center;justify-content:center;min-height:0}
.gop svg{max-width:100%;max-height:100%;height:100%;width:auto}
.g9{grid-template-columns:repeat(4,1fr);flex:0 0 210px}.g9 svg{height:auto;width:100%}.r6 table{zoom:1.22}.r1 .tb td{padding:3px 14px}.r1 .tb th{padding:4px 14px}.g1{flex:0 0 366px;grid-template-rows:1fr 1fr}.r1,.r9{flex:1 1 auto}
.foot{display:flex;justify-content:space-between;font-size:8.5pt;color:#6B7882;border-top:1px solid #CBD5DA;padding-top:5px;flex:none}
/* portada */
.cover{background:#FBF4E8;padding:.4in .6in .35in;gap:12px}.cover .box{flex:none}
.strip{display:inline-block;font:800 Poppins;padding:8px 22px;border-radius:4px;box-shadow:3px 5px 0 #2a344026;transform:rotate(-1.2deg)}
.s1{background:var(--ink);color:#fff;font:800 46pt Poppins;letter-spacing:2px}
.s2{background:#0E7C86;color:#fff;font:800 30pt Poppins;transform:rotate(.8deg)}
.s3{background:#E0A526;color:var(--ink);font:800 18pt Poppins;transform:rotate(-.6deg)}
.s4{background:#FFF7EA;color:var(--red);font:700 17pt Poppins;border:2px solid #E9D9BF;transform:rotate(.5deg)}
.covimg{width:100%;aspect-ratio:2.5;border-radius:14px;background-size:cover;background-position:center;box-shadow:0 4px 10px #2a344033}
.box{background:#fff;border-radius:12px;padding:12px 18px;border:2px solid #E3D8C5;font-size:11.5pt;line-height:1.45}
.box h3{font:800 12.5pt Poppins;color:var(--teal);margin-bottom:4px}
.names{columns:2;font-size:11pt;line-height:1.55}
.names span{color:var(--red);font-weight:800}
.ans{width:100%;border-collapse:collapse;font-size:14pt;margin-top:6px}
.ans td{padding:10px 8px;border-bottom:1px solid #DDE5EA}
.bub{display:inline-block;width:32px;height:32px;border-radius:50%;border:2.5px solid var(--ink);text-align:center;line-height:27px;font:700 13pt Poppins;margin-right:18px}
'''

def opts_html(it):
    if it.get('graficas_opciones'):
        cells = ''.join(f'<div class="gop">{strip_svg_size(G.opt(it['n'], L))}</div>' for L in 'ABCD')
        return f'<div class="gopts g{it["n"]}">{cells}</div>', True
    longest = max(len(o) for o in it['opciones'])
    cls = 'opts list' if longest > 34 else 'opts'
    cells = ''.join(f'<div class="op"><b>{L}.</b><span>{E(o)}</span></div>' for L, o in zip('ABCD', it['opciones']))
    return f'<div class="{cls}">{cells}</div>', False

def rep_html(it):
    r = G.neutral(it['n'])
    if r[0] == 'tabla':
        _, hd, rows = r
        th = ''.join(f'<th>{E(h)}</th>' for h in hd)
        trs = ''.join('<tr>' + ''.join(f'<td>{E(c)}</td>' for c in row) + '</tr>' for row in rows)
        return f'<div class="rep" data-min="{ {1: 150}.get(it["n"], 110) }"><table class="tb"><tr>{th}</tr>{trs}</table></div>'
    return f'<div class="rep" data-min="{ {2: 225, 4: 235, 9: 190, 10: 215}.get(it["n"], 200) }">{strip_svg_size(r[1])}</div>'

def reto_page(it, num):
    op, graf = opts_html(it)
    rep = rep_html(it)
    if graf or it['n'] == 6: rep = rep.replace('class="rep"', 'class="rep r%d"' % it['n'])
    body = f'''<div class="hdr"><span class="t">RETO ALEXRMATE N.° {it['reto']:02d} · Saber 11 Matemáticas</span><span class="logo">AlexRMate</span></div>
<div class="qrow"><span class="qn">PREGUNTA {num:02d}</span><span class="qname">{E(it['nombre'])}</span></div>
<div class="ill" style="background-image:url('{scene(it['n'])}')"></div>
<div class="ctx">{EC(it['contexto'])}</div>
{rep}
<div class="q">{EC(it['pregunta'])}</div>
{op}
<div class="foot"><span>Material independiente de AlexRMate, no afiliado al Icfes.</span><span>@alexrmate · {num + 1}</span></div>'''
    return f'<section class="page fitp" style="--wi:{ {1: 52, 7: 84, 3: 92, 4: 92, 8: 92, 9: 66}.get(it["n"], 100) }%">{body}<div class="grain"></div></section>'

def reto_cover(reto, its):
    R = RETOS[reto]
    names = ''.join(f'<div><span>{k:02d}</span> · {E(it["nombre"])}</div>' for k, it in enumerate(its, 1))
    collage = 8
    return f'''<section class="page cover">
<div><span class="strip s1">SABER 11</span></div>
<div><span class="strip s2">MATEMÁTICAS</span></div>
<div><span class="strip s3">RETO ALEXRMATE N.° {reto:02d} · {E(R['titulo'])}</span></div>
<div><span class="strip s4">{E(R['gancho'])}</span></div>
<div class="covimg" style="background-image:url('{scene(collage)}')"></div>
<div class="box"><h3>Instrucciones</h3>10 preguntas de selección múltiple con única respuesta (A, B, C o D). Lee el contexto, observa la ilustración y los datos, y marca tu respuesta en la hoja final. <b>Tiempo sugerido: 20 minutos</b> (unos 2 minutos por pregunta). Este cuadernillo no trae las claves: están en la Explicación.</div>
<div class="box"><h3>Los ejercicios de este reto</h3><div class="names">{names}</div></div>
<div class="foot" style="margin-top:auto"><span>Material independiente de AlexRMate, no afiliado al Icfes. Prohibida su reproducción sin autorización.</span><span>@alexrmate</span></div>
<div class="grain"></div></section>'''

def answer_sheet(reto, its):
    rows = ''.join(f'<tr><td style="width:44%"><b>{k:02d}</b> · {E(it["nombre"])}</td><td>' + ''.join(f'<span class="bub">{L}</span>' for L in 'ABCD') + '</td></tr>' for k, it in enumerate(its, 1))
    return f'''<section class="page"><div class="hdr"><span class="t">RETO ALEXRMATE N.° {reto:02d} · Hoja de respuestas</span><span class="logo">AlexRMate</span></div>
<div class="box" style="font-size:12.5pt">Nombre: ______________________________________  Grado: ________  Fecha: ____________</div>
<table class="ans">{rows}</table>
<div class="box" style="margin-top:auto"><h3>¿Cómo te fue?</h3>Revisa cada pregunta en la Explicación del Reto N.° {reto:02d}: ahí está el paso a paso, por qué fallan las otras opciones y los códigos QR para ver los videos del tema.</div>
<div class="foot"><span>Material independiente de AlexRMate, no afiliado al Icfes.</span><span>@alexrmate</span></div><div class="grain"></div></section>'''

# ================================================================= EXPLICACIÓN
EXP_CSS = FONTS + '''
@page{size:1080px 1920px;margin:0}
.pg{width:1080px;height:1920px;position:relative;overflow:hidden;page-break-after:always;padding:56px 64px 54px;display:flex;flex-direction:column;gap:calc(26px*var(--k,1))}
.top{display:flex;justify-content:space-between;align-items:center;flex:none}
.top .lg{font:800 34px Poppins;color:#fff;background:var(--red);padding:6px 20px;border-radius:10px}
.top .tt{font:700 26px Poppins;color:var(--ink);text-align:right;line-height:1.2}
.bar{height:12px;background:#ffffff99;border-radius:8px;overflow:hidden;flex:none}
.bar i{display:block;height:100%;background:var(--red);border-radius:8px}
.lab{font:800 calc(30px*var(--k,1)) Poppins;letter-spacing:2px;color:var(--teal)}
.hook{font:800 calc(84px*var(--k,1)) Poppins;line-height:1.08}
.ill{width:100%;aspect-ratio:2.5;border-radius:22px;background-size:cover;background-position:center;box-shadow:0 6px 16px #2a344033;flex:none}
.qq{font:700 calc(40px*var(--k,1)) Poppins;line-height:1.25}
.o{display:flex;gap:18px;align-items:flex-start;font-size:calc(36px*var(--k,1));line-height:1.28;background:#fff;border:3px solid #D7E1E6;border-radius:18px;padding:calc(14px*var(--k,1)) 22px;opacity:.75}
.o b{font:800 calc(38px*var(--k,1)) Poppins;color:var(--ink)}
.o.ok{opacity:1;border-color:var(--teal);background:#E6F6F3;box-shadow:0 6px 0 #0E7C8633}
.o.ok b{color:var(--teal)}
.os{display:flex;flex-direction:column;gap:calc(12px*var(--k,1))}
.gos{display:grid;grid-template-columns:1fr 1fr;gap:14px}
.gos.q9{grid-template-columns:repeat(4,1fr)}.lam svg{height:330px;width:auto;display:block;margin:0 auto}.go{position:relative;border-radius:16px;padding:4px;opacity:.6}
.go.ok{opacity:1;outline:6px solid var(--teal);outline-offset:-2px}
.go svg{width:100%;height:auto}
.seal{align-self:center;font:800 calc(44px*var(--k,1)) Poppins;color:#fff;background:var(--teal);padding:14px 40px;border-radius:999px;transform:rotate(-2deg);box-shadow:0 8px 0 #0a5a61;white-space:nowrap}
.tags{display:flex;flex-wrap:wrap;gap:12px}
.tag{font:700 calc(26px*var(--k,1)) Inter;background:#fff;border:2px solid #C9D4DA;border-radius:999px;padding:8px 18px}
.tag.r{background:var(--red);color:#fff;border-color:var(--red)}
.big{font:800 calc(62px*var(--k,1)) Poppins;line-height:1.15}
.step{background:#fff;border-radius:24px;padding:calc(24px*var(--k,1)) 30px;box-shadow:0 6px 0 #2a34401a;display:flex;flex-direction:column;gap:12px}
.step .n{font:800 calc(28px*var(--k,1)) Poppins;color:#fff;background:var(--ink);align-self:flex-start;border-radius:10px;padding:4px 16px}
.step .tx{font-size:calc(36px*var(--k,1));line-height:1.3}

.step .op{font:800 calc(44px*var(--k,1)) Poppins;color:var(--red);line-height:1.2}
.svgbox{flex:1 1 auto;min-height:0;display:flex;justify-content:center;align-items:center}
.svgbox svg{max-width:100%;max-height:100%;height:100%;width:auto}
.giro{background:var(--ink);color:#fff;border-radius:24px;padding:calc(26px*var(--k,1)) 32px;font-size:calc(38px*var(--k,1));line-height:1.3;flex:none}
.giro b{color:#FFD36B;font:800 calc(34px*var(--k,1)) Poppins;display:block;margin-bottom:8px;letter-spacing:1.5px}
.err{background:#fff;border-radius:22px;padding:calc(20px*var(--k,1)) 26px;display:grid;grid-template-columns:auto 1fr 300px;gap:6px 20px;align-items:start;box-shadow:0 6px 0 #2a34401a}
.vi{grid-column:3;grid-row:1/span 4;align-self:center}.vi svg{width:100%;height:auto;display:block}.vi figcaption{font:700 calc(25px*var(--k,1)) Inter;text-align:center;color:var(--red);line-height:1.2;margin-top:6px}
.en,.et,.ex,.eo{grid-column:2}.xl{grid-column:1;grid-row:1/span 4;width:calc(78px*var(--k,1));height:calc(78px*var(--k,1));border-radius:50%;background:var(--red);color:#fff;font:800 calc(40px*var(--k,1)) Poppins;display:flex;align-items:center;justify-content:center}
.en{font:800 calc(36px*var(--k,1)) Poppins;color:var(--red)}
.et{font-size:calc(29px*var(--k,1));font-style:italic;color:#4A5863;line-height:1.3}
.ex{font-size:calc(31px*var(--k,1));line-height:1.3}
.eo{font:700 calc(32px*var(--k,1)) Poppins;color:#8A97A3;text-decoration:line-through;text-decoration-color:var(--red);text-decoration-thickness:4px}
.trap{background:#FFF4D6;border:4px dashed var(--gold);border-radius:22px;padding:calc(22px*var(--k,1)) 28px;font-size:calc(33px*var(--k,1));line-height:1.3}
.trap b{font:800 calc(34px*var(--k,1)) Poppins;color:#9A6B00}
.foot{display:flex;justify-content:space-between;font:700 26px Poppins;color:var(--ink);flex:none;margin-top:auto}
.foot .sw{color:var(--red)}
.note{font-size:18px;color:#6B7882;flex:none}
.search{display:flex;align-items:center;gap:18px;background:#FFD84D;border-radius:999px;padding:22px 34px;font:800 calc(40px*var(--k,1)) Poppins;box-shadow:0 6px 0 #c9a21e}
.lupa{width:46px;height:46px;border:7px solid var(--ink);border-radius:50%;position:relative;flex:none}
.lupa:after{content:'';position:absolute;width:8px;height:26px;background:var(--ink);right:-12px;bottom:-22px;transform:rotate(-45deg);border-radius:4px}
.net{display:flex;align-items:center;gap:24px;background:#fff;border-radius:24px;padding:20px 26px;box-shadow:0 6px 0 #2a34401a;text-decoration:none;color:var(--ink)}
.net .nb{width:170px;height:170px;border-radius:20px;color:#fff;font:800 30px Poppins;display:flex;align-items:center;justify-content:center;text-align:center;flex:none}
.net .info{flex:1;font-size:30px;line-height:1.35}
.net .info b{font:800 34px Poppins;display:block}
.net img{width:220px;height:220px;flex:none}
.ktab{width:100%;border-collapse:separate;border-spacing:0 10px;font-size:30px}
.ktab td{background:#fff;padding:14px 18px}
.ktab td:first-child{border-radius:14px 0 0 14px;font:800 30px Poppins}
.ktab td:last-child{border-radius:0 14px 14px 0}
.kl{font:800 40px Poppins;color:var(--teal);text-align:center}
'''

def qr_png(url, name):
    p = B / 'qr' / f'{name}.png'
    q = qrcode.QRCode(error_correction=qrcode.constants.ERROR_CORRECT_M, border=1, box_size=10)
    q.add_data(url); q.make(fit=True)
    q.make_image(fill_color='#23323F', back_color='white').save(p)
    return p

def links(tema):
    t = urllib.parse.quote(tema)
    return {'YouTube': f'https://www.youtube.com/@alexrmate/search?query={t}',
            'TikTok': f'https://www.tiktok.com/search?q={urllib.parse.quote("AlexRMate " + tema)}',
            'Facebook': 'https://www.facebook.com/alexrmate'}

QR_LOG = []

def ex_top(it, num, k, tot=5):
    bg1, bg2 = PAST[it['n']]
    return f'''<div class="top"><span class="lg">AlexRMate</span><span class="tt">Reto N.° {it['reto']:02d} · Pregunta {num:02d}<br><span style="color:var(--teal)">{E(it['nombre'])}</span> · {k}/{tot}</span></div>
<div class="bar"><i style="width:{k/tot*100:.0f}%"></i></div>'''

def ex_foot(last=False):
    return f'<div class="foot"><span class="sw">{"" if last else "Desliza →"}</span><span>@alexrmate</span></div><div class="note">Material independiente de AlexRMate, no afiliado al Icfes.</div>'

def pg(it, inner):
    bg1, bg2 = PAST[it['n']]
    return f'<section class="pg fitp" style="background:linear-gradient(180deg,{bg1},{bg2})">{inner}<div class="grain"></div></section>'

def explanation_pages(it, num):
    c = it['correcta']; out = []
    # 1/5
    if it.get('graficas_opciones'):
        ops = (f'<div class="lam">{strip_svg_size(G.neutral(9)[1])}</div>' if it['n'] == 9 else '') + f'<div class="gos q{it["n"]}">' + ''.join(f'<div class="go {"ok" if L == c else ""}">{strip_svg_size(G.opt(it['n'], L))}</div>' for L in 'ABCD') + '</div>'
    else:
        ops = '<div class="os">' + ''.join(f'<div class="o {"ok" if L == c else ""}"><b>{L}</b><span>{E(o)}</span></div>' for L, o in zip('ABCD', it['opciones'])) + '</div>'
    out.append(pg(it, ex_top(it, num, 1) + f'''<div class="lab">LA PREGUNTA EN 10 SEGUNDOS</div>
<div class="hook">{E(it['gancho'])}</div>
<div class="ill" style="background-image:url('{scene(it['n'])}')"></div>
<div class="qq">{EC(it['pregunta'])}</div>{ops}
<div class="seal">Respuesta correcta: {c}</div>
<div class="tags"><span class="tag r">{E(it['competencia'])}</span><span class="tag">{E(it['tema'])}</span><span class="tag">Nivel {it['nivel'].lower()}</span><span class="tag">Evidencia {it['evid']}: {E(it['evidencia_txt'])}</span></div>''' + ex_foot()))
    # 2/5
    steps = ''.join(f'<div class="step"><span class="n">PASO {i}</span><div class="tx">{E(t)}</div><div class="op">{E(o)}</div></div>' for i, (t, o) in enumerate(it['pasos'], 1))
    out.append(pg(it, ex_top(it, num, 2) + f'''<div class="lab">LA IDEA CLAVE</div><div class="big">{E(it["idea"])}</div><div class="ill" style="background-image:url('{scene(it['n'],'b')}')"></div>{steps}''' + ex_foot()))
    # 3/5
    out.append(pg(it, ex_top(it, num, 3) + f'<div class="lab">MÍRALO RESUELTO</div><div class="svgbox fitbox">{strip_svg_size(G.solved(it["n"]))}</div><div class="giro"><b>EL GIRO</b>{E(it["giro"])}</div>' + ex_foot()))
    # 4/5
    errs = ''
    for L in sorted(it['distractores']):
        nm, ex, op = it['distractores'][L]
        txt = it['opciones']['ABCD'.index(L)]
        errs += f'<div class="err"><div class="xl">{L}</div><div class="en">{E(nm)}</div><div class="et">«{E(txt)}»</div><div class="ex">{E(ex)}</div><div class="eo">{E(op)}</div><figure class="vi">{strip_svg_size(G.viñ(it["n"], L))}<figcaption>{E(it["viñetas"][L])}</figcaption></figure></div>'
    out.append(pg(it, ex_top(it, num, 4) + f'<div class="lab">POR QUÉ FALLAN LAS OTRAS</div>{errs}<div class="trap"><b>TRAMPA SABER 11:</b> {E(it["trampa"])}<br><b>TRUCO:</b> {E(it["truco"])}</div>' + ex_foot()))
    # 5/5
    L = links(it['tema']); cards = ''
    for net, col, what in [('YouTube', '#C8102E', 'Abre el canal con el tema ya buscado'), ('TikTok', '#23323F', 'Abre la búsqueda de AlexRMate y el tema'), ('Facebook', '#3A6EA5', 'Abre la página Alex R Mate')]:
        q = qr_png(L[net], f'{net.lower()}_{it["n"]}')
        QR_LOG.append(dict(pregunta=it['n'], red=net, url=L[net], png=str(q)))
        cards += f'<a class="net" href="{E(L[net])}"><div class="nb" style="background:{col}">{net}</div><div class="info"><b>@alexrmate</b>{what}.<br><span style="white-space:nowrap;color:var(--red);font-weight:700">Escanéalo o tócalo</span></div><img src="file://{q}"></a>'
    out.append(pg(it, ex_top(it, num, 5) + f'''<div class="lab">SIGUE APRENDIENDO</div><div class="hook" style="font-size:calc(70px*var(--k,1))">¿Quieres dominar este tema?</div>
<div class="search"><span class="lupa"></span>AlexRMate · {E(it['tema'])}</div>
<div class="tx" style="font-size:calc(32px*var(--k,1));line-height:1.35">Puede que no encuentres este mismo ejercicio, pero sí el tema explicado paso a paso, con videos nuevos cada semana.</div>
{cards}''' + ex_foot()))
    return out

def exp_cover(reto, its):
    R = RETOS[reto]
    names = ''.join(f'<div style="font-size:33px;line-height:1.45"><b style="color:var(--red);font-family:Poppins">{k:02d}</b> · {E(it["nombre"])}</div>' for k, it in enumerate(its, 1))
    return f'''<section class="pg" style="background:linear-gradient(180deg,#FBF4E8,#F3E6D2);gap:22px">
<div><span class="strip" style="background:#23323F;color:#fff;font:800 96px Poppins;padding:12px 34px;display:inline-block;transform:rotate(-1.5deg);box-shadow:5px 8px 0 #2a344026">SABER 11</span></div>
<div><span class="strip" style="background:#0E7C86;color:#fff;font:800 58px Poppins;padding:10px 30px;display:inline-block;transform:rotate(1deg)">MATEMÁTICAS</span></div>
<div><span style="background:#E0A526;font:800 44px Poppins;padding:10px 26px;display:inline-block;transform:rotate(-.6deg)">EXPLICACIÓN · RETO N.° {reto:02d}</span></div>
<div style="font:800 58px Poppins;line-height:1.1">{E(R['titulo'])}</div>
<div style="background:#FFF7EA;border:3px solid #E9D9BF;color:#C8102E;font:700 36px Poppins;padding:12px 24px;white-space:nowrap;display:inline-block;align-self:flex-start">{E(R['gancho'])}</div>
<div class="ill" style="background-image:url('{scene(5)}')"></div>
<div style="background:#fff;border-radius:22px;padding:24px 30px">{names}</div>
<div style="font-size:30px;line-height:1.35">Cada pregunta en 5 páginas: la respuesta, la idea clave, el paso a paso, por qué fallan las otras opciones y los videos del tema.</div>
{ex_foot()}<div class="grain"></div></section>'''

def exp_final(reto, its):
    rows = ''.join(f'<tr><td>{k:02d}</td><td>{E(it["nombre"])}</td><td class="kl">{it["correcta"]}</td><td style="font-size:24px">{E(it["tema"])}</td></tr>' for k, it in enumerate(its, 1))
    return f'''<section class="pg" style="background:linear-gradient(180deg,#E9F4F2,#FFF7EA)">
<div class="top"><span class="lg">AlexRMate</span><span class="tt">Reto N.° {reto:02d} · Claves</span></div>
<div class="lab">TABLA DE CLAVES</div>
<table class="ktab"><tr><td style="background:none;white-space:nowrap">N.°</td><td style="background:none;font-weight:800">Ejercicio</td><td style="background:none" class="kl">Clave</td><td style="background:none;font-weight:800">Si fallaste, repasa</td></tr>{rows}</table>
<div class="giro"><b>TU TURNO</b>Comenta en los videos de @alexrmate qué tema quieres ver resuelto, y guarda la lista de reproducción Saber 11 para tus repasos.</div>
{ex_foot(True)}<div class="grain"></div></section>'''

# ================================================================== render
def render(html_doc, out_pdf, sel, kmax, kmin, w=None, h=None):
    from playwright.sync_api import sync_playwright
    tmp = B / (out_pdf.stem + '.html'); tmp.write_text(html_doc, encoding='utf-8')
    with sync_playwright() as p:
        b = p.chromium.launch(executable_path='/usr/bin/google-chrome'); pg_ = b.new_page()
        pg_.goto(f'file://{tmp}', wait_until='networkidle')
        pg_.evaluate(f'fit(".fitp", {kmax}, {kmin})')
        ks = pg_.evaluate('Array.from(document.querySelectorAll(".fitp")).map(p=>[+p.dataset.k, p.scrollHeight>p.clientHeight+1 || [...p.querySelectorAll(".rep")].some(r=>[...r.children].some(c=>c.getBoundingClientRect().height>r.clientHeight+2))])')
        if not w:
            info = pg_.evaluate('''() => [...document.querySelectorAll('.page.fitp')].map(p => { const c = parseFloat(getComputedStyle(p.querySelector('.ctx')).fontSize) * .75, o = (p.querySelector('.op') ? parseFloat(getComputedStyle(p.querySelector('.op')).fontSize) * .75 : 14); let f = 99; p.querySelectorAll('.rep svg, .gop svg').forEach(s => { const bb = s.getBoundingClientRect(), k = Math.min(bb.height / s.viewBox.baseVal.height, bb.width / s.viewBox.baseVal.width); s.querySelectorAll('text').forEach(t => f = Math.min(f, parseFloat(t.getAttribute('font-size')) * k * .75)); }); return [c, o, f].map(x => +x.toFixed(1)); })'''); (B / 'letra.json').write_text(json.dumps(info)); print('letra (contexto, opciones, figura) pt:', info)
        if w: pg_.pdf(path=str(out_pdf), width=w, height=h, print_background=True)
        else: pg_.pdf(path=str(out_pdf), format='Letter', print_background=True)
        b.close()
    return ks

def build(reto):
    its = [i for i in ITEMS if i['reto'] == reto]
    # Reto
    pages = [reto_cover(reto, its)] + [reto_page(it, k) for k, it in enumerate(its, 1)] + [answer_sheet(reto, its)]
    doc = f'<html><head><meta charset="utf-8"><style>{RETO_CSS}</style>{AUTOFIT}</head><body>{"".join(pages)}</body></html>'
    k1 = render(doc, OUT / f'Reto-AlexRMate-{reto:02d}.pdf', '.fitp', 1.12, 1.0)
    # Explicación
    pages = [exp_cover(reto, its)]
    for k, it in enumerate(its, 1): pages += explanation_pages(it, k)
    pages.append(exp_final(reto, its))
    doc = f'<html><head><meta charset="utf-8"><style>{EXP_CSS}</style>{AUTOFIT}</head><body>{"".join(pages)}</body></html>'
    k2 = render(doc, OUT / f'Explicacion-Reto-AlexRMate-{reto:02d}.pdf', '.fitp', 1.4, 0.6, '1080px', '1920px')
    return k1, k2

if __name__ == '__main__':
    OUT.mkdir(exist_ok=True)
    for r in [int(a) for a in sys.argv[1:]] or [10]:
        k1, k2 = build(r)
        print('Reto', r, 'k', [k for k, o in k1], 'desbordes', sum(o for k, o in k1))
        print('páginas con desborde', [i + 1 for i, (k, o) in enumerate(k2) if o], [i + 1 for i, (k, o) in enumerate(k2) if k < .8]); print('Expl', r, 'k min', min(k for k, o in k2), 'desbordes', sum(o for k, o in k2))
    (B / 'qr_log.json').write_text(json.dumps(QR_LOG, ensure_ascii=False, indent=1), encoding='utf-8')
