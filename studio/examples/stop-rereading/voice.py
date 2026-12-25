import json,numpy as np,soundfile as sf
from kokoro_onnx import Kokoro
k=Kokoro('/home/claude/tts/kokoro-v1.0.int8.onnx','/home/claude/tts/voices-v1.0.bin')
# (scene, spoken, caption, gap after)
L=[
(1,"Before you reread that page, look at this:","Before you reread that page, look at this:",.12),
(1,"forty percent remembered, versus sixty-one.","40% remembered versus 61%.",.10),
(1,"Why?","Why?",.35),
(2,"Researchers gave two groups the same page.","Researchers gave two groups the same page.",.18),
(2,"One studied it four times.","One studied it four times.",.18),
(2,"The other studied it once, then wrote down what they remembered, three times.","The other studied it once, then wrote down what they remembered, three times.",.35),
(3,"Five minutes later, the rereaders were ahead.","Five minutes later, the rereaders were ahead.",.4),
(4,"But a week later, they remembered forty percent.","But a week later, they remembered 40%.",.2),
(4,"The other group? Sixty-one.","The other group? 61%.",.45),
(5,"Rereading feels like learning, because the words look familiar.","Rereading feels like learning, because the words look familiar.",.2),
(5,"Pulling them out of your own head is what makes them stick.","Pulling them out of your own head is what makes them stick.",.4),
(6,"So close the page, and say what you just learned out loud.","So close the page, and say what you just learned out loud.",.4),
(7,"Try it now. What were the two numbers?","Try it now. What were the two numbers?",1.3),
(7,"If you're not sure, watch again.","If you're not sure, watch again.",.25)]
out=[];t=0.05;T=[]
out.append(np.zeros(int(.05*24000)))
for sc,sp,cap,gap in L:
    a,sr=k.create(sp,voice='af_heart',speed=1.1,lang='en-us')
    i=np.where(abs(a)>.01)[0]; a=a[max(0,i[0]-400):i[-1]+1200]
    d=len(a)/sr; T.append(dict(sc=sc,s=t,e=t+d,cap=cap)); t+=d+gap
    out+= [a,np.zeros(int(gap*sr))]
sf.write('voice.wav',np.concatenate(out),24000)
json.dump(dict(lines=T,dur=t),open('t.json','w'),indent=0)
for x in T: print(x['sc'],round(x['s'],2),round(x['e'],2),x['cap'])
print(t)
