import numpy as np,soundfile as sf,json
SR=48000;D=json.load(open('t.json'));L=D['lines'];n=int(D['dur']*SR)
v,sr=sf.read('voice.wav');v=np.interp(np.arange(n)/SR,np.arange(len(v))/sr,v)
m=np.zeros(n);bpm=96;b=60/bpm
def add(t,a):
    i=int(t*SR);j=min(n,i+len(a));
    if 0<=i<n:m[i:j]+=a[:j-i]
def tone(f,d,k,h=.25): t=np.arange(int(d*SR))/SR;return (np.sin(2*np.pi*f*t)+h*np.sin(4*np.pi*f*t))*np.exp(-t*k)*np.minimum(1,t/.004)
ch=[[220,261.6,329.6],[174.6,220,261.6],[261.6,329.6,392],[196,246.9,293.7]];r=np.random.default_rng(1)
i=0
while i*b/2<D['dur']:
    t=i*b/2;c=ch[(i//8)%4];add(t,.05*tone(c[[0,1,2,1][i%4]]*2,.5,7))
    if i%2==0: add(t,.10*tone(c[0]/2,.7,4))
    if i%4==0:
        q=np.arange(int(.18*SR))/SR;add(t,.22*np.sin(2*np.pi*(48*q+22*(1-np.exp(-q*30))/3))*np.exp(-q*18))
    if i%2==1:
        q=np.arange(int(.05*SR));z=r.normal(size=len(q));add(t,.025*np.diff(z,prepend=0)*np.exp(-q/500))
    i+=1
st=lambda k:L[k]['s']
pop=lambda f,g=.2:g*tone(f,.18,24)
for t,f in [(st(1),500),(st(1)+1.45,750),(st(2),900),*[(st(4)+.35+q*.2,520+q*60) for q in range(4)],(st(5)+.75,520),*[(st(5)+1.5+q*.62,640+q*80) for q in range(3)],(st(8)+1.05,880),(st(8)+1.17,1175),*[(st(10)+.35+q*.42,660+q*110) for q in range(3)],(st(11)+1.15,780)]: add(t,pop(f))
q=np.arange(int(.12*SR))/SR;add(st(11)-.2+.8,.35*np.sin(2*np.pi*95*q)*np.exp(-q*30))
e=L[12]['e']
for k in range(3): add(e+.1+k*.4,.12*tone(1200,.06,60))
m*=np.minimum(1,(D['dur']-np.arange(n)/SR)/.15).clip(0,1)
sf.write('mix.wav',np.stack([v+m*.55]*2,1)*.7,SR)
