# Uso: python efectos.py musica.wav salida.wav   (efectos originales, sintetizados)
import sys,numpy as np,soundfile as sf
from scipy.signal import butter,sosfilt
m,sr=sf.read(sys.argv[1]);N=len(m);g=np.random.default_rng(7);S=np.zeros((N,2))
T=lambda d:np.arange(int(d*sr))/sr
rel=lambda g:g if g<143 else 143+(g-143)*529/313 if g<456 else g+216  # mismo reloj que ConsejoV2
def pon(x,f,v,p=None):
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
def moneda(h):
    t=T(.35);return sum(np.sin(2*np.pi*h*k*t)*np.exp(-t*(14+6*k)) for k in(1,2.76,5.4))/3
def trueno():
    t=T(2.4);x=sosfilt(butter(2,[35,260],'bp',fs=sr,output='sos'),g.normal(size=len(t)));return x/np.abs(x).max()*np.exp(-t*1.8)*np.clip(t/.02,0,1)
def madera():
    t=T(.12);return (np.sin(2*np.pi*420*t)+.6*np.sin(2*np.pi*910*t))*np.exp(-t*55)
def soplo(f,d,v,lo=150,hi=4500):
    x,p=aire(d,lo,hi);pon(x,f,v,p)
for f,h in((1,560),(24,520),(46,620),(64,480),(90,700),(892,700),(946,520)):pon(globo(h),f,.42)
for f,d,v in((108,.8,.26),(160,.9,.28),(288,.8,.28),(478,1,.26),(838,.9,.30),(1000,.9,.28),(1072,.8,.24),(1154,1,.30)):soplo(f,d,v)
for f in(268,536,726):pon(clic(),f,.6)
for i in range(4):pon(clic(),360+i*22,.4);pon(golpe(.4,70),360+i*22,.16)
for i in range(12):pon(clic(),556+i*8.9,.16);pon(clic(),742+i*6.2,.14)
for f,v in((124,.5),(654,.45),(810,.42),(1016,.48),(1170,.6)):pon(golpe(),f,v)
for f,v in((124,.1),(654,.10),(810,.09),(1170,.13)):pon(brillo(),f,v)
o=m*.85+S;o/=max(1,np.abs(o).max()/.85);sf.write(sys.argv[2],o,sr)
