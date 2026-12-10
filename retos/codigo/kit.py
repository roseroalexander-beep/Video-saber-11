# -*- coding: utf-8 -*-
"""Kit de dibujo AlexRMate en papel recortado (SVG). Luz arriba a la izquierda.
Personas adultas con brazos por ángulos (devuelven la posición de las manos),
paisajes por capas con degradados, sombras con borde de papel.
"""
import math, random

INK = '#23323F'; RED = '#C8102E'; TEAL = '#0E7C86'; GOLD = '#E0A526'; CREAM = '#FFF7EA'
SKIN = ['#F1C7A5', '#D9A27C', '#B67B56', '#8C5A3C', '#E8B898']
HAIR = ['#2B1E18', '#5A3B26', '#1C1C24', '#8A5A33', '#C9C3BA']

def defs(uid='k'):
    return f'''<defs>
<filter id="paper" x="-10%" y="-10%" width="125%" height="130%">
 <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="7" result="n"/>
 <feDisplacementMap in="SourceGraphic" in2="n" scale="2.6" xChannelSelector="R" yChannelSelector="G" result="d"/>
 <feDropShadow in="d" dx="4" dy="6" stdDeviation="4.5" flood-color="#2A3440" flood-opacity="0.24"/>
</filter>
<filter id="soft" x="-10%" y="-10%" width="125%" height="130%">
 <feDropShadow dx="2" dy="4" stdDeviation="3" flood-color="#2A3440" flood-opacity="0.18"/>
</filter>
<filter id="blur6"><feGaussianBlur stdDeviation="6"/></filter>
<filter id="glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="14"/></filter>
</defs>'''

def g(inner, filt=None, tr=None, op=None):
    a = ''
    if filt: a += f' filter="url(#{filt})"'
    if tr: a += f' transform="{tr}"'
    if op is not None: a += f' opacity="{op}"'
    return f'<g{a}>{inner}</g>'

def rect(x, y, w, h, fill, rx=0, stroke=None, sw=0, extra=''):
    s = f' stroke="{stroke}" stroke-width="{sw}"' if stroke else ''
    return f'<rect x="{x:.1f}" y="{y:.1f}" width="{w:.1f}" height="{h:.1f}" rx="{rx}" fill="{fill}"{s} {extra}/>'

def circ(x, y, r, fill, stroke=None, sw=0, extra=''):
    s = f' stroke="{stroke}" stroke-width="{sw}"' if stroke else ''
    return f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{r:.1f}" fill="{fill}"{s} {extra}/>'

def ell(x, y, rx, ry, fill, extra=''):
    return f'<ellipse cx="{x:.1f}" cy="{y:.1f}" rx="{rx:.1f}" ry="{ry:.1f}" fill="{fill}" {extra}/>'

def path(d, fill='none', stroke=None, sw=0, extra=''):
    s = f' stroke="{stroke}" stroke-width="{sw}" stroke-linecap="round" stroke-linejoin="round"' if stroke else ''
    return f'<path d="{d}" fill="{fill}"{s} {extra}/>'

def poly(pts, fill, stroke=None, sw=0, extra=''):
    p = ' '.join(f'{x:.1f},{y:.1f}' for x, y in pts)
    s = f' stroke="{stroke}" stroke-width="{sw}" stroke-linejoin="round"' if stroke else ''
    return f'<polygon points="{p}" fill="{fill}"{s} {extra}/>'

def line(x1, y1, x2, y2, stroke=INK, sw=4, extra=''):
    return f'<line x1="{x1:.1f}" y1="{y1:.1f}" x2="{x2:.1f}" y2="{y2:.1f}" stroke="{stroke}" stroke-width="{sw}" stroke-linecap="round" {extra}/>'

