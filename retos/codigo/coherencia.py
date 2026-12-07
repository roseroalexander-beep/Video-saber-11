import fitz,re,json,cv2,numpy as np; from pptx import Presentation; from datos import ITEMS
S='../salida/'; r=fitz.open(S+'Reto-AlexRMate-10.pdf'); e=fitz.open(S+'Explicacion-Reto-AlexRMate-10.pdf'); P=Presentation(S+'Clase-Reto-AlexRMate-10.pptx')
nm=lambda t:re.sub(r'\W+','',t.replace(' ',' '))
sl=['\n'.join(s.text_frame.text for s in x.shapes if s.has_text_frame) for x in P.slides]; q=0
assert all(x.has_notes_slide for x in P.slides)
for i in ITEMS:
    n=i['n']; tr=nm(r[n].get_text()); te=nm(e[1+(n-1)*5].get_text()); a=i['opciones']['ABCD'.index(i['correcta'])]
    assert (i.get('graficas_opciones') or all(nm(o) in tr for o in i['opciones'])) and nm(i['pregunta']) in tr and 'Respuestacorrecta' not in tr
    assert nm('Respuesta correcta: '+i['correcta']) in te and (i.get('graficas_opciones') or nm(a) in te),n
    t=[s for s in sl if s.startswith(f'Así apareció en el reto · P{n:02d}')]; assert len(t)==1 and nm(i['correcta']+'. '+a) in nm(t[0]),n
    pg=e[n*5]; L=[l for l in pg.get_links() if 'uri' in l]; assert len(L)==3
    for l in L:
        c=l['from']; x=pg.get_pixmap(matrix=fitz.Matrix(3,3),clip=fitz.Rect(c.x1-200,c.y0,c.x1,c.y1)); im=cv2.copyMakeBorder(np.frombuffer(x.samples,np.uint8).reshape(x.h,x.w,3)[:,:,:].copy(),60,60,60,60,cv2.BORDER_CONSTANT,value=(255,255,255)); g=cv2.threshold(cv2.cvtColor(im,cv2.COLOR_BGR2GRAY),150,255,0)[1]; d=cv2.QRCodeDetector().detectAndDecode(g)[0]
        d=d or cv2.QRCodeDetector().detectAndDecode(im)[0]
        if d==l['uri']: q+=1
        else: print('QR',n,repr(d)[:60],l['uri'][:60])
print('claves coherentes en las 3 piezas; QR leídos',q,'de 30;',len(r),len(e),len(sl))
