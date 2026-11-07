"""Genera guion.md (texto corrido, sin tiempos) a partir de frases.py.
Uso: python3 frases_a_guion.py videos/<video>/frases.py > videos/<video>/guion.md"""
import sys, re, importlib.util
p=sys.argv[1]; spec=importlib.util.spec_from_file_location("frases",p); m=importlib.util.module_from_spec(spec); spec.loader.exec_module(m)
src=open(p,encoding="utf-8").read().split("\n")
# títulos de escena: comentarios "# ESCENA N — ..." y el id de la primera frase que sigue
titulos={}; pend=None
for l in src:
    mm=re.match(r"\s*#\s*(ESCENA\s+\d+.*)",l)
    if mm: pend=mm.group(1).strip()
    mm=re.match(r'\s*\("(\w+)"',l)
    if mm and pend: titulos[mm.group(1)]=pend; pend=None
out=["# Guion de narración","","_Texto corrido, sin tiempos. Es la versión legible: la voz se genera desde `frases.py`, que usa ortografía fonética (por ejemplo «De equis» para Dx)._",""]
par=[]
def volcar():
    global par
    if par: out.append(" ".join(par)); out.append(""); par=[]
for pid,say,sub,gap in m.P:
    if pid in titulos: volcar(); out.append("## "+titulos[pid].replace("ESCENA","Escena",1)); out.append("")
    if sub: par.append(sub)
volcar()
print("\n".join(out))
