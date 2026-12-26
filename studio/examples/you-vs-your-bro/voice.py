import json,numpy as np
from scipy.io import wavfile
from kokoro_onnx import Kokoro
k=Kokoro('/home/claude/tts/kokoro-v1.0.int8.onnx','/home/claude/tts/voices-v1.0.bin')
# scene, spoken, caption, gap after
L=[(0,"You and your bro. One year.","You and your bro. One year.",.12),
(0,"Whoever makes more money in twenty twenty-seven, wins.","Whoever makes more money in 2027 wins.",.35),
(1,"You've already competed over video games,","You've already competed over video games,",.06),
(1,"bench press,","bench press,",.4),
(1,"and who could get the most girls.","and who could get the most girls.",.45),
(1,"Might as well get paid for it.","Might as well get paid for it.",.4),
(2,"Go after money alone, and nobody notices when you slow down.","Go after money alone, and nobody notices when you slow down.",.45),
(2,"Your bro notices.","Your bro notices.",.3),
(2,"And he won't shut up about it.","And he won't shut up about it.",.45),
(3,"Rule one. Your nine to five doesn't count.","Rule one. Your 9-to-5 doesn't count.",.2),
(3,"Only money you make on top.","Only money you make on top.",.35),
(4,"Rule two. Every Sunday, you both send your number.","Rule two. Every Sunday, you both send your number.",.2),
(4,"Even if it's zero.","Even if it's zero.",.4),
(5,"Rule three. Share what's working.","Rule three. Share what's working.",.35),
(5,"You want to beat him, not watch him stay broke.","You want to beat him, not watch him stay broke.",.4),
(6,"The scoreboard starts at zero on January first.","The scoreboard starts at zero on January 1st.",.3),
(6,"Send this to the bro who's about to lose.","Send this to the bro who's about to lose.",.45)]
t=.05;T=[];o=[np.zeros(int(.05*24000))]
for sc,sp,cap,g in L:
    a,sr=k.create(sp,voice='am_michael',speed=1.1,lang='en-us');i=np.where(abs(a)>.01)[0];a=a[max(0,i[0]-300):i[-1]+1200]
    d=len(a)/sr;T.append(dict(sc=sc,s=round(t,3),e=round(t+d,3),cap=cap));t+=d+g;o+=[a,np.zeros(int(g*sr))]
o=np.concatenate(o);o=o/abs(o).max()*.8;wavfile.write('voice.wav',24000,(o*32767).astype(np.int16))
json.dump(dict(lines=T,dur=round(t,3)),open('t.json','w'),indent=0)
for i,l in enumerate(T):print(i,l['s'],l['e'],l['cap'])
print(t)