def text(x, y, s, size=30, fill=INK, weight=700, anchor='middle', font='Poppins', extra=''):
    s = str(s).replace('&', '&amp;').replace('<', '&lt;')
    return f'<text x="{x:.1f}" y="{y:.1f}" font-family="{font}, Inter, sans-serif" font-size="{size}" font-weight="{weight}" fill="{fill}" text-anchor="{anchor}" {extra}>{s}</text>'

def lingrad(id_, stops, x2=0, y2=1):
    st = ''.join(f'<stop offset="{o}" stop-color="{c}"/>' for o, c in stops)
    return f'<defs><linearGradient id="{id_}" x1="0" y1="0" x2="{x2}" y2="{y2}">{st}</linearGradient></defs>'

def shade(hexc, k):
    """Oscurece (k<0) o aclara (k>0) un color #rrggbb."""
    h = hexc.lstrip('#'); r, gg, b = int(h[0:2], 16), int(h[2:4], 16), int(h[4:6], 16)
    if k < 0: r, gg, b = [int(c * (1 + k)) for c in (r, gg, b)]
    else: r, gg, b = [int(c + (255 - c) * k) for c in (r, gg, b)]
    return f'#{r:02x}{gg:02x}{b:02x}'

# ---------------------------------------------------------------- paisaje
def sky(w, h, top, bottom, uid='sky'):
    return lingrad(uid, [(0, top), (1, bottom)]) + rect(0, 0, w, h, f'url(#{uid})')

def sun(x, y, r=60, c='#FFE7A3'):
    return circ(x, y, r * 1.9, c, extra='opacity="0.35" filter="url(#glow)"') + circ(x, y, r, c)

def cloud(x, y, s=1, c='#FFFFFF', op=0.92):
    return g(ell(x, y, 70*s, 26*s, c) + ell(x - 45*s, y + 6*s, 44*s, 20*s, c) + ell(x + 48*s, y + 4*s, 50*s, 22*s, c)
             + ell(x + 8*s, y - 18*s, 42*s, 26*s, c), op=op)

def ridge(w, base, amp, seed, fill, n=9, jag=0.0, uid=None, top_shade=None):
    """Cordillera/colina como banda de papel con contorno ruidoso."""
    rnd = random.Random(seed); pts = []
    for i in range(n + 1):
        x = w * i / n
        y = base - amp * (0.55 + 0.45 * math.sin(i * 1.7 + seed)) - rnd.uniform(0, amp * jag)
        pts.append((x, y))
    d = f'M0 {base + 400} L0 {pts[0][1]:.1f} '
    for i in range(1, len(pts)):
        x0, y0 = pts[i-1]; x1, y1 = pts[i]
        d += f'Q {(x0+x1)/2:.1f} {min(y0,y1)-amp*0.18:.1f} {x1:.1f} {y1:.1f} '
    d += f'L{w} {base + 400} Z'
    out = path(d, fill)
    if top_shade:
        out += path(d, f'url(#{top_shade})')
    return out

def ground(w, y, h, fill, edge=None):
    return rect(0, y, w, h, fill) + (rect(0, y, w, 6, edge) if edge else '')

def tree(x, y, s=1, trunk='#7A5236', leaf='#5E9E6E'):
    l2 = shade(leaf, -0.18)
    return g(rect(x - 7*s, y - 70*s, 14*s, 70*s, trunk, 4) +
             circ(x, y - 105*s, 46*s, l2) + circ(x - 30*s, y - 85*s, 32*s, leaf) +
             circ(x + 30*s, y - 90*s, 34*s, leaf) + circ(x + 4*s, y - 125*s, 34*s, shade(leaf, 0.12)), 'soft')

