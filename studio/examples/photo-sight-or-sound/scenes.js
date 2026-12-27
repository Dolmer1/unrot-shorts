const rn=q=>{const v=Math.sin(q*127.1)*43758.5;return v-Math.floor(v)};
function burst(X,Y,t0,t,R,c,n=26){const u=(t-t0)/1.5;if(u<0||u>1)return;const e=1-(1-u)**3;for(let r=0;r<2;r++)for(let q=0;q<n;q++){const a=q/n*6.283+r*.12,d=R*e*(r?.6:1),px=X+Math.cos(a)*d,py=Y+Math.sin(a)*d+70*u*u;alpha(1-u*u,()=>line([[px-Math.cos(a)*24*(1-u),py-Math.sin(a)*24*(1-u)],[px,py]],r?'#fff':c,r?6:9))}}
function sky(t,lo=0){for(let k=Math.floor((t-1.5)/.42);k<=t/.42;k++){const q=k*3.7+lo;burst(130+rn(q)*760,420+rn(q+1)*330,k*.42,t,130+rn(q+2)*110,k%3?HI:B2)}}
function town(){for(let q=0;q<11;q++){const h=90+rn(q+5)*150,X=70+q*82;box(X,FL-h,78,h+6,6,CARD);for(let r=0;r<3;r++)if(rn(q*3+r)>.45)box(X+16+rn(q+r)*26,FL-h+22+r*34,16,16,3,'#3a3d47')}}
function phone(X,Y,s,r,f){at(X,Y,s,r,()=>{box(-46,-82,92,164,18,'#fff');box(-38,-68,76,136,8,INK);if(f)f()})}
function eyeI(X,Y,k,c){at(X,Y,k,0,()=>{x.beginPath();x.moveTo(-100,0);x.quadraticCurveTo(0,-95,100,0);x.quadraticCurveTo(0,95,-100,0);x.fillStyle='#fff';x.fill();circ(0,0,36,c);circ(0,0,17,INK)})}
function earI(X,Y,k,c){at(X,Y,k,0,()=>{x.beginPath();x.moveTo(-38,24);x.bezierCurveTo(-75,-105,75,-120,62,-16);x.bezierCurveTo(56,34,18,34,14,70);x.bezierCurveTo(8,108,-46,98,-40,56);x.strokeStyle='#fff';x.lineWidth=24;x.lineCap='round';x.stroke();x.beginPath();x.arc(8,-22,26,3.4,7);x.strokeStyle=c;x.lineWidth=15;x.stroke()})}
function head(X,Y,s){at(X,Y,s,0,()=>{x.beginPath();x.arc(0,-165,120,Math.PI*1.02,-.06);x.strokeStyle='#5a5c66';x.lineWidth=16;x.stroke();box(-146,-185,38,72,14,'#5a5c66');box(108,-185,38,72,14,'#5a5c66')})}
function tri(X,Y,k,up,c){at(X,Y,k,up?0:Math.PI,()=>{x.beginPath();x.moveTo(0,-55);x.lineTo(58,45);x.lineTo(-58,45);x.closePath();x.fillStyle=c;x.lineJoin='round';x.fill()})}
function scene(i,t){const s=t-B[i];
if(i==0||i==6){const L0=i?9:0,a=W(L0,'sight')-.05,b=W(L0,'sound')-.05;sky(t+(i?.3:1.2),i);town();floor();
 if(i==0&&t<W(0,'choose')){txt('TONIGHT',510,310,170,TXT)}else if(i==0){txt('PICK ONE',510,310,150,TXT,'center',pop(t,W(0,'choose')))}else txt('KEEP WHICH?',510,310,120,TXT);
 const ca=(X,k,l,f)=>at(X,730,k,0,()=>{box(-190,-170,380,340,40,CARD);x.lineWidth=8;x.strokeStyle=HI;x.beginPath();x.roundRect(-190,-170,380,340,40);x.stroke();f();txt(l,0,115,62,TXT)});
 ca(290,pop(t,a),'SIGHT',()=>eyeI(0,-35,1.15,HI));ca(730,pop(t,b),'SOUND',()=>earI(0,-35,.95,HI));
 ME(280,FL,1,t,{look:.5,mood:'happy',arms:[[-40,50],[70,-40]]});phone(425,1010-lift(t),.75,.12);HE(770,FL,1,t,{look:-.4,mood:'ok',arms:[[-40,-90],[40,-90]]})}
else if(i==1){const b=st(2)-.05,c=W(2,'Some')-.05,n=W(2,'had')-.3;const cnt=Math.round(294*sl(t,B[1]+.1,.7));if(t<b){txt(cnt,510,320,200,HI);txt('PEOPLE, 1 MUSEUM',510,460,74,TXT)}else{txt('CAMERA',275,330,76,HI,'center',pop(t,c));txt('NO CAMERA',735,330,66,CORAL,'center',pop(t,n))}
 for(let q=0;q<3;q++){const X=200+q*310;box(X-110,560,220,260,10,'#3a3d47');box(X-92,578,184,224,4,CARD);const c=[B2,'#fff',HI][q];if(q==0){x.beginPath();x.ellipse(X,720,48,58,0,0,7);x.fillStyle=c;x.fill();box(X-20,620,40,60,6,c);box(X-36,612,72,16,6,c)}else if(q==1){circ(X,660,32,c);box(X-46,700,92,90,30,c)}else{box(X-60,640,120,16,6,c);for(const d of[-44,-8,28])box(X+d,656,18,110,3,c);box(X-66,766,132,18,4,c)}}
 floor();const w=t<b?Math.sin(t*9)*30:0,X1=t<b?lerp(120,275,sl(t,B[1],2.6)):275,X2=t<b?lerp(520,745,sl(t,B[1],2.6)):745;
 ME(X1,FL,1,t,{look:.6,mood:'happy',arms:t<b?[[-40+w,50],[40-w,50]]:[[-40,50],[66,-50]]});head(X1,FL-lift(t)+8,1);HE(X2,FL,1,t+.3,{look:-.2,mood:'ok',arms:[[-40-w,50],[40+w,50]]});head(X2,FL-lift(t+.3)+8,1);
 if(t>=b){phone(X1+158,995-lift(t),.75,.1);const f=(t-c)%.9;if(t>c&&f<.12)circ(X1+158,960-lift(t),90*(1-f/.12)+20,'#fff')}src('Field study with 294 visitors, plus three lab studies')}
else if(i==2){const a=W(3,'more')-.05,b=W(4,'less')-.05;txt('WITH A CAMERA',510,310,100,TXT);
 for(const[Y,k,ic,l,up,c]of[[570,a,eyeI,'MORE',1,HI],[900,b,earI,'LESS',0,CORAL]]){if(up||t>st(4)-.1){box(90,Y-140,840,280,40,CARD);ic(235,Y,1.1,HI);const p=pop(t,k);txt(l,570,Y-20,130,c,'center',p);txt(up?'OF WHAT THEY SAW':'OF WHAT THEY HEARD',570,Y+80,40,TXT,'center',p);tri(845,Y-20+(up?-1:1)*8*Math.sin(t*6),p*.85,up,c)}}
 line([[90,1120],[930,1120]],FLO,6);src('Barasch, Diehl, Silverman & Zauberman 2017, Psychological Science',1190);src('Compared with visitors who had no camera',1240)}
else if(i==3){txt('NEVER LOOKED',510,320,112,TXT);txt('AT THEM AGAIN',510,440,108,HI,'center',pop(t,W(5,'ever')));at(510,840,1.0,Math.sin(t*3)*.02,()=>{box(-190,-320,380,640,56,'#fff');box(-166,-280,332,550,24,INK);for(let q=0;q<12;q++){const X=-110+(q%3)*110,Y=-215+Math.floor(q/3)*112,k=pop(t,B[3]+.1+q*.06);box(X-48,Y-48,96*Math.min(1,k),96,12,[VIO,B2,HI,'#5a5c66'][(q*7)%4])}const c=sl(t,W(5,'looking'),.4);if(c>0){box(-150,-10+0,300,120,24,'#fff',cl(c));txt('0 VIEWS',0,50,58,INK,'center',cl(c))}})
 ;ME(170,FL,.72,t,{look:.8});HE(860,FL,.72,t,{look:-.8,mood:'smug'});line([[70,FL+4],[950,FL+4]],FLO,6)}
else if(i==4){const h=W(6,'Hunting')-.05,k=io((t-h-.2)/.9);if(t<W(6,'attention')-.1)txt('WHY?',510,310,170,TXT);txt('ATTENTION',510,310,140,HI,'center',pop(t,W(6,'attention')-.1));
 floor();ME(510,FL,1.15,t,{look:t<h?0:-1,mood:'ok',arms:t<h?null:[[-80,-60],[40,50]]});if(t>=h)phone(330,985-lift(t),.8,-.15);
 const lx=230,rx=790;alpha(.35+.65*(t<h?1:k),()=>eyeI(lx,610,t<h?1:1+.45*k,HI));alpha(t<h?1:1-.65*k,()=>earI(rx,610,t<h?.9:.9-.25*k,HI));txt('EYES',lx,790,60,TXT,'center',pop(t,W(6,'eyes')));txt('EARS',rx,790,60,DIM,'center',pop(t,W(6,'ears')));
 for(let q=0;q<14;q++){const a=q/14*6.28+t*1.5,cx=lerp(510,lx,t<h?0:k),cy=lerp(560,610,t<h?0:k);circ(cx+Math.cos(a)*(150),cy+Math.sin(a)*(110),10,q%2?HI:'#fff')}src("The researchers' explanation")}
else{const b=st(8)-.05,p1=W(8,'one')-.1,p2=W(8,'pocket')-.05,p3=W(8,'listen')-.05;
 if(t<b){txt('A MUSEUM,',510,320,130,TXT);txt('NOT MIDNIGHT',510,460,112,HI,'center',pop(t,W(7,'not')));sky(t);town();floor();ME(270,FL,1,t,{look:.6});HE(760,FL,1,t,{look:-.6,mood:'smug'})}
 else{if(t>p3)sky(t,3);town();floor();const st_=t<p1?0:t<p2?1:t<p3?2:3;fit(['TONIGHT','1 PHOTO','POCKET IT','LISTEN'][st_],510,320,170,860,st_==3?HI:TXT,pop(t,[b,p1,p2,p3][st_]));
  ME(510,FL,1.3,t,{look:st_==3?0:.5,mood:st_==3?'happy':'ok',arms:st_<2?[[-40,50],[80,-60]]:st_==2?[[-40,50],[20,60]]:[[-6,-40],[6,-40]]});if(st_<2)phone(735,955-lift(t)*1.3,1,.12);else if(st_==2)phone(lerp(735,620,sl(t,p2)),lerp(955,1130,sl(t,p2)),lerp(1,.5,sl(t,p2)),.12);
  const f=t-W(8,'photo.')+.1;if(f>0&&f<.14){alpha(1-f/.14,()=>{x.fillStyle='#fff';x.fillRect(-100,-100,1300,2200)})}
  if(st_==3)for(let q=0;q<3;q++)for(const d of[-1,1]){const u=(t*1.2+q/3)%1;alpha(1-u,()=>{x.beginPath();x.arc(510,1010,190+u*200,d>0?-.5:Math.PI-.5,d>0?.5:Math.PI+.5);x.strokeStyle=HI;x.lineWidth=12;x.stroke()})}}}
}
