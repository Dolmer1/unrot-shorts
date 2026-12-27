ZOOM=false; // nothing but the blue pattern may move while people stare
const CX=510,CY=830,TG=[[-299,-172],[299,-172],[0,345]];
// after Bonneh et al. 2014: rotating grid of crosses, about one turn in 2.7 s, clear zones round the dots
function mask(t,R=520){const a=t*2*Math.PI*.37,c=Math.cos(a),s=Math.sin(a),g=98,h=27;x.save();x.beginPath();x.rect(CX-R,CY-R,2*R,2*R);x.clip();
 for(let i=-6;i<=6;i++)for(let j=-6;j<=6;j++){const u=i*g,v=j*g,X=u*c-v*s,Y=u*s+v*c;
  // crosses fade smoothly near the dots and at the rim, so nothing flickers there
  const near=Math.min(Math.hypot(X,Y),...TG.map(p=>Math.hypot(X-p[0],Y-p[1]))),k=cl((near-52)/34)*cl((R-Math.hypot(X,Y))/50);if(k<=0)continue;
  alpha(k,()=>{line([[CX+X-h*c,CY+Y-h*s],[CX+X+h*c,CY+Y+h*s]],HI,11);line([[CX+X+h*s,CY+Y-h*c],[CX+X-h*s,CY+Y+h*c]],HI,11)})}x.restore()}
function mid(){circ(CX,CY,15,'#fff')}
function dots(k=[1,1,1]){TG.forEach((p,i)=>alpha(k[i],()=>circ(CX+p[0],CY+p[1],16,'#fff')))}
function scene(i,t){const s=t-B[i];
if(i<2){mask(t);dots();mid();txt('EYES ON THE',510,175,76,TXT);txt('MIDDLE DOT',510,265,88,HI)}
else if(i==2){const n=W(5,'They')-.05;alpha(1-(t-B[2])/.25,()=>mask(B[2]));dots();mid();TG.forEach((p,q)=>{const k=pop(t,B[2]+.25+q*.12);x.beginPath();x.arc(CX+p[0],CY+p[1],46*k,0,7);x.strokeStyle=HI;x.lineWidth=10;if(k>0)x.stroke()});txt(t<n?'LOOK AT THEM':'THEY NEVER LEFT',510,230,t<n?100:86,t<n?TXT:HI,'center',t<n?1:pop(t,n))}
else if(i==3){const y=W(6,'2001')-.1;fit('MOTION-INDUCED',510,300,110,860,TXT);txt('BLINDNESS',510,430,132,HI,'center',pop(t,W(6,'blindness')-.1));
 x.save();x.translate(510,790);x.scale(.5,.5);x.translate(-CX,-CY);mask(t);dots([0,1,2].map(q=>.5+.5*Math.sin(t*1.9+q*2.1)));mid();x.restore();
 floor();ME(140,FL,.8,t,{look:.9});HE(885,FL,.8,t,{look:-.9});if(t>y)pill('NATURE, 2001',510,1120,52,HI,pop(t,y),'#fff')}
else if(i==4){const a=W(7,'One')-.05,c=W(7,'compete')-.05,l=W(7,'lose')-.1;if(t<a){txt('WHY?',510,380,230,TXT);txt('STILL DEBATED',510,560,96,HI,'center',pop(t,W(7,'debate')));floor();ME(290,FL,1.15,t,{look:.6,arms:[[-40,50],[30,-60]]});HE(740,FL,1.15,t,{look:-.6,arms:[[-30,-60],[40,50]]})}
 else{txt('ONE IDEA',510,310,130,TXT);const k=sl(t,l,.5),bx=(X,w,h,col,lab,f)=>{box(X-w/2,700-h/2,w,h,40,CARD);x.lineWidth=8;x.strokeStyle=col;x.beginPath();x.roundRect(X-w/2,700-h/2,w,h,40);x.stroke();f();txt(lab,X,700+h/2+48,46,TXT)};
  const w1=lerp(390,560,k),w2=lerp(390,220,k),j=t>c&&t<l?Math.sin(t*30)*7:0,X1=80+w1/2+j,X2=940-w2/2+j;
  bx(X1,w1,390,HI,'MOVEMENT',()=>{x.save();x.beginPath();x.roundRect(X1-w1/2+8,513,w1-16,374,34);x.clip();for(let q=-3;q<=3;q++)for(let r=-2;r<=2;r++){const an=t*2.3,X=q*92,Y=r*92,A=X*Math.cos(an)-Y*Math.sin(an),Bq=X*Math.sin(an)+Y*Math.cos(an);for(const d of[0,Math.PI/2])line([[X1+A-26*Math.cos(an+d),700+Bq-26*Math.sin(an+d)],[X1+A+26*Math.cos(an+d),700+Bq+26*Math.sin(an+d)]],HI,11)}x.restore()});
  bx(X2,w2,390,CORAL,'DOTS',()=>alpha(1-k*.85,()=>[[0,-90],[-50,60],[50,60]].forEach(p=>circ(X2+p[0],700+p[1],26,'#fff'))));
  floor();ME(290,FL,.8,t,{look:.5,mood:k>.5?'happy':'mad'});HE(780,FL,.8,t,{look:-.5,mood:k>.5?'down':'mad'})}src("Bonneh, Cooperman & Sagi 2001; Bonneh et al. 2014, PLOS ONE")}
else{mask(t);dots();mid();const b=st(9)-.05;txt(t<b?'EYES ON THE':'HOW MANY',510,175,76,TXT);txt(t<b?'MIDDLE DOT':'DID YOU LOSE?',510,265,t<b?88:84,HI)}}
