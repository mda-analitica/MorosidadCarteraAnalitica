from PIL import Image,ImageFilter
import numpy as np
V='../v5/';O='public/rec/xc'
Image.open(V+'p.png').convert('RGB').save(O+'p.png')
E={k:Image.open(f'{V}{k}.png').convert('RGB') for k in('q0','q1','q2','q3','q4')}
for k,n in(('q2','q5'),('q3','q6')): # misma gráfica sin la línea
    a=np.array(E[k]);y0,y1,x0,x1=862*4,1064*4,60*4,405*4;z=a[y0:y1,x0:x1].astype(int)
    m=(z.max(2)-z.min(2)>14)|(z.sum(2)<560);m=np.array(Image.fromarray((m*255).astype('uint8')).filter(ImageFilter.MaxFilter(9)))>0
    for i in range(z.shape[0]):
        ok=~m[i];z[i][m[i]]=np.median(z[i][ok],axis=0) if ok.any() else 255
    a[y0:y1,x0:x1]=z;E[n]=Image.fromarray(a)
E['q0'].crop((0,0,1708,2800)).save(O+'t.png');E['q0'].crop((0,4480,1708,6400)).save(O+'b.png')
for k,im in E.items():im.crop((0,2800,1708,4480)).save(f'{O}{k[1]}.png')
