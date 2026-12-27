# music + effects + mix from script.json, t.json and voice.wav -> mix.wav, beat.json (run inside the Short's folder)
# script.json "music": bpm, key (semitones from A minor), prog (0-3), style calm|drive|still, seed, still [from line, to line], drop (line)
# script.json "cues": [line, word or seconds after the line starts, sound, volume]
import numpy as np,json
from scipy.io import wavfile
from scipy.signal import butter,sosfilt
SR=48000;S=json.load(open('script.json'));D=json.load(open('t.json'));L=D['lines'];n=int(D['dur']*SR);M=S['music']
r=np.random.default_rng(M.get('seed',3));mel=np.zeros(n);dr=np.zeros(n);fx=np.zeros(n);bs=np.zeros(n)
def add(m,t,a):
    i=int(t*SR);k=max(0,-i);i=max(0,i);j=min(n,i+len(a)-k)
    if j>i:m[i:j]+=a[k:k+j-i]
T=lambda d:np.arange(int(d*SR))/SR
hz=lambda m:440*2**((m-69)/12)
bp=lambda a,lo,hi:sosfilt(butter(2,[lo,hi],'band',fs=SR,output='sos'),a)
lp=lambda a,f:sosfilt(butter(2,f,fs=SR,output='sos'),a)
saw=lambda f,q:sum(np.sin(2*np.pi*f*h*q)/h for h in range(1,14))
def kick(): q=T(.3);return np.tanh(2.2*np.sin(2*np.pi*(50*q+(1-np.exp(-q*45))*2.6))*np.exp(-q*10))
def clap(): q=T(.22);z=bp(r.normal(size=len(q)),900,5200);return z*.6*(np.exp(-q*24)+sum((q>o)*np.exp(-(q-o)*160*(q>o)) for o in(0,.011,.022)))
def tom(m,d=.26): q=T(d);f=hz(m);return np.sin(2*np.pi*(f*q+f*.018*(1-np.exp(-q*30))))*np.exp(-q*14)*np.minimum(1,q/.002)
def wood(f=950): q=T(.07);return (np.sin(2*np.pi*f*q)+.6*np.sin(2*np.pi*f*1.47*q))*np.exp(-q*60)
def shk(): q=T(.06);return bp(r.normal(size=len(q)),5000,14000)*np.sin(np.pi*q/.06)**1.5
def sub(m,d): q=T(d);f=hz(m);return np.tanh(2.4*np.sin(2*np.pi*(f*q+.35*(1-np.exp(-q*35))))+.4*np.sin(4*np.pi*f*q))*np.minimum(1,q/.004)*np.minimum(1,(d-q)/.03)*np.exp(-q*2.2)
def pad(m,d): q=T(d);f=hz(m);return lp(saw(f*.995,q)+saw(f*1.005,q)+saw(f*.5,q)*.6,1000)*np.minimum(1,q/.08)*np.minimum(1,(d-q)/.12)
def pluck(m,d=.5): q=T(d);f=hz(m);return (np.sin(2*np.pi*f*q)+.5*np.sin(4*np.pi*f*q)*np.exp(-q*9)+.22*np.sin(8*np.pi*f*q)*np.exp(-q*22))*np.exp(-q*7)*np.minimum(1,q/.003)*np.minimum(1,(d-q)/.03)
def horn(m,d): q=T(d);f=hz(m);x=saw(f*.996,q)+saw(f*1.004,q);e=np.exp(-q*9);return (x*e+lp(x,900)*(1-e))*np.minimum(1,q/.008)*np.exp(-q*2.2)*np.minimum(1,(d-q)/.04)
# effects
def whoosh(d=.28): z=T(d);return bp(r.normal(size=len(z)),500,4000)*np.sin(np.pi*z/d)**2*.35
def pop(f=600): q=T(.14);return np.sin(2*np.pi*(f*q+f*.6*q*q*3))*np.exp(-q*26)*.4
def boom(): q=T(.9);return np.sin(2*np.pi*(38*q+(1-np.exp(-q*22))*3))*np.exp(-q*5)*.9
def buzz(): q=T(.3);return np.sign(np.sin(2*np.pi*150*q))*.16*np.minimum(1,(.3-q)/.03)
def ding(): q=T(1.1);return sum(np.sin(2*np.pi*f*q)*np.exp(-q*k) for f,k in((1318,4),(2637,6),(3951,9)))*.2
def tick(): return wood(1800)*.3
def click(): q=T(.09);z=bp(r.normal(size=len(q)),1500,9000);return z*(np.exp(-q*120)+(q>.045)*np.exp(-(q-.045)*140*(q>.045)))*.6
def bell(): # school bell
    q=T(1.3);return sum(np.sin(2*np.pi*f*q)*a for f,a in((1100,1),(1730,.7),(2590,.5),(3480,.3)))*(.55+.45*np.sign(np.sin(2*np.pi*17*q)))*np.exp(-q*1.6)*np.minimum(1,(1.3-q)/.2)*.17
def firework():
    q=T(1.5);z=r.normal(size=len(q));a=lp(z,260)*np.exp(-q*6)*2.6;c=bp(z,2500,9000)*(r.random(len(q))>.9985).astype(float)
    c=np.convolve(c,np.exp(-np.arange(400)/70),'same')*np.exp(-q*2)*np.clip((q-.12)*8,0,1);return a+c*1.5
