# -*- coding: utf-8 -*-
"""Auditoría de forma de los ítems (criterios públicos del Icfes + reglas de Alex). Falla = corregir antes de entregar; aviso = decidir y contárselo a Alex."""
import json, re, sys
from collections import Counter
from pathlib import Path
from datos import ITEMS
NO_EVALUADOS = r'pleamar|bajamar|matriz de|fideicomiso|amortizaci|deducible|teodolito|estribor|babor|resonancia|costo medio|prensar'
ABSOLUTAS = r'\b(siempre|nunca|todos|ninguno|jamás)\b'
fallas, avisos = [], []
pal = lambda t: len(re.findall(r'[\wáéíóúñ²³%$.,()/^{}−]+', t))
for i in ITEMS:
    n, ops, c = i['n'], i['opciones'], 'ABCD'.index(i['correcta']); L = [len(o) for o in ops]; w = pal(i['contexto'])
    if w > 80: avisos.append(f'P{n}: contexto de {w} palabras (referencia: 40 a 80)')
    if re.search(NO_EVALUADOS, i['contexto'] + i['pregunta'], re.I): fallas.append(f'P{n}: tecnicismo que no se evalúa')
    if i.get('graficas_opciones'): L = [1] * 4   # opciones dibujadas: su texto no aparece en el Reto
    if max(L) > 25 and L[c] == max(L) and L[c] > 1.15 * sorted(L)[-2]: fallas.append(f'P{n}: la correcta se delata por larga')
    if max(L) > 25 and max(L) > 1.6 * min(L): avisos.append(f'P{n}: opciones de longitud muy distinta {L}')
    ab = [bool(re.search(ABSOLUTAS, o, re.I)) for o in ops]
    if sum(ab) == 1: avisos.append(f'P{n}: una sola opción ({"ABCD"[ab.index(True)]}) lleva palabra absoluta')
    if re.search(r'\bno\b', i['pregunta']) and not re.search(r'\bNO\b', i['pregunta']) and not re.search(r'ya no|pero no más', i['pregunta']): avisos.append(f'P{n}: negación sin destacar en la pregunta')
    if not i['pregunta'].strip().endswith('?'): avisos.append(f'P{n}: enunciado de completar; el Icfes prefiere el interrogativo')
    if all(o.startswith(('Sí', 'No')) for o in ops) and Counter(o[:2] for o in ops) != Counter({'Sí': 2, 'No': 2}): fallas.append(f'P{n}: Sí/No desbalanceado')
    if re.search('todas las anteriores|ninguna de las anteriores', ' '.join(ops), re.I): fallas.append(f'P{n}: opción prohibida')
area = Counter(i['contenido'] for i in ITEMS); N = len(ITEMS)
for a, (lo, hi) in {'Álgebra y cálculo': (35, 40), 'Estadística': (35, 40), 'Geometría': (20, 35)}.items():
    p = 100 * area[a] / N
    if not lo - 5 <= p <= hi + 5: avisos.append(f'Área {a}: {p:.0f} % (marco del Icfes: {lo} a {hi} %)')
for k, (ctx, op, fig) in enumerate(json.loads((Path(__file__).parents[1] / 'build' / 'letra.json').read_text()), 1):
    if ctx < 14 or op < 14: fallas.append(f'P{k}: letra de {min(ctx, op)} pt (mínimo 14)')
    if fig < 10: fallas.append(f'P{k}: letra de la figura {fig} pt (mínimo 10)')
print('FALLAS', len(fallas), *fallas, sep='\n  '); print('AVISOS', len(avisos), *avisos, sep='\n  '); sys.exit(bool(fallas))
