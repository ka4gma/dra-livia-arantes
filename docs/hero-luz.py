import sys
import numpy as np
from PIL import Image,ImageFilter
S=sys.argv[1]
im=Image.open('assets/img/hero-medica-2.webp').convert('RGBA');W,H=im.size
a=np.asarray(im).astype(float)/255;rgb,al=a[...,:3],a[...,3]
bl=lambda m,r:np.asarray(Image.fromarray((np.clip(m,0,1)*255).astype('uint8')).filter(ImageFilter.GaussianBlur(r))).astype(float)/255
# jaleco: claro e pouco saturado, abaixo do rosto
mx,mn=rgb.max(-1),rgb.min(-1);sat=(mx-mn)/np.maximum(mx,.01)
Y,X=np.mgrid[0:H,0:W];x,y=X/W,Y/H
jal=np.clip((mx-.38)/.2,0,1)*np.clip((.24-sat)/.1,0,1)*np.clip((y-.36)/.08,0,1)*(al>.05)
jal=bl(jal,2.2)
# sombra azulada: mais forte à direita e embaixo, e onde o tecido já é mais escuro
lum=rgb@np.array([.3,.59,.11])
dob=np.clip((.86-lum)/.30,0,1)                      # dobras: onde o tecido ja e mais escuro
lado=np.clip((x-.42)/.42,0,1)**1.3                  # lado oposto a luz
f=jal*np.clip(.62*lado+.50*dob*(.45+.55*lado)+.10*np.clip((y-.55)/.45,0,1),0,.8)
tint=np.array([.52,.60,.84])
out=rgb*(1-f[...,None])+rgb*tint*f[...,None]
# contraste leve no jaleco
out=out*(1-jal[...,None]*.0)
base=np.dstack([np.clip(out,0,1),al]);B=Image.fromarray((base*255).round().astype('uint8'),'RGBA')
B.save('assets/img/hero-medica-3.webp',quality=84,method=6,alpha_quality=90)
B.resize((560,509),Image.LANCZOS).save('assets/img/hero-medica-m-3.webp',quality=80,method=6,alpha_quality=88)
# contorno: dentro da silhueta, perto da borda, separado por lado
pad=40;ap=np.pad(al,((pad,pad),(pad,pad)),mode='constant');ap[-pad:,:]=ap[-pad-1,:]
def borda(dx,dy,r):
    s=np.roll(np.roll(ap,dy,0),dx,1);d=np.clip(ap-s,0,1);return bl(d,r)[pad:-pad,pad:-pad]
fade=np.clip((1.02-y)/.35,0,1)
for n,dx in (('e',1),('d',-1)):
    fio=np.clip((lum-bl(lum,9))*3.2+.34,0,1)          # brilho segue os fios, nao a borda
    cab=np.clip((.5-bl(lum,6))/.2,0,1)
    larga=np.clip(borda(26*dx,12,11)*1.5,0,1);fina=borda(7*dx,5,3)
    m=cab*(larga*fio*.62+fina*.22)+(1-cab)*(fina*.75+larga*.25)
    m=np.clip(m,0,.9)*al*al*fade
    o=np.dstack([np.full((H,W),.60),np.full((H,W),.73),np.ones((H,W)),m])
    Image.fromarray((o*255).round().astype('uint8'),'RGBA').save(f'assets/img/hero-luz-{n}.webp',quality=40,method=6,alpha_quality=70)
    globals()['L'+n]=Image.fromarray((o*255).astype('uint8'),'RGBA')
bg=Image.new('RGBA',(W*2,H),(236,240,245,255));bg.alpha_composite(im,(0,0));t=B.copy();t.alpha_composite(Le);t.alpha_composite(Ld);bg.alpha_composite(t,(W,0));bg.convert('RGB').save(S+'/luz.png')
