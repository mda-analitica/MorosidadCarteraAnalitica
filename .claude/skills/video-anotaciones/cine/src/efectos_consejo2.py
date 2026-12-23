# Uso: python efectos.py musica.wav salida.wav   (efectos originales, sintetizados)
import sys,numpy as np,soundfile as sf
from scipy.signal import butter,sosfilt
m,sr=sf.read(sys.argv[1]);N=len(m);g=np.random.default_rng(7);S=np.zeros((N,2))
T=lambda d:np.arange(int(d*sr))/sr
rel=lambda g:g if g<143 else 143+(g-143)*529/313 if g<456 else g+216  # mismo reloj que ConsejoV2
def pon(x,f,v,p=None):
    f=rel(f)
    i=max(0,int(f/30*sr));x=x[:N-i];p=np.zeros(len(x)) if p is None else p[:len(x)];S[i:i+len(x),0]+=x*v*np.sqrt((1-p)/2);S[i:i+len(x),1]+=x*v*np.sqrt((1+p)/2)
def aire(d,lo,hi,pico=.6):
    t=T(d);n=g.normal(size=len(t));k=t/d;o=np.zeros(len(t));B=8
    fr=np.geomspace(lo,hi,B);s=np.interp(k,[0,pico,1],[0,1,.25])*(B-1)
    for b in range(B):o+=sosfilt(butter(2,[fr[b]*.7,fr[b]*1.4],'bp',fs=sr,output='sos'),n)*np.exp(-(s-b)**2)
    e=np.where(k<pico,(k/pico)**2.2,np.exp(-(k-pico)*6)*np.clip((1-k)/.1,0,1));o*=e;return o/np.abs(o).max(),np.linspace(-.6,.6,len(t))
def golpe(d=1.6,a=44):
    t=T(d);return np.sin(2*np.pi*(a*t+7*(1-np.exp(-t*22))))*np.exp(-3.2*t)*np.clip(t/.003,0,1)
def clic():
    t=T(.05);return sosfilt(butter(2,[1200,5000],'bp',fs=sr,output='sos'),g.normal(size=len(t)))*np.exp(-t*160)
def brillo():
    t=T(1.6);return sum(np.sin(2*np.pi*h*t+i)*np.exp(-t*(3+i))*np.clip((t-i*.05)*200,0,1) for i,h in enumerate((1760,2217,2637,3520)))/4
def globo(h=660):
    t=T(.16);return np.sin(2*np.pi*(h*t+140*t*t))*np.exp(-t*26)*np.clip(t/.004,0,1)
for f,h in((1,560),(32,700),(76,560),(676,700),(728,560)):pon(globo(h),f,.42)
for f,d,lo,hi,v in((124,.9,150,5000,.32),(204,.8,200,5000,.28),(308,.8,200,5000,.28),(430,.9,150,4500,.28),(548,1.2,150,3500,.26),(630,.8,150,4000,.26),(760,.9,150,5000,.30),(830,.8,150,4500,.24),(918,1,120,6000,.30)):
    x,p=aire(d,lo,hi);pon(x,f,v,p)
for f,v in((76,.38),(144,.40),(404,.42),(474,.45),(588,.40),(780,.45),(938,.6)):pon(golpe(),f,v)
for f,v in((498,.09),(588,.08),(678,.07),(938,.13)):pon(brillo(),f,v)
for f in(198,227,238,249,260,270,283,314):pon(clic(),f,.55)
for i in range(5):pon(clic(),353+i*4,.24)
for i in range(18):pon(clic(),496+i*1.2,.10)
o=m*.85+S;o/=max(1,np.abs(o).max()/.85);sf.write(sys.argv[2],o,sr)
