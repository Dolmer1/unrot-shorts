import numpy as np,json,os
from scipy.io import wavfile
from scipy.signal import butter,sosfilt
SR=48000;D=json.load(open('t.json'));L=D['lines'];n=int(D['dur']*SR);st=lambda k:L[k]['s'];en=lambda k:L[k]['e']
r=np.random.default_rng(3);mel=np.zeros(n);dr=np.zeros(n);fx=np.zeros(n);bs=np.zeros(n)
def add(m,t,a):
    i=int(t*SR);k=max(0,-i);i=max(0,i);j=min(n,i+len(a)-k)
    if j>i:m[i:j]+=a[k:k+j-i]
T=lambda d:np.arange(int(d*SR))/SR
hz=lambda m:440*2**((m-69)/12)
def bp(a,lo,hi): return sosfilt(butter(2,[lo,hi],'band',fs=SR,output='sos'),a)
def kick(): q=T(.35);return np.sin(2*np.pi*(46*q+(1-np.exp(-q*38))*3.2))*np.exp(-q*11)
def b808(m,d): q=T(d);f=hz(m);return np.tanh(2.2*np.sin(2*np.pi*(f*q+.5*(1-np.exp(-q*40)))))*np.minimum(1,(d-q)/.04)*np.exp(-q*1.6)
def clap():
    q=T(.22);z=bp(r.normal(size=len(q)),900,5200);e=np.exp(-q*24)+sum((q>o)*np.exp(-(q-o)*160*(q>o)) for o in(0,.011,.022));return z*e*.6
def hat(d=.045): q=T(d);z=np.diff(r.normal(size=len(q)),prepend=0);return z*np.exp(-q*(70 if d<.1 else 16))
def cow(m,d=.32):
    q=T(d);f=hz(m);a=np.sign(np.sin(2*np.pi*f*q))+.8*np.sign(np.sin(2*np.pi*f*1.504*q));a=bp(a,f*.8,min(9000,f*7));return np.tanh(1.5*a)*np.minimum(1,q/.002)*(.75*np.exp(-q*16)+.25*np.exp(-q*5))*np.minimum(1,(d-q)/.02)
def stab(m,d=.2): q=T(d);f=hz(m);a=sum(np.sin(2*np.pi*f*h*q)/h for h in range(1,10));return a*np.minimum(1,q/.004)*np.exp(-q*9)*np.minimum(1,(d-q)/.02)
def kaching():
    q=T(.9);a=sum(np.sin(2*np.pi*f*q)*np.exp(-q*k) for f,k in((2637,7),(3951,8),(5274,10),(6310,14)));a=np.concatenate([.5*a[:int(.09*SR)],a]);z=hat(.12)*.6;a[:len(z)]+=z;return a*.3
b=60/126;bar=4*b;s16=b/4;drop=st(13)+1.65
off=drop%bar-bar
quiet=(st(6)-.15,st(7)-.05);w0=st(1)+(en(1)-st(1))*.62
def gk(): q=T(.3);return np.tanh(2.2*np.sin(2*np.pi*(50*q+(1-np.exp(-q*45))*2.6))*np.exp(-q*10))+.15*hat(.3)*np.exp(-q*200)
def tom(m,d=.26): q=T(d);f=hz(m);return np.sin(2*np.pi*(f*q+f*.018*(1-np.exp(-q*30))))*np.exp(-q*14)*np.minimum(1,q/.002)+.12*bp(r.normal(size=len(q)),600,3000)*np.exp(-q*60)
def wood(f=950): q=T(.07);return (np.sin(2*np.pi*f*q)+.6*np.sin(2*np.pi*f*1.47*q))*np.exp(-q*60)
def shk(): q=T(.06);return bp(r.normal(size=len(q)),5000,14000)*np.sin(np.pi*q/.06)**1.5
def saw(f,q): return sum(np.sin(2*np.pi*f*h*q)/h for h in range(1,14))
def horn(m,d): # short brassy synth stab, bright attack
    q=T(d);f=hz(m);x=saw(f*.996,q)+saw(f*1.004,q);lo=sosfilt(butter(2,900,fs=SR,output='sos'),x);e=np.exp(-q*9);return (x*e+lo*(1-e))*np.minimum(1,q/.008)*np.exp(-q*2.2)*np.minimum(1,(d-q)/.04)
def pad(m,d): q=T(d);f=hz(m);x=saw(f*.995,q)+saw(f*1.005,q)+saw(f*.5,q)*.6;return sosfilt(butter(2,1100,fs=SR,output='sos'),x)*np.minimum(1,q/.08)*np.minimum(1,(d-q)/.12)
def hey(p=0,d=.24): # crowd shout made from filtered voices, no sample
    q=T(d);o=0
    for v in range(5):
        f=(165+v*13+p)*(1+.12*np.exp(-q*14));x=saw(1,np.cumsum(f)/SR)+.15*r.normal(size=len(q));o=o+bp(x,430,800)+.8*bp(x,1650,2400)
    return o*np.minimum(1,q/.015)*np.exp(-q*9)
