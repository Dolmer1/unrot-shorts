const DAYS=['MON','TUE','WED','THU','FRI','SAT','SUN'],FULL=['MONDAY','TUESDAY','WEDNESDAY','THURSDAY','FRIDAY','SATURDAY','SUNDAY'];
function cal(X,Y,s,t,spin){at(X,Y,s,Math.sin(t*3)*.02,()=>{box(-290,-190,580,420,44,'#fff');box(-290,-190,580,110,44,HI);box(-290,-120,580,40,0,HI);for(const d of[-150,150]){box(d-14,-230,28,80,14,VIO)}txt('TODAY IS',0,-134,54,'#fff');
 const f=(t*spin)%1,i=Math.floor(t*spin)%7;x.save();x.beginPath();x.rect(-290,-78,580,300);x.clip();for(const q of[0,1]){fit(FULL[(i+q)%7],0,75+(q-eo(f*1.6))*260,112,510,INK)}x.restore()})}
// blank calendar page with a ring that empties while the viewer thinks
function think(X,Y,s,t,left){at(X,Y,s,Math.sin(t*3)*.02,()=>{box(-290,-190,580,420,44,'#fff');box(-290,-190,580,110,44,HI);box(-290,-120,580,40,0,HI);for(const d of[-150,150])box(d-14,-230,28,80,14,VIO);txt('TODAY IS',0,-134,54,'#fff');
 const k=cl(left);x.beginPath();x.arc(0,75,112,0,7);x.strokeStyle='#e6e7ec';x.lineWidth=24;x.stroke();if(k>0){x.beginPath();x.arc(0,75,112,-1.5708,-1.5708+6.2832*k);x.strokeStyle=HI;x.lineWidth=24;x.lineCap='round';x.stroke()}txt('?',0,75,130,INK)})}
