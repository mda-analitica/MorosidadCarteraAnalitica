# Uso: python musica.py salida.wav segundos [voz.wav inicio_seg]
# Música original sintetizada; baja sola de volumen mientras suena la voz.
import sys, numpy as np, soundfile as sf
from scipy.signal import butter,sosfilt,resample_poly
sr=48000;D=float(sys.argv[2]);N=int(sr*D);bpm=100;b=60/bpm;L=np.zeros(N);R=np.zeros(N);rng=np.random.default_rng(3)
def add(x,t,g=1,p=0):
    i=int(t*sr); 
    if i>=N:return
    x=x[:N-i]; L[i:i+len(x)]+=x*g*(1-p)**.5; R[i:i+len(x)]+=x*g*(1+p)**.5
f=lambda m:440*2**((m-69)/12)
def T(d): return np.arange(int(d*sr))/sr
def pad(m,d):
    t=T(d+.8);x=sum(np.sin(2*np.pi*f(m)*k*c*t)/k**1.8 for k in(1,2,3,4) for c in(.997,1,1.003))
    return x*np.clip(t/.5,0,1)*np.clip((d+.8-t)/.8,0,1)
def pluck(m):
    t=T(.9);return (np.sin(2*np.pi*f(m)*t)+.35*np.sin(4*np.pi*f(m)*t)*np.exp(-6*t))*np.exp(-5.5*t)*np.clip(t/.004,0,1)
def kick():
    t=T(.3);return np.sin(2*np.pi*(48*t+6*(1-np.exp(-t*28))))*np.exp(-11*t)
def hat():
    x=rng.normal(size=int(.06*sr));return sosfilt(butter(4,7000,'hp',fs=sr,output='sos'),x)*np.exp(-T(.06)*70)
pr=[(50,57,62,66),(47,54,62,66),(43,50,59,62),(45,52,57,61)]
bar=4*b
nb=int(D/bar)+1
for i in range(nb):
    c=pr[i%4];t0=i*bar
    for m in c: add(pad(m+12,bar),t0,.035,(m%5-2)/5)
    if i>=1:
        for q in range(8): add(pluck(c[[0,2,3,1,2,3,1,2][q]]+24),t0+q*b/2,.10,.5*(-1)**q)
    if 2<=i<nb-1:
        for q in range(4): add(kick(),t0+q*b,.32)
        for q in range(8): add(hat(),t0+q*b/2,.05 if q%2 else .02,.2)
        for q in(0,1.5,2.5): 
            t=T(.5);add(np.sin(2*np.pi*f(c[0]-12)*t)*np.exp(-4*t)*np.clip(t/.01,0,1),t0+q*b,.2)
# subida + golpe del logo
t=T(1.2);x=rng.normal(size=len(t))*(t/1.2)**3;add(sosfilt(butter(2,[800,6000],'bp',fs=sr,output='sos'),x),0,.15)
t=T(2.5);add(np.sin(2*np.pi*(40*t))*np.exp(-2.5*t),1.2,.4)
for m in(74,78,81,86): add(pluck(m),1.2,.12)
mus=np.stack([L,R],1);voz=np.zeros(N)
if len(sys.argv)>3:
    a,r=sf.read(sys.argv[3],always_2d=True);a=resample_poly(a.mean(1),sr,r);i=int(float(sys.argv[4])*sr);a=a[:N-i];voz[i:i+len(a)]+=a/np.abs(a).max()*.8
env=np.convolve(np.abs(voz)>.01,np.ones(sr//2)/(sr//2),'same');mus*=(1-.62*np.clip(env*1.5,0,1))[:,None]
mus/=np.abs(mus).max()*1.5
fade=np.clip((D-np.arange(N)/sr)/2.5,0,1)[:,None]
sf.write(sys.argv[1],(mus*fade+voz[:,None]),sr)