def scribble(d=.5): q=T(d);return bp(r.normal(size=len(q)),1800,6000)*(.5+.5*np.sin(2*np.pi*11*q))*np.minimum(1,(d-q)/.05)*.14
FX={k:globals()[k] for k in('whoosh','pop','boom','buzz','ding','tick','click','bell','firework','scribble')}
FX.update(pop2=lambda:pop(760),pop3=lambda:pop(900),low=lambda:pop(430))
b=60/M['bpm'];bar=4*b;s16=b/4;key=M.get('key',0);sty=M.get('style','calm')
drop=L[M['drop']]['s']-.05 if 'drop' in M else 0
off=(drop%bar)-bar
sq=(L[M['still'][0]]['s']-.1,L[M['still'][1]]['e']+M['still'][2]) if 'still' in M else (-9,-9)
json.dump(dict(off=off,b=b,q=sq),open('beat.json','w'))
P=[([57,60,64],33),([53,57,60],29),([55,59,62],31),([57,60,64],33)],[([57,60,64],33),([52,55,59],28),([53,57,60],29),([55,59,62],31)],[([53,57,60],29),([55,59,62],31),([57,60,64],33),([57,60,64],33)],[([50,57,65],26),([57,60,64],33),([53,57,60],29),([52,56,59],28)]
P=P[M.get('prog',0)];SC=[69,72,74,76,79,81]
mr=np.random.default_rng(M.get('seed',3)+50);HN={int(k):int(mr.choice(SC)) for k in sorted(mr.choice(np.arange(0,32),11,replace=False))}
TM={2:50,5:50,7:55,9:50,11:57,14:53,15:50};k=0
while off+k*s16<D['dur']:
    s=k%16;br=k//16;t=off+k*s16+(s16*.1 if k%2 else 0);ch,ba=P[br%4];q=sq[0]<=t<sq[1];full=sty=='drive' and t>=drop-.01;v=1 if full else .7
    if s==0:[add(mel,t,(.016 if q else .024)*pad(m+key,bar)) for m in ch]
    if q:
        if s%8==0:add(bs,t,.3*sub(ba+key,s16*3))
    else:
        if s%4==0 and (sty=='drive' or s%8==0):add(bs,t,v*kick())
        if s in(3,10):add(bs,t,.4*v*kick())
        if s%4==0:add(bs,t+.03,.6*v*sub(ba+key+(12 if s==12 and br%2 else 0),s16*2.4))
        if s in(6,14):add(bs,t,.4*v*sub(ba+key+12,s16*1.3))
        if s in TM:add(dr,t,(.28 if full else .15)*tom(TM[s]+key))
        if s in(4,12):add(dr,t,(.34 if full else .18)*clap())
        if s in(3,7,11,14):add(dr,t,.09*wood(950 if s%2 else 1240))
        add(dr,t,(.15 if s%4==2 else .08)*shk())
        h=HN.get(k%32)
        if h:add(mel,t,.13*pluck(h+key-(0 if full else 12)));full and add(mel,t,.045*horn(h+key-12,.25))
    k+=1
sc=-1
for i,l in enumerate(L):
    if l['sc']!=sc and i:add(fx,l['s']-.25,whoosh())
    sc=l['sc']
import re
def wt(i,w):
    if not isinstance(w,str):return L[i]['s']+w
    ws=L[i]['cap'].split(' ');g=lambda w:(lambda d:(d*4.2+(7 if '%' in w else 0) if d else max(3,len(w)))+(2 if w[-1] in ',.?!:' else 0))(len(re.findall(r'\d',w)))
    a=0;tot=sum(map(g,ws))
    for z in ws:
        if z.lower().lstrip('"\'“').startswith(w.lower()):return L[i]['s']+a/tot*(L[i]['e']-L[i]['s'])
        a+=g(z)
    raise SystemExit(f'no word {w} in line {i}')
for c in S.get('cues',[]):add(fx,wt(c[0],c[1]),FX[c[2]]()*(c[3] if len(c)>3 else 1))
sr,vo=wavfile.read('voice.wav');vo=vo/32768;vo=np.interp(np.arange(n)/SR,np.arange(len(vo))/sr,vo)
env=sosfilt(butter(1,6,fs=SR,output='sos'),np.abs(vo));duck=1-.62*np.clip(env/.05,0,1);sp=np.abs(vo)>.02
rest=bs*(.15 if sty=='drive' else .22)*(.35+.65*duck)+(mel+dr)*.22*duck+fx*.22*(.4+.6*duck);db=lambda z:20*np.log10(np.sqrt(np.mean(z[sp]**2)))
hp=lambda z:sosfilt(butter(2,150,"high",fs=SR,output="sos"),z)
print("voice over the rest while speaking, dB:",round(db(vo)-db(rest),1),"above 150 Hz:",round(db(hp(vo))-db(hp(rest)),1))
o=vo+rest;o*=np.clip((D['dur']-np.arange(n)/SR)/.12,0,1);o=np.tanh(o*.7);o*=.9/np.abs(o).max()
wavfile.write('mix.wav',SR,(np.stack([o,o],1)*32767).astype(np.int16))
