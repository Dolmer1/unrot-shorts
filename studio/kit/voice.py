# makes voice.wav and t.json from script.json (run inside the Short's folder)
import json,numpy as np,os
from scipy.io import wavfile
from kokoro_onnx import Kokoro
T_=os.environ.get('TTS','/home/claude/tts');k=Kokoro(T_+'/kokoro-v1.0.int8.onnx',T_+'/voices-v1.0.bin')
S=json.load(open('script.json'));t=.05;T=[];o=[np.zeros(int(.05*24000))]
for l in S['lines']:
    sp=l['say'];cap=l.get('cap',sp);g=l.get('gap',.3)
    a,sr=k.create(sp,voice='am_michael',speed=l.get('speed',S.get('speed',1.08)),lang='en-us')
    i=np.where(abs(a)>.01)[0];a=a[max(0,i[0]-300):i[-1]+1200];d=len(a)/sr
    T.append(dict(sc=l['sc'],s=round(t,3),e=round(t+d,3),cap=cap));t+=d+g;o+=[a,np.zeros(int(g*sr))]
o=np.concatenate(o);o=o/abs(o).max()*.8;wavfile.write('voice.wav',24000,(o*32767).astype(np.int16))
json.dump(dict(lines=T,dur=round(t,3)),open('t.json','w'),indent=0)
for i,l in enumerate(T):print(i,l['s'],l['e'],l['cap'])
print('duration',round(t,2),'words',sum(len(l['say'].split()) for l in S['lines']))
