"""Sneaky plucked-bass and finger-snap loop for fast-paced Shorts (synthesized, no licence needed).
usage: python3 fast_music.py <seconds> <out_name.wav>   Loops cleanly: the length is a whole number of bars."""
import sys, os, numpy as np
from scipy.signal import butter, sosfilt
from scipy.io import wavfile
SR=48000; dur=float(sys.argv[1]); name=sys.argv[2]; N=int(dur*SR); rng=np.random.default_rng(5)
bars=max(2,round(dur*128/240)); beat=dur/(bars*4); L=np.zeros(N); R=np.zeros(N)
f=lambda x,c,k:sosfilt(butter(2,c,k,fs=SR,output="sos"),x)
def add(x,t,g=1,p=0):
    i=int(t*SR)%N; idx=(i+np.arange(len(x)))%N
    np.add.at(L,idx,x*g*(1-max(p,0))); np.add.at(R,idx,x*g*(1+min(p,0)))
def pluck(m,d=.34):
    n=int(d*SR); t=np.arange(n)/SR; fr=440*2**((m-69)/12)
    return f(sum(np.sin(2*np.pi*fr*k*t)/k**1.3*np.exp(-t*(7+4*k)) for k in range(1,7)),1400,"low")*np.minimum(t/.003,1)
def snap():
    n=int(.12*SR); t=np.arange(n)/SR; return f(rng.standard_normal(n),[1500,4200],"band")*np.exp(-t/.018)
def kick():
    n=int(.25*SR); t=np.arange(n)/SR; return np.sin(2*np.pi*np.cumsum(46+110*np.exp(-t*32))/SR)*np.exp(-t/.09)
def hat():
    n=int(.05*SR); t=np.arange(n)/SR; return f(rng.standard_normal(n),8000,"high")*np.exp(-t/.01)
riff=[[45,None,48,45,51,None,50,48],[45,None,48,45,43,44,45,None],[41,None,45,41,48,None,46,45],[40,None,44,47,52,50,47,44]]
for b in range(bars):
    for i,m in enumerate(riff[b%4]):
        t=(b*4+i/2)*beat+(0.05*beat if i%2 else 0)
        if m: add(pluck(m),t,.75); add(pluck(m+12,.2),t,.16,.3)
        add(hat(),t,.16,-.3)
    for q in range(4):
        t=(b*4+q)*beat
        if q in(0,2): add(kick(),t,.8)
        else: add(snap(),t,.6,.15); add(snap(),t+.012,.35,-.2)
m=np.tanh(np.stack([L,R],1)*1.1); m=m/np.abs(m).max()*.89
wavfile.write(os.path.join(os.path.dirname(__file__),"..","public","sfx",name),SR,(m*32767).astype(np.int16)); print(name,dur,bars,"bars",60/beat,"bpm")