def wax_palm(x, base, top, s=1, trunk='#D9D2C3'):
    """Palma de cera: tronco largo y delgado con anillos y copa de hojas."""
    out = rect(x - 9*s, top, 18*s, base - top, trunk, 8)
    out += rect(x - 9*s, top, 6*s, base - top, shade(trunk, 0.25), 3)
    for yy in range(int(top + 20), int(base), 26):
        out += line(x - 9*s, yy, x + 9*s, yy + 2, shade(trunk, -0.18), 2)
    leaves = ''
    for ang in [-160, -130, -100, -75, -50, -20, 200, 165]:
        a = math.radians(ang); L = 120 * s
        x2, y2 = x + L * math.cos(a), top + L * math.sin(a) * 0.6 + 30*s
        cx, cy = x + L * 0.5 * math.cos(a), top - 50*s
        leaves += path(f'M{x:.1f} {top:.1f} Q{cx:.1f} {cy:.1f} {x2:.1f} {y2:.1f}', 'none', '#4F8A57', 13*s)
        leaves += path(f'M{x:.1f} {top:.1f} Q{cx:.1f} {cy:.1f} {x2:.1f} {y2:.1f}', 'none', '#77B07A', 5*s)
    return g(out + leaves + circ(x, top + 4, 12*s, '#4F8A57'), 'paper')

def house(x, y, w, h, wall, roof, door=True):
    out = rect(x, y - h, w, h, wall) + poly([(x - 8, y - h), (x + w / 2, y - h - h * 0.55), (x + w + 8, y - h)], roof)
    out += rect(x + w * 0.18, y - h * 0.7, w * 0.22, h * 0.25, '#FFF3D6')
    if door: out += rect(x + w * 0.58, y - h * 0.55, w * 0.22, h * 0.55, shade(wall, -0.35))
    return out

# ---------------------------------------------------------------- personas
def _arm(sx, sy, a1, a2, L1, L2):
    """Devuelve codo y mano a partir de ángulos (grados, 0 = derecha, 90 = abajo)."""
    r1, r2 = math.radians(a1), math.radians(a1 + a2)
    ex, ey = sx + L1 * math.cos(r1), sy + L1 * math.sin(r1)
    hx, hy = ex + L2 * math.cos(r2), ey + L2 * math.sin(r2)
    return (ex, ey), (hx, hy)