function strip(Y,k,f){DAYS.forEach((d,i)=>{const X=102+i*136;at(X,Y,pop(k[0],k[1]+i*.05),0,()=>f(d,i))})}
function scene(i,t){const s=t-B[i];
if(i==0){txt('WHAT DAY',510,330,150,TXT,'center',1+.02*hop(t));txt('IS IT?',510,480,150,HI,'center',1+.02*hop(t));const th=en(1)+.05;if(t<th)cal(510,795,.92,t,5);else think(510,795,.92,t,1-(t-th)/3.3);floor();
 const no=t>st(1);ME(250,FL,1.05,t,{look:Math.sin(t*5),mood:'ok',arms:[[-30,-90],[60,-60]]});HE(780,FL,1.05,t,{look:no?-1:-.4,mood:no?'smug':'ok',arms:no?[[-90,-70+Math.sin(t*20)*20],[40,50]]:null});if(no&&t<th)bubble(760,880,'no phones!',pop(t,st(1)),CORAL,INK,1,42)}
else if(i==1){const a=st(3)-.05;
 if(t<a){txt("YOU'RE NOT",510,340,120,TXT,'center',pop(t,B[1],.2));txt('ALONE',510,480,170,HI,'center',pop(t,W(2,'alone')-.1));floor();for(let q=0;q<5;q++){const k=pop(t,B[1]+.2+q*.18);if(k>0)(q==2?ME:HE)(110+q*200,FL+(1-k)*300,q==2?1.15:.8,t,{look:q<2?1:q>2?-1:0,mood:q==2?'ok':'down',arms:[[-40,-70],[40,q==2?50:-70]]})}}
 else{const n=Math.round(1115*sl(t,W(3,'over'),.7));txt(n.toLocaleString('en-US'),510,340,200,HI,'center',t>W(3,'over')?1:0);txt('PEOPLE ASKED',510,490,80,TXT,'center',pop(t,W(3,'over')+.15));if(t<W(3,'over'))txt('RESEARCHERS ASKED',510,380,76,TXT,'center',pop(t,a));
  for(let r=0;r<11;r++)for(let c=0;c<17;c++){const q=r*17+c,k=pop(t,a+.2+q*.006);if(k>0){const on=t>W(3,'day')&&((q*37)%11)<5;at(94+c*52,640+r*50,k,0,()=>{circ(0,-9,9,on?HI:'#5a5c66');box(-12,3,24,20,9,on?HI:'#5a5c66')})}}
  at(510,1220,1,0,()=>bubble(0,0,'Which day does it feel like?',pop(t,W(3,'what')),'#fff',INK,1,44))}}
else if(i==2){txt('WRONG DAY',510,320,130,TXT,'center',1);const w1=W(4,'38%'),w2=W(5,'52%.'),k1=sl(t,w1-.1,.5),k2=sl(t,w2-.1,.6);line([[90,1100],[930,1100]],FLO,6);
 const bar=(X,v,k,c,l1,l2,sh)=>{const h=v*11*k;box(X-130,1097-h,260,h,18,c);if(k>0)txt(Math.round(v*k)+'%',X,1097-h-70,130,c);if(sh>0){txt(l1,X,1150,50,TXT,'center',sh);txt(l2,X,1205,50,TXT,'center',sh)}};
 bar(290,38,k1,B2,'NORMAL','WEEK',pop(t,B[2]+.2));bar(730,52,k2,HI,'HOLIDAY','WEEK',pop(t,st(5)));
 if(t<w1)txt('?',290,960,200,B2,'center',pop(t,B[2]+.4));if(t<w2&&t>st(5))txt('?',730,960,200,HI,'center',pop(t,st(5)+.1));
 src('Ellis, Wiseman & Jenkins 2015. Volunteer survey around a May bank holiday')}
else if(i==3){const b=W(6,'one')-.05,k=io((t-b)/.45);txt('ONE DAY',510,320,140,TXT,'center',1);txt('BEHIND',510,460,170,HI,'center',pop(t,b));
 const YY=780;DAYS.forEach((d,q)=>{const X=102+((q+1)%7)*136,on=q==0||q==6;box(X-60,YY-60,120,120,24,on?(q==0?'#fff':HI):VIO);txt(d,X,YY,40,q==0?INK:'#fff')});
 const xs=238;line([[xs,900],[xs,960]],'#fff',10);txt('REAL DAY',xs+20,1000,44,TXT);
 const X=lerp(238,102,k);line([[X,660],[X,610]],HI,10);txt('FEELS LIKE',Math.max(X,210),570,44,HI);
 floor();ME(lerp(660,560,k),FL,1.0,t,{look:-1,mood:t>b?'down':'ok',arms:[[-70,-60],[40,50]]});HE(845,FL,.8,t,{look:-1,mood:'smug'})}
else if(i==4){const a=st(8)-.05,fall=W(8,'fall')-.1;txt(t<a?'YOUR INNER':'NO ROUTINE',510,310,110,TXT,'center',1);txt(t<a?'CALENDAR':'NO LABELS',510,430,120,HI,'center',t<a?1:pop(t,W(8,'labels')));
 DAYS.forEach((d,q)=>{const X=102+q*136,wk=q<5,kw=pop(t,W(7,wk?'work':'weekends')-.05+(wk?q:q-5)*.05);const gone=sl(t,W(8,'routine'),.3);
  box(X-60,560,120,330,24,CARD);alpha(1-gone,()=>{if(kw>0){box(X-60,890-330*Math.min(1,kw),120,330*Math.min(1,kw),24,wk?B2:HI);if(kw>.9){x.save();x.translate(X,725);x.rotate(-Math.PI/2);txt(wk?'WORK':'WEEKEND',0,0,54,wk?INK:'#fff');x.restore()}}});
  const u=Math.max(0,t-fall-q*.07),y=950+1500*u*u*.5,fy=Math.min(y,FL-32-(q%3)*6),hit=y>=FL-40;x.save();x.translate(X+(hit?((q*31)%9-4)*5:0),fy);x.rotate(u>0?Math.min(u*2,.35+((q*7)%5)*.12)*(q%2?1:-1):0);box(-58,-32,116,64,14,'#fff');txt(d,0,0,42,INK);x.restore()});floor();
 src('Explanation suggested by the researchers')}
else if(i==5){const m=W(10,'Movie')-.05,w=W(10,'Walk')-.05;txt('ONE DAY,',510,320,140,TXT,'center',1);txt('ONE THING',510,460,140,HI,'center',pop(t,W(9,'its')));
 const card=(X,k,h,c,f)=>at(X,770,k,(1-k)*.2,()=>{box(-200,-200,400,420,40,'#fff');box(-200,-200,400,100,40,c);box(-200,-140,400,40,0,c);fit(h,0,-148,58,350,c==HI?'#fff':INK);f()});
 if(t<m)DAYS.forEach((d,q)=>{const k=pop(t,B[5]+.3+q*.12),Y=q<4?680:850,X=q<4?174+q*224:286+(q-4)*224;at(X,Y,k,0,()=>{box(-96,-70,192,140,26,q==0||q==2?HI:VIO);txt(d,0,-26,46,'#fff');txt('?',0,32,56,'#fff')})});
 card(285,pop(t,m),'MONDAY',HI,()=>{box(-120,-30,240,160,18,INK);for(let q=0;q<5;q++){box(-108+q*48,-20,26,18,4,'#fff');box(-108+q*48,102,26,18,4,'#fff')}x.beginPath();x.moveTo(-26,14);x.lineTo(40,50);x.lineTo(-26,86);x.fillStyle='#fff';x.fill();txt('MOVIE',0,178,50,INK)});
 card(735,pop(t,w),'WEDNESDAY',CORAL,()=>{const p=Math.sin(t*9)*10;for(const[dx,dy]of[[-60,40+p],[50,20-p]]){x.save();x.translate(dx,dy);x.rotate(.15);x.beginPath();x.ellipse(0,0,32,50,0,0,7);x.fillStyle=HI;x.fill();x.beginPath();x.ellipse(2,68,24,24,0,0,7);x.fill();x.restore()}txt('WALK',0,178,50,INK)});
 floor();ME(510,FL,.95,t,{look:t>w?1:t>m?-1:0,mood:'happy',arms:t>m?[[-40,-100],[40,-100]]:null})}
else{txt('WHAT DAY',510,330,150,TXT,'center',1+.02*hop(t));txt('IS IT?',510,480,150,HI,'center',1+.02*hop(t));cal(510,795,.92,t,5);floor();const c=W(12,'Then');ME(165,FL,1.05,t,{look:.6,mood:'happy',arms:[[-30,-90],[60,-60]]});HE(850,FL,1.05,t,{look:-.6,mood:'happy',arms:[[-50,-90],[40,50]]});
 if(t>st(12)-.05&&t<D.dur-.12){pill(t<c?'1. ANSWER':'2. CHECK',510,1110,60,HI,pop(t,t<c?st(12):c),'#fff')}}}
