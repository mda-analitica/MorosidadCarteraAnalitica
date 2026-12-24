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
for i in range(5):pon(clic(),72+i*13,.22)
pon(golpe(1.8,40),168,.65);pon(golpe(1.2,48),174,.35)
for f in(337,412,460,526,568):pon(clic(),f,.6)
for i in range(6):pon(clic(),486+i*3.4,.14)
for i in range(10):pon(clic(),838+i*2.5,.14)
for i in range(5):pon(clic(),1248+i*10,.30);pon(clic(),1326+i*11,.32)
for f,d,v in((50,.8,.28),(230,.8,.26),(356,.8,.24),(424,.8,.24),(574,.8,.26),(678,.8,.24),(774,.9,.26),(1070,1.0,.32),(1176,.8,.28),(1200,1.0,.22),(1298,.8,.24),(1406,.8,.26),(1518,.8,.28),(1690,.8,.24),(1772,1,.30)):soplo(f,d,v)
for f,v in((2,.40),(622,.46),(706,.32),(902,.48),(998,.40),(1096,.50),(1384,.44),(1458,.46),(1538,.50),(1612,.46),(1788,.6)):pon(golpe(),f,v)
for f,v in((626,.08),(1000,.09),(1110,.09),(1388,.09),(1554,.10),(1788,.13)):pon(brillo(),f,v)
o=m*.85+S;o/=max(1,np.abs(o).max()/.85);sf.write(sys.argv[2],o,sr)
