#!/usr/bin/env python3
"""Genera lija.png (textura de papel de lija 1080x1920) en esta carpeta."""
import os, numpy as np
from PIL import Image, ImageFilter
rng = np.random.default_rng(7); H, W = 1920, 1080
base = np.full((H, W), 255.0) + rng.normal(0, 9, (H, W))
m = rng.random((H, W)) < 0.012; base[m] -= rng.uniform(30, 70, m.sum())
base[rng.random((H, W)) < 0.004] = 255
f = Image.fromarray(np.clip(rng.normal(0, 14, (H // 4, W // 4)) + 128, 0, 255).astype(np.uint8)).resize((W, H), Image.BICUBIC).filter(ImageFilter.GaussianBlur(1.2))
base += (np.asarray(f, np.float32) - 128) * 0.35
Image.fromarray(np.clip(base, 0, 255).astype(np.uint8)).convert('RGB').save(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'lija.png'), optimize=True)
print('lija.png lista')
