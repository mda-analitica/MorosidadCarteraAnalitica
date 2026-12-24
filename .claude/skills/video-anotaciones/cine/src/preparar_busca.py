from PIL import Image,ImageFilter
import numpy as np
V='../v4/'
for i in range(9):Image.open(f'{V}b{i}.png').convert('RGB').save(f'public/rec/xb{i}.png')
E={k:Image.open(f'{V}{k}.png').convert('RGB') for k in('e0','e1','e2')}
a=np.array(E['e2']);y0,y1,x0,x1=420*4,612*4,58*4,402*4;z=a[y0:y1,x0:x1].astype(int)
m=(z.max(2)-z.min(2)>14)|(z.sum(2)<560);m=np.array(Image.fromarray((m*255).astype('uint8')).filter(ImageFilter.MaxFilter(9)))>0
for i in range(z.shape[0]):
    ok=~m[i];z[i][m[i]]=np.median(z[i][ok],axis=0) if ok.any() else 255
a[y0:y1,x0:x1]=z;E['e3']=Image.fromarray(a)
for k,im in E.items():im.crop((0,0,1708,2800)).save(f'public/rec/x{k}t.png')
E['e0'].crop((0,2800,1708,4880)).save('public/rec/xeb.png')
Image.open(V+'err.png').convert('RGB').crop((46,4920,1754,4920+1600)).save('public/rec/xec.png')
