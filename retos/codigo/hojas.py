import fitz,sys; from PIL import Image
f,dpi,c,out,*pp=sys.argv[1:]; d=fitz.open(f); pp=[int(x) for x in pp] or range(len(d)); c=int(c); ims=[]
for i in pp: x=d[i].get_pixmap(dpi=int(dpi)); ims.append(Image.frombytes('RGB',(x.width,x.height),x.samples))
w,h=ims[0].size; W=Image.new('RGB',(w*c,h*((len(ims)+c-1)//c)),'#888')
for i,m in enumerate(ims): W.paste(m,(i%c*w,i//c*h))
W.save(out,quality=88); print(W.size,len(d))
