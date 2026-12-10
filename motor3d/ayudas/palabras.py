"""palabras.py NN a b → palabras del guion con su instante entre a y b"""
import json, sys
n, a, b = sys.argv[1], float(sys.argv[2]), float(sys.argv[3]); W = json.load(open(f'videos/{n}/al.json')); W = W if isinstance(W, list) else next(iter(W.values()))
print(' '.join(f'{w[0]}@{w[1]:.2f}' for w in W if a <= w[1] <= b))
