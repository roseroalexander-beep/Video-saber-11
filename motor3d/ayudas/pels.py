"""pels.py DIR_shots salida.jpg cols ancho → hoja solo con la película (zona de abajo)"""
import sys,glob
from PIL import Image,ImageDraw
fs=sorted(glob.glob(sys.argv[1]+'/s_*.jpg')); c=int(sys.argv[3]); w=int(sys.argv[4]); h=int(w*945/1080); r=(len(fs)+c-1)//c
S=Image.new('RGB',(c*w,r*h)); d=ImageDraw.Draw(S)
for i,f in enumerate(fs):
    im=Image.open(f).crop((0,975,1080,1920)).resize((w,h)); x,y=(i%c)*w,(i//c)*h; S.paste(im,(x,y)); d.rectangle((x,y,x+54,y+14),fill='white'); d.text((x+4,y+2),f.split('s_')[1][:-4],fill='black')
S.save(sys.argv[2],quality=88)
