function page(X,Y,w,h,r,k,f){at(X,Y,k,r,()=>{box(-w/2,-h/2,w,h,28,'#fff');for(let q=0;q<Math.floor(w/70);q++)circ(-w/2+45+q*70,-h/2+26,11,'#0b0b0d');f()})}
function pen(X,Y,r=.6){at(X,Y,1,r,()=>{box(-13,-190,26,150,6,HI);box(-13,-214,26,30,8,B2);x.beginPath();x.moveTo(-13,-40);x.lineTo(13,-40);x.lineTo(0,0);x.fillStyle='#e6e7ec';x.fill();x.beginPath();x.moveTo(-5,-15);x.lineTo(5,-15);x.lineTo(0,0);x.fillStyle=INK;x.fill()})}
const typ=(s,k)=>s.slice(0,Math.round(s.length*cl(k)));
function dots(X,Y,n,c,k,l){const g=33;for(let r=0;r<10;r++)for(let q=0;q<10;q++){const m=(9-r)*10+q,on=m<n*k;circ(X-4.5*g+q*g,Y+r*g,13,on?c:VIO)}txt(Math.round(n*cl(k))+'%',X,Y-105,130,c,'center',k>0?1:0);txt(l[0],X,Y+365,46,TXT);txt(l[1],X,Y+418,46,TXT)}
function scene(i,t){const s=t-B[i];
if(i==0){const c=st(1)-.05,w1=W(1,'47%')-.04,w2=W(1,'59%.')-.04;const up=sl(t,c,.3);
 page(510,lerp(600,1010,up),760,520,lerp(-.03,.02,up),lerp(1,.6,up),()=>{txt('MY 2027',0,-140,64,DIM);txt('RESOLUTION',0,-65,64,DIM);line([[-310,90],[310,90]],'#c9cbd3',6);line([[-310,200],[310,200]],'#c9cbd3',6);txt('STOP',0,45,96,INK);txt('SCROLLING',0,155,92,INK);if(t>=c)cross(0,100,130,sl(t,c,.25),30)});
 if(t<c){pen(800+Math.sin(t*16)*8,760+Math.sin(t*22)*8);floor();ME(300,FL,1,t,{look:.5,arms:[[-40,50],[50,-60]]});HE(760,FL,1,t,{look:-1,mood:'smug',talk:0,arms:[[-60,-60],[40,50]]});}
 else{txt('47%',270,400,190,CORAL,'center',pop(t,w1));txt('VS',510,540,80,TXT,'center',pop(t,W(1,'versus')));txt('59%',750,400,190,HI,'center',pop(t,w2));txt('?',270,560,110,DIM,'center',pop(t,w1+.1));txt('?',750,560,110,DIM,'center',pop(t,w2+.1))}}
else if(i==1){const w=W(2,'thousand')-.4;txt(Math.round(1066*sl(t,w,.6)).toLocaleString('en-US'),510,330,190,HI,'center',t>w?1:0);txt(t>w?'PEOPLE':'IN SWEDEN',510,t>w?480:350,t>w?90:130,TXT);
 const M=['JAN','FEB','MAR','APR','MAY','JUN','JUL','AUG','SEP','OCT','NOV','DEC'],e=(en(2)-B[1]);M.forEach((m,q)=>{const on=s>.3+q*(e-.7)/12;const X=150+(q%6)*144,Y=640+Math.floor(q/6)*140;box(X-62,Y-55,124,110,20,on?HI:VIO);txt(m,X,Y,42,'#fff')});
 floor();const u=cl(s/e);for(let q=0;q<4;q++)(q==1?ME:HE)(140+q*150+u*260,FL,.78,t+q*.21,{look:1,mood:'happy',arms:[[-40+Math.sin(t*9+q)*30,50],[40-Math.sin(t*9+q)*30,50]]});src('Oscarsson, Carlbring, Andersson & Rozental 2020, PLOS ONE')}
else if(i==2){const a=W(3,'47%'),b=W(4,'59%.');fit('CALLED IT A SUCCESS',510,300,84,840,TXT);
 at(280,0,1,0,()=>dots(0,620,47,B2,sl(t,a-.1,.7),['AVOID','SOMETHING']));at(740,0,1,0,()=>{if(t>st(4)-.1)dots(0,620,59,HI,sl(t,b-.15,.7),['DO','SOMETHING'])});
 line([[90,1150],[930,1150]],FLO,6);src('Self-reported by 730 Swedish volunteers. Small but statistically significant gap',1215)}
else if(i==3){const b=W(5,'But')-.05;if(t<b){txt('A LINK',510,330,160,HI);for(const d of[-1,1]){x.save();x.translate(510+d*95,610);x.rotate(-.5);x.beginPath();x.roundRect(-140,-62,280,124,62);x.strokeStyle=d<0?HI:CORAL;x.lineWidth=36;x.stroke();x.restore()}txt('NOT PROOF',510,860,130,TXT,'center',pop(t,W(5,'not')));}
 else{txt('REWRITING IT',510,330,106,TXT);txt('COSTS $0',510,470,150,HI,'center',pop(t,W(5,'free.')-.1));page(510,740,420,330,Math.sin(t*4)*.03,pop(t,b),()=>{line([[-150,-40],[150,-40]],'#c9cbd3',10);line([[-150,30],[150,30]],'#c9cbd3',10);line([[-150,100],[40,100]],'#c9cbd3',10)});pen(620+Math.sin(t*14)*20,740)}
 floor();ME(250,FL,.95,t,{look:.7,mood:t<b?'ok':'happy',arms:t<b?[[-80,-10],[80,-10]]:[[-40,-90],[40,-90]]});HE(780,FL,.95,t,{look:-.7,mood:t<b?'smug':'ok'})}
else if(i==4){const q=t<st(7)-.05?0:1,l=6+q,A=[['STOP SCROLLING','IN BED'],['STOP STAYING','UP LATE']][q],Z=[['READ 10 PAGES','IN BED'],['LIGHTS OUT','AT 11']][q],a=q?st(7)-.05:B[4],b=W(l,'becomes')-.05,c=W(l,q?'lights':'read')-.05;
 page(510,470,780,340,-.015,q?1:1,()=>{alpha(pop(t,a+.02),()=>{txt(A[0],0,-20,70,INK);txt(A[1],0,85,70,INK)});const k=sl(t,b,.35);if(k>0){line([[-330,-20],[-330+660*k,-26]],RED,16);const k2=sl(t,b+.15,.3);if(k2>0)line([[-200,86],[-200+400*k2,80]],RED,16)}});
 const m=pop(t,b+.1);if(m>0){line([[510,665],[510,665+80*Math.min(1,m)]],HI,18);line([[470,710],[510,752],[550,710]],HI,18)}
 at(510,900,pop(t,c),.01,()=>{box(-390,-130,780,260,30,HI);txt(Z[0],0,-50,84,'#fff');txt(Z[1],0,58,84,'#fff')});
 line([[70,FL+4],[950,FL+4]],FLO,6);ME(230,FL+0,.62,t,{look:.5,mood:t>c?'happy':'ok',arms:t>c?[[-40,-100],[40,-100]]:null});HE(800,FL,.62,t,{look:-.5,mood:t>c?'ok':'smug'})}
else if(i==5){const b=W(8,'The')-.05;txt('WHICH WAY?',510,320,130,TXT);
 const post=(X,k,f)=>{x.save();x.translate(X,FL-(k<=0?0:0));x.scale(1,k);box(-14,-560,28,560,6,'#5a5c66');x.restore();if(k>0)at(X,680,k,0,f)};
 post(280,pop(t,B[5]+.1),()=>{box(-190,-150,380,300,36,CORAL);txt('NOT',0,-60,100,INK);txt('THIS WAY',0,50,66,INK);cross(0,250,44,sl(t,W(8,'not'),.3),20)});
 post(740,pop(t,b),()=>{x.beginPath();x.moveTo(-200,-130);x.lineTo(100,-130);x.lineTo(225,0);x.lineTo(100,130);x.lineTo(-200,130);x.closePath();x.fillStyle=HI;x.lineJoin='round';x.fill();txt('GO HERE',-10,-40,70,'#fff');txt('NEXT',-10,50,90,'#fff')});
 floor();ME(lerp(500,535,sl(t,b)),FL,.95,t,{look:t<b?-.9:.9,mood:t<b?'down':'happy',arms:t<b?null:[[-40,50],[70,-50]]})}
else{const w=W(9,'Write')-.05;page(510,610,780,600,Math.sin(t*2)*.008,1,()=>{txt('MY 2027',0,-180,64,DIM);txt('RESOLUTION',0,-105,64,DIM);txt(t<w?'?':'I WILL',0,40,t<w?170:130,HI);for(const y of[130,230])line([[-310,y],[310,y]],'#c9cbd3',6);if(t>w)line([[-300,195],[-300+400*cl((t-w)/2),195+Math.sin(t*20)*8]],INK,10)});
 pen(t<w?800:560+Math.min(1,(t-w)/2)*250-250+20,t<w?760+Math.sin(t*5)*8:805+Math.sin(t*20)*8,t<w?.6:1.15);floor();ME(300,FL,1,t,{look:.4,mood:'happy',arms:[[-40,-90],[50,-70]]});HE(760,FL,1,t,{look:-.6,mood:'happy',arms:[[-50,-70],[40,-90]]})}}
