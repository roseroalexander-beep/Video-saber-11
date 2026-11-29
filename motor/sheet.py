import sys,glob
from PIL import Image,ImageDraw
fs=sorted(glob.glob(sys.argv[1]+'/s_*.jpg')); out=sys.argv[2]; cols=int(sys.argv[3]) if len(sys.argv)>3 else 5; w=int(sys.argv[4]) if len(sys.argv)>4 else 300
h=int(w*1920/1080); rows=(len(fs)+cols-1)//cols
S=Image.new('RGB',(cols*w,rows*(h+26)),'white'); d=ImageDraw.Draw(S)
for i,f in enumerate(fs):
    im=Image.open(f).resize((w,h)); x,y=(i%cols)*w,(i//cols)*(h+26); S.paste(im,(x,y+26)); d.text((x+6,y+4),f.split('s_')[1][:-4],fill='black')
S.save(out,quality=85)
