from PIL import Image,ImageFilter
import numpy as np
for n,o in(('secR','r'),('secM','m')):
    im=Image.open(f'../v1/{n}.png').convert('RGB').crop((46,40,46+1708,40+4800));a=np.array(im)
    y0,y1,x0,x1=652*4,834*4,62*4,403*4;z=a[y0:y1,x0:x1].astype(int)
    m=(z.max(2)-z.min(2)>14)|(z.sum(2)<560)
    m=np.array(Image.fromarray((m*255).astype('uint8')).filter(ImageFilter.MaxFilter(9)))>0
    for i in range(z.shape[0]):
        ok=~m[i];z[i][m[i]]=np.median(z[i][ok],axis=0) if ok.any() else 255
    e=a.copy();e[y0:y1,x0:x1]=z
    for k,q in((o,a),(o+'0',e)):
        for j in(0,1):Image.fromarray(q[j*2400:(j+1)*2400]).save(f'public/rec/x{k}{j}.png')
    if o=='r':Image.fromarray(e[2000:3500]).resize((854,750)).save('out/borr.png')