def person(x, y, s=1.0, skin=0, hair=0, shirt='#3E7CB1', pants='#2F3B4A', shoes='#1F242B',
           hair_style='short', armL=(100, 10), armR=(80, -10), legs='stand', flip=False,
           accessory=None, vest=None, coat=None, apron=None, face='smile', look=0):
    """Persona adulta de papel. (x, y) = punto entre los pies. Altura ≈ 340·s.
    armL/armR: (ángulo hombro, ángulo codo relativo). Devuelve (svg, manos)."""
    sk = SKIN[skin % len(SKIN)]; hc = HAIR[hair % len(HAIR)]
    S = s; parts_back, parts = [], []
    hip = y - 160*S; sh_y = y - 265*S; head_y = y - 305*S
    # piernas
    if legs == 'stand':
        lg = [(-14, 0), (14, 0)]
    elif legs == 'walk':
        lg = [(-34, 0), (30, 0)]
    else:  # 'wide'
        lg = [(-30, 0), (30, 0)]
    for dx, _ in lg:
        parts.append(path(f'M{x + dx*0.35*S:.1f} {hip:.1f} L{x + dx*S:.1f} {y - 6*S:.1f}', 'none', pants, 26*S))
        parts.append(ell(x + dx*S + 8*S, y - 4*S, 22*S, 9*S, shoes))
    # pelo largo detrás del torso
    if hair_style == 'long':
        parts_back.append(path(f'M{x-30*S:.1f} {head_y-10*S:.1f} Q{x-40*S:.1f} {sh_y+40*S:.1f} {x-24*S:.1f} {sh_y+48*S:.1f} L{x+24*S:.1f} {sh_y+48*S:.1f} Q{x+40*S:.1f} {sh_y+40*S:.1f} {x+30*S:.1f} {head_y-10*S:.1f} Z', hc))
    # torso
    top_c = coat or shirt
    torso = f'M{x-40*S:.1f} {sh_y:.1f} Q{x:.1f} {sh_y-10*S:.1f} {x+40*S:.1f} {sh_y:.1f} L{x+34*S:.1f} {hip+6*S:.1f} L{x-34*S:.1f} {hip+6*S:.1f} Z'
    parts.append(path(torso, top_c))
    parts.append(path(f'M{x-40*S:.1f} {sh_y:.1f} Q{x-20*S:.1f} {sh_y-6*S:.1f} {x-6*S:.1f} {sh_y-4*S:.1f} L{x-10*S:.1f} {hip+6*S:.1f} L{x-34*S:.1f} {hip+6*S:.1f} Z', shade(top_c, 0.16)))
    if coat:  # bata abierta con camisa
        parts.append(path(f'M{x-12*S:.1f} {sh_y-2*S:.1f} L{x+12*S:.1f} {sh_y-2*S:.1f} L{x+6*S:.1f} {hip:.1f} L{x-6*S:.1f} {hip:.1f} Z', shirt))
    if vest:
        parts.append(path(f'M{x-38*S:.1f} {sh_y+6*S:.1f} L{x-14*S:.1f} {sh_y+4*S:.1f} L{x-12*S:.1f} {hip+4*S:.1f} L{x-34*S:.1f} {hip+4*S:.1f} Z', vest))
        parts.append(path(f'M{x+38*S:.1f} {sh_y+6*S:.1f} L{x+14*S:.1f} {sh_y+4*S:.1f} L{x+12*S:.1f} {hip+4*S:.1f} L{x+34*S:.1f} {hip+4*S:.1f} Z', vest))
        parts.append(rect(x-36*S, sh_y+70*S, 72*S, 8*S, '#F4F1E8'))
    if apron:
        parts.append(path(f'M{x-26*S:.1f} {sh_y+30*S:.1f} L{x+26*S:.1f} {sh_y+30*S:.1f} L{x+32*S:.1f} {hip+40*S:.1f} L{x-32*S:.1f} {hip+40*S:.1f} Z', apron))
    parts.append(rect(x-34*S, hip-4*S, 68*S, 10*S, shade(pants, -0.2), 3))
    # cuello y cabeza
    parts.append(rect(x-9*S, head_y+22*S, 18*S, 20*S, shade(sk, -0.12)))
    parts.append(ell(x, head_y, 27*S, 31*S, sk))
    parts.append(ell(x-27*S, head_y+4*S, 5*S, 8*S, shade(sk, -0.1)))
    parts.append(ell(x+27*S, head_y+4*S, 5*S, 8*S, shade(sk, -0.1)))
    # pelo
    if hair_style in ('short', 'long'):
        parts.append(path(f'M{x-28*S:.1f} {head_y-2*S:.1f} Q{x-30*S:.1f} {head_y-38*S:.1f} {x:.1f} {head_y-36*S:.1f} Q{x+31*S:.1f} {head_y-36*S:.1f} {x+28*S:.1f} {head_y-4*S:.1f} Q{x+14*S:.1f} {head_y-22*S:.1f} {x-6*S:.1f} {head_y-20*S:.1f} Q{x-18*S:.1f} {head_y-16*S:.1f} {x-28*S:.1f} {head_y-2*S:.1f} Z', hc))
    if hair_style == 'long':
        parts.append(path(f'M{x-28*S:.1f} {head_y-4*S:.1f} Q{x-36*S:.1f} {head_y+30*S:.1f} {x-30*S:.1f} {head_y+44*S:.1f} L{x-22*S:.1f} {head_y+44*S:.1f} Q{x-26*S:.1f} {head_y+14*S:.1f} {x-22*S:.1f} {head_y-6*S:.1f} Z', hc))
        parts.append(path(f'M{x+28*S:.1f} {head_y-4*S:.1f} Q{x+36*S:.1f} {head_y+30*S:.1f} {x+30*S:.1f} {head_y+44*S:.1f} L{x+22*S:.1f} {head_y+44*S:.1f} Q{x+26*S:.1f} {head_y+14*S:.1f} {x+22*S:.1f} {head_y-6*S:.1f} Z', hc))
    if hair_style == 'bun':
        parts.append(path(f'M{x-28*S:.1f} {head_y-2*S:.1f} Q{x-30*S:.1f} {head_y-38*S:.1f} {x:.1f} {head_y-36*S:.1f} Q{x+31*S:.1f} {head_y-36*S:.1f} {x+28*S:.1f} {head_y-4*S:.1f} Q{x:.1f} {head_y-26*S:.1f} {x-28*S:.1f} {head_y-2*S:.1f} Z', hc))
        parts.append(circ(x + 6*S, head_y - 42*S, 14*S, hc))
    if hair_style == 'bald':
        parts.append(path(f'M{x-28*S:.1f} {head_y:.1f} Q{x-28*S:.1f} {head_y-14*S:.1f} {x-22*S:.1f} {head_y-18*S:.1f} L{x-20*S:.1f} {head_y-4*S:.1f} Z', hc))
        parts.append(path(f'M{x+28*S:.1f} {head_y:.1f} Q{x+28*S:.1f} {head_y-14*S:.1f} {x+22*S:.1f} {head_y-18*S:.1f} L{x+20*S:.1f} {head_y-4*S:.1f} Z', hc))
    # cara (mira hacia look: -1 izq, 0 frente, 1 der)
    fx = x + look * 7*S
    parts.append(ell(fx-10*S, head_y+2*S, 3.2*S, 4.2*S, INK) + ell(fx+10*S, head_y+2*S, 3.2*S, 4.2*S, INK))
    parts.append(path(f'M{fx-15*S:.1f} {head_y-8*S:.1f} Q{fx-10*S:.1f} {head_y-11*S:.1f} {fx-5*S:.1f} {head_y-8*S:.1f}', 'none', shade(hc, -0.1), 2.4*S))
    parts.append(path(f'M{fx+5*S:.1f} {head_y-8*S:.1f} Q{fx+10*S:.1f} {head_y-11*S:.1f} {fx+15*S:.1f} {head_y-8*S:.1f}', 'none', shade(hc, -0.1), 2.4*S))
    parts.append(path(f'M{fx-1*S:.1f} {head_y+6*S:.1f} L{fx+2*S:.1f} {head_y+12*S:.1f} L{fx-2*S:.1f} {head_y+13*S:.1f}', 'none', shade(sk, -0.3), 2*S))
    if face == 'smile':
        parts.append(path(f'M{fx-8*S:.1f} {head_y+18*S:.1f} Q{fx:.1f} {head_y+25*S:.1f} {fx+8*S:.1f} {head_y+18*S:.1f}', 'none', '#8A3B32', 2.6*S))
    elif face == 'focus':
        parts.append(line(fx-6*S, head_y+20*S, fx+6*S, head_y+20*S, '#8A3B32', 2.6*S))
    else:  # 'o' asombro
        parts.append(ell(fx, head_y+20*S, 4*S, 5*S, '#8A3B32'))
    parts.append(ell(fx-17*S, head_y+12*S, 5*S, 3*S, '#E98B7B', 'opacity="0.35"') + ell(fx+17*S, head_y+12*S, 5*S, 3*S, '#E98B7B', 'opacity="0.35"'))
    # accesorios de cabeza
    if accessory == 'casco':
        parts.append(path(f'M{x-33*S:.1f} {head_y-6*S:.1f} Q{x-30*S:.1f} {head_y-46*S:.1f} {x:.1f} {head_y-46*S:.1f} Q{x+30*S:.1f} {head_y-46*S:.1f} {x+33*S:.1f} {head_y-6*S:.1f} Z', '#F2B705'))
        parts.append(rect(x-40*S, head_y-10*S, 80*S, 8*S, '#D99E00', 4))
    elif accessory == 'gorra':
        parts.append(path(f'M{x-29*S:.1f} {head_y-8*S:.1f} Q{x-28*S:.1f} {head_y-42*S:.1f} {x:.1f} {head_y-42*S:.1f} Q{x+29*S:.1f} {head_y-42*S:.1f} {x+29*S:.1f} {head_y-8*S:.1f} Z', RED))
        parts.append(path(f'M{x+10*S:.1f} {head_y-12*S:.1f} L{x+52*S:.1f} {head_y-8*S:.1f} L{x+30*S:.1f} {head_y-2*S:.1f} Z', shade(RED, -0.25)))
    elif accessory == 'sombrero':
        parts.append(ell(x, head_y-14*S, 52*S, 10*S, '#E9DDC0'))
        parts.append(path(f'M{x-26*S:.1f} {head_y-14*S:.1f} Q{x-24*S:.1f} {head_y-50*S:.1f} {x:.1f} {head_y-50*S:.1f} Q{x+24*S:.1f} {head_y-50*S:.1f} {x+26*S:.1f} {head_y-14*S:.1f} Z', '#F4EBD3'))
        parts.append(rect(x-26*S, head_y-24*S, 52*S, 7*S, INK))
    elif accessory == 'gafas':
        parts.append(rect(fx-19*S, head_y-4*S, 16*S, 12*S, 'none', 4, INK, 2.2*S) + rect(fx+3*S, head_y-4*S, 16*S, 12*S, 'none', 4, INK, 2.2*S) + line(fx-3*S, head_y, fx+3*S, head_y, INK, 2*S))
    elif accessory == 'lab':
        parts.append(rect(fx-21*S, head_y-6*S, 42*S, 15*S, '#CFEFF5', 7, TEAL, 2.4*S))
    elif accessory == 'audifonos':
        parts.append(path(f'M{x-29*S:.1f} {head_y:.1f} Q{x:.1f} {head_y-62*S:.1f} {x+29*S:.1f} {head_y:.1f}', 'none', INK, 6*S))
        parts.append(rect(x-36*S, head_y-6*S, 14*S, 24*S, RED, 6) + rect(x+22*S, head_y-6*S, 14*S, 24*S, RED, 6))
    # brazos
    hands = {}
    for side, (a1, a2) in (('L', armL), ('R', armR)):
        sx = x - 36*S if side == 'L' else x + 36*S
        (ex, ey), (hx, hy) = _arm(sx, sh_y + 10*S, a1, a2, 62*S, 58*S)
        sl = coat or shirt
        parts.append(path(f'M{sx:.1f} {sh_y+10*S:.1f} L{ex:.1f} {ey:.1f}', 'none', sl, 20*S))
        parts.append(path(f'M{ex:.1f} {ey:.1f} L{hx:.1f} {hy:.1f}', 'none', sl if coat else shade(sl, 0.06), 17*S))
        parts.append(circ(hx, hy, 10*S, sk))
        hands[side] = (hx, hy)
    svg = g(''.join(parts_back) + ''.join(parts), 'paper')
    shadow = ell(x + 18*S, y + 2*S, 70*S, 10*S, '#1F2A33', 'opacity="0.16"')
    if flip:
        svg = f'<g transform="translate({2*x:.1f},0) scale(-1,1)">{svg}</g>'
        hands = {k: (2*x - v[0], v[1]) for k, v in hands.items()}
    return shadow + svg, hands

def label_tag(x, y, s, fill=RED, color='#FFFFFF', size=26):
    w = len(s) * size * 0.62 + 34
    return g(rect(x, y, w, size + 22, fill, 8) + text(x + w / 2, y + size + 5, s, size, color, 700), 'soft')

def scene_svg(inner, w=1500, h=600):
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}">{defs()}{inner}</svg>'
