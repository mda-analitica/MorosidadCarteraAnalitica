from PIL import Image
import numpy as np
V='../v6/';O='public/rec/xd'
for i in range(5):Image.open(f'{V}f{i}.png').convert('RGB').save(f'{O}f{i}.png')
g=Image.open(V+'g.png').convert('RGB')
for j in range(3):g.crop((0,j*2400,1708,(j+1)*2400)).save(f'{O}{j}.png')
a=np.array(g).astype(int);X=172*4;c=a[1330*4:1530*4,X];out=[];s=0
k=[0 if abs(int(p.max())-int(p.min()))<25 else (1 if p[1]>120 else 2) for p in c]
for i in range(1,len(k)+1):
    if i==len(k) or k[i]!=k[s]:
        if k[s] and i-s>20:
            y=1330+(s+i)/8;row=a[int(y*4)];w=X
            while abs(row[w]-c[(s+i)//2]).sum()<40:w+=1
            out.append([round(1330+s/4,2),(i-s)/4,k[s],w/4])
        s=i
x0=X
row=a[int((out[0][0]+4)*4)]
while abs(row[x0]-row[X]).sum()<40:x0-=1
print('BARRAS',(x0+1)/4,out)
import re
p='src/rec/Ciudad.tsx';t=open(p).read()
t=t.replace('/*BX*/0',str((x0+1)/4)).replace('/*BA*/[]',str([[o[0],o[1],o[3]] for o in out]));open(p,'w').write(t)
g=Image.open(V+'g2.png').convert('RGB') # tabla de las más grandes
g.crop((0,7200,1708,9600)).save(O+'3.png');g.crop((0,9600,1708,10800)).save(O+'4.png')