KP=[0,3,6,10];KP2=[0,3,6,10,13]
TM={2:50,5:50,7:55,9:50,11:57,14:53,15:50}
CH=[[57,60,64],[53,57,60],[55,59,62],[57,60,64]] # Am F G Am
BA=[33,29,31,33]
HN={0:(76,.3),3:(76,.2),6:(79,.3),10:(74,.2),12:(72,.4), 16:(77,.3),19:(77,.2),22:(79,.3),26:(81,.6)} # own two-bar hook
json.dump(dict(off=off,b=b,q=quiet),open('beat.json','w'))
def sub(m,d): q=T(d);f=hz(m);x=np.sin(2*np.pi*(f*q+.35*(1-np.exp(-q*35))));return np.tanh(2.6*x+.5*np.sin(4*np.pi*f*q))*np.minimum(1,q/.004)*np.minimum(1,(d-q)/.03)*np.exp(-q*2.2)
k=0
while off+k*s16<D['dur']:
    s=k%16;t=off+k*s16+(s16*.10 if k%2 else 0);br=k//16;q=quiet[0]<=t<quiet[1];full=t>=drop-.01;pre=drop-bar/2<=t<drop-.02;on=t>=w0-.06
    c=br%4
    if s==0: [add(mel,t,(.022 if q else .03 if full else .02)*pad(n_,bar)) for n_ in CH[c]]
    if not q and not pre:
        if s%4==0: add(bs,t,(1.0 if on else .75)*gk())           # kick on every beat
        if s in((3,10,14) if br%2 else (3,10)) and on: add(bs,t,.42*gk())
        if s%4==0: add(bs,t+.03,(.62 if on else .4)*sub(BA[c]+(12 if s==12 and br%2 else 0),s16*2.4))
        if s in(3,6,10,14) and on: add(bs,t,.42*sub(BA[c]+12,s16*1.3))
        if s in TM: add(dr,t,(.30 if on else .16)*tom(TM[s]))
        if s in(4,12): add(dr,t,.38*clap())
        if s in(3,7,11,14): add(dr,t,.10*wood(950 if s%2 else 1240))
        add(dr,t,(.16 if s%4==2 else .09)*shk())
        if s in(2,10): add(dr,t,.06*hat(.14))
        if on and br%2==1 and s in(12,14): add(mel,t,.05*hey(10*(s-12)))
    if on and not q and not pre:
        h=HN.get(k%32)
        if h and (full or t<quiet[0] and t>st(5)-.1): add(mel,t,.055*horn(h[0]-12,h[1]));full and add(mel,t,.04*horn(h[0],h[1]))
    if full and s in(0,8): add(mel,t,.05*hey(20 if s else 0))
    if q and s in TM: add(dr,t,.13*tom(TM[s]))
    if pre: add(dr,t,(.10+.3*(t-drop+bar/2)/(bar/2))*(clap() if s%2 else tom(50+s)))
    k+=1
def whoosh(d=.28): z=T(d);return bp(r.normal(size=len(z)),500,4000)*np.sin(np.pi*z/d)**2*.35
def pop(f=600): q=T(.14);return np.sin(2*np.pi*(f*q+f*.6*q*q*3))*np.exp(-q*26)*.4
def boom(): q=T(.9);return np.sin(2*np.pi*(38*q+(1-np.exp(-q*22))*3))*np.exp(-q*5)*.9
def buzz(): q=T(.3);return np.sign(np.sin(2*np.pi*150*q))*.16*np.minimum(1,(.3-q)/.03)
w=st(1)+(en(1)-st(1))*.62
add(fx,w-.05,boom());add(fx,w+.2,pop(700))
for i in(2,3,4,6,9,11,13,15): add(fx,st(i)-.25,whoosh())
add(fx,st(4)+.1,pop(620));add(fx,st(4)+(en(4)-st(4))*.72,buzz()*.8);add(fx,st(5)+.5,kaching())
add(fx,st(7),pop(900));[add(fx,st(8)+j*.32,pop(500+j*90)) for j in range(4)]
c=st(9)+(en(9)-st(9))*.72;add(fx,c,buzz());add(fx,st(10)+.1,kaching()*.8)
add(fx,st(11)+(en(11)-st(11))*.62,pop(760));add(fx,st(12),pop(430))
add(fx,drop,boom());add(fx,drop,kaching());add(fx,st(15)+(en(15)-st(15))*.66,pop(700));add(fx,st(16)+.4,kaching())
import sys
NM='nomusic' in sys.argv
music=(mel+dr)*(0 if NM else 1);bs*=0 if NM else 1
has=os.path.exists('voice.wav')
if has:
    sr,v=wavfile.read('voice.wav');v=v/32768 if v.dtype==np.int16 else v
    v=np.interp(np.arange(n)/SR,np.arange(len(v))/sr,v)
    env=sosfilt(butter(1,6,fs=SR,output='sos'),np.abs(v));duck=1-.62*np.clip(env/.05,0,1)
    sp=np.abs(v)>.02;rms=lambda z:20*np.log10(np.sqrt(np.mean(z[sp]**2)));NM or print('voice over music dB while speaking',round(rms(v)-rms(music*.26*duck+fx*.22*(.4+.6*duck)),1))
    o=v*1.0+bs*.34*(.35+.65*duck)+music*.26*duck+fx*.22*(.4+.6*duck)
else: o=bs*.8+music*.8+fx*.6
o*=np.clip((D['dur']-np.arange(n)/SR)/.12,0,1);o=np.tanh(o*.7);o*=.9/np.abs(o).max()
wavfile.write('mix_nm.wav' if NM else 'mix.wav',SR,(np.stack([o,o],1)*32767).astype(np.int16));print('voice' if has else 'no voice',D['dur'])
