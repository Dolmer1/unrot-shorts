ZOOM=false; // the ring must not move or change by one pixel while people stare
let RG=null;const RX=510,RY=830;
function ring(){if(!RG){RG=document.createElement('canvas');RG.width=1080;RG.height=1920;const g=RG.getContext('2d');g.filter='blur(34px)';g.beginPath();g.arc(RX,RY,350,0,7);g.strokeStyle='#3d8bff';g.globalAlpha=.62;g.lineWidth=64;g.stroke()}x.drawImage(RG,0,0)}
function dot(n){circ(RX,RY,38,'#fff');if(n!=null)txt(String(n),RX,RY,46,INK)}
function eye(X,Y,s,dx,dy){at(X,Y,s,0,()=>{x.save();x.beginPath();x.moveTo(-250,0);x.quadraticCurveTo(0,-230,250,0);x.quadraticCurveTo(0,230,-250,0);x.closePath();x.fillStyle='#fff';x.fill();x.clip();circ(dx,dy,96,HI);circ(dx,dy,70,Y2);circ(dx,dy,46,INK);circ(dx+26,dy-26,16,'#fff');x.restore()})}
function scene(i,t){const s=t-B[i];
if(i<2){ring();const go=st(2),end=st(5)-.15,N=10;const n=t<go?null:Math.max(1,Math.ceil(N*(1-(t-go)/(end-go))));dot(n);
 if(i==0){txt("DON'T MOVE",510,250,96,TXT);txt('YOUR EYES',510,355,96,HI)}}
else if(i==2){ring();dot();const b=st(6)-.05;if(t<b){txt('LOOK AT',510,250,96,TXT);txt('THE RING',510,355,96,HI);line([[600,800],[760,720]],'#fff',14);line([[712,712],[766,717],[742,768]],'#fff',14)}else{txt("IT'S BACK",510,250,110,HI,'center',pop(t,b));txt('(IT NEVER LEFT)',510,360,62,TXT,'center',pop(t,W(6,'never')-.1))}}
else if(i==3){txt('TROXLER',510,320,150,TXT,'center',pop(t,W(7,'Troxler')-.1));txt('FADING',510,470,150,HI,'center',pop(t,W(7,'fading')-.1));const w=W(7,'1804')-.05;
 const f=.5+.5*Math.cos(s*2.2);x.save();x.translate(510,840);x.scale(.42,.42);x.translate(-RX,-RY);x.globalAlpha=f;ring();x.globalAlpha=1;circ(RX,RY,34,'#fff');x.restore();
 floor();ME(210,FL,1,t,{look:.9,mood:'ok',arms:[[-40,50],[60,-70]]});HE(815,FL,1,t,{look:-.9,arms:[[-60,-70],[40,50]]});if(t>w)pill('SINCE 1804',510,595,60,HI,pop(t,w),'#fff')}
else if(i==4){const a=W(8,'adapts')-.05,b=st(9)-.05,m=t>b,j=m?[Math.sin(t*31)*22+Math.sin(t*17)*16,Math.sin(t*23)*14]:[0,0];
 txt(m?'EYE MOVES':'EYE STILL',510,320,120,TXT);txt(m?'PICTURE BACK':'PICTURE FADES',510,440,94,HI,'center',m?pop(t,W(9,'bring')-.05):pop(t,a));
 eye(510,690,1.15,...j);if(m)for(const d of[-1,1]){const u=Math.sin(t*20)*6;line([[510+d*330+u,640],[510+d*370+u,690],[510+d*330+u,740]],DIM,12)}
 box(110,900,800,300,36,CARD);txt('SIGNAL',160,945,40,DIM,'left');const p=[];for(let q=0;q<=120;q++){const T=t-(120-q)/60,X=150+q*6;let A=T<B[4]?1:T<a?1:T<b?Math.exp(-(T-a)*2.2):cl((T-b)/.6);p.push([X,1080-A*(56*Math.abs(Math.sin(T*9))+18*Math.sin(T*23))+40])}line(p,HI,10);
 src('Costela et al. 2013, PeerJ; Alexander et al. 2021, Scientific Reports',1250)}
else{ring();const b=st(11)-.05;circ(RX,RY,38,'#fff');txt('TRY AGAIN',510,250,110,TXT);txt(t<b?'COUNT THE SECONDS':'YOUR NUMBER?',510,360,t<b?68:84,HI,'center',t<b?pop(t,W(10,'count')-.05):pop(t,b))}}
