
const x=document.getElementById('c').getContext('2d');
const INK="#16131f",CREAM="#ffffff",RED="#ff3b4e",GOLD="#ffffff",ZAP="#3d8bff",ZAP2="#ffffff",M1="#2b2d35",M2="#3a3d47",DIM="#8f8f9b",TXT="#ffffff",OUT="#0b0b0d",HI="#3d8bff",HIT="#ffffff",CARD="#17181c",FLO="#5a5c66",LIME="#3d8bff",Y2="#1f5cc0",CORAL="#e6e7ec",B2="#a9abb5",VIO="#2a2c34",V2="#17181c";
let D,L,B,CH,G;const bp=t=>(((t-G.off)/G.b)%1+1)%1,hop=t=>Math.sin(Math.PI*bp(t)),hopA=t=>t>=G.q[0]&&t<G.q[1]?.25:1,lift=t=>34*hop(t)*hopA(t),land=t=>(1-hop(t))**2*hopA(t),sway=t=>Math.sin(Math.PI*(t-G.off)/G.b);const st=i=>L[i].s,en=i=>L[i].e;
const cl=v=>Math.max(0,Math.min(1,v)),eo=v=>1-(1-cl(v))**3,io=v=>{v=cl(v);return v*v*(3-2*v)},bk=v=>{v=cl(v);if(!v)return 0;v-=1;return v*v*(2.7*v+1.7)+1};
const lerp=(a,b,k)=>a+(b-a)*k;
function box(X,Y,w,h,r,c,a=1){if(w<=0||h<=0)return;x.globalAlpha*=a;x.beginPath();x.roundRect(X,Y,w,h,Math.min(r,w/2,h/2));x.fillStyle=c;x.fill();x.globalAlpha/=a||1}
function F(s,f='Archivo Black'){x.font=`${s}px "${f}"`}
function txt(s,X,Y,z,c=TXT,al='center',sc=1,rot=0,out=0){if(sc<=0)return;x.save();x.translate(X,Y);x.rotate(rot);x.scale(sc,sc);F(z);x.textAlign=al;x.textBaseline='alphabetic';if(out){x.lineJoin='round';x.lineWidth=out;x.strokeStyle=INK;x.strokeText(s,0,z*.36)}x.fillStyle=c;x.fillText(s,0,z*.36);x.restore()}
function line(p,c,w){x.beginPath();x.moveTo(...p[0]);p.slice(1).forEach(q=>x.lineTo(...q));x.strokeStyle=c;x.lineWidth=w;x.lineCap=x.lineJoin='round';x.stroke()}
function circ(X,Y,r,c){x.beginPath();x.arc(X,Y,r,0,7);x.fillStyle=c;x.fill()}
function at(X,Y,s,r,f){if(s<=0)return;x.save();x.translate(X,Y);x.rotate(r);x.scale(s,s);f();x.restore()}
function pill(s,X,Y,z,col,k,tc=INK,rot=0){at(X,Y,k,rot,()=>{F(z);const w=x.measureText(s).width+70;box(-w/2,-z*.85,w,z*1.7,z,col);txt(s,0,0,z,tc)})}
// brain fighter. o: who, look(-1..1), mood, talk, arms:[l,r] hand offsets from shoulder, lean
function guy(X,Y,s,t,o){const you=o.who=='you',P=you?LIME:CORAL,Q=you?Y2:B2,ph=you?0:1.3;
 const bob=o.nolegs?0:-lift(t)+8,sq=o.nolegs?0:land(t)*.1;at(X,Y,s,(o.lean||0),()=>{
 // feet at y=0
 if(!o.nolegs)for(const d of[-32,32]){line([[d,-120+bob],[d,-8]],Q,15);line([[d,-7],[d+16*(o.look||0)+ (d>0?6:-6),-7]],Q,15)}
 x.translate(0,-160+bob+sq*90);x.scale(1+sq*.7,1-sq);
 const ar=o.arms||[[-48,60],[48,60]];
 ar.forEach((h,i)=>{const sx=i?84:-84;line([[sx,30],[sx+h[0]*.6+(i?14:-14),30+h[1]*.55],[sx+h[0],30+h[1]]],Q,17);circ(sx+h[0],30+h[1],15,P)});
 for(const[a,b,r]of[[-70,-20,58],[-30,-62,60],[32,-62,60],[72,-20,58],[60,36,58],[-60,36,58],[0,20,86]])circ(a,b,r,P);
 x.strokeStyle=Q;x.lineWidth=9;x.lineCap='round';for(const p of[[-88,-40,-62,-52,-52,-28],[-30,-100,-18,-76,-42,-64],[88,-40,62,-52,52,-28],[30,-100,18,-76,42,-64]]){x.beginPath();x.moveTo(p[0],p[1]);x.quadraticCurveTo(p[2],p[3],p[4],p[5]);x.stroke()}
 if(you){x.save();x.beginPath();x.rect(-125,-62,250,26);x.clip();for(const[a,b,r]of[[-70,-20,60],[-30,-62,62],[32,-62,62],[72,-20,60]])circ(a,b,r,CREAM);x.restore();line([[118,-48],[146,-62+Math.sin(t*7)*6]],CREAM,12);line([[118,-46],[150,-34+Math.sin(t*7+1)*6]],CREAM,12)}
 else{x.beginPath();x.ellipse(0,-66,92,66,0,Math.PI,0);x.fillStyle=VIO;x.fill();box(-96,-76,192,24,12,V2);line([[70,-64],[138,-58]],V2,20)}
 const m=o.mood||'ok',lk=o.look||0,bl=((t+ph)%2.9)<.1||m=='sleep'?.12:1;
 for(const d of[-34,34]){x.save();x.translate(d+lk*8,2);x.scale(1,bl*(m=='smug'?.62:1));circ(0,0,23,'#fff');circ(lk*10,m=='down'?9:0,12,INK);x.restore();
  if(m=='mad'||m=='smug'){const g=d>0?-1:1;line([[d-24+lk*8,-28-(m=='mad'?10*g:0)],[d+24+lk*8,-28+(m=='mad'?10*g:0)]],INK,9)}}
 const T=o.talk||0,mx=lk*8;
 if(T>0){x.beginPath();x.ellipse(mx,52,20,6+16*T,0,0,7);x.fillStyle=INK;x.fill()}
 else if(m=='happy'){x.beginPath();x.arc(mx,40,24,0,Math.PI);x.closePath();x.fillStyle=INK;x.fill()}
 else if(m=='down'||m=='sleep'){x.beginPath();x.arc(mx,66,18,Math.PI*1.2,Math.PI*1.8);x.strokeStyle=INK;x.lineWidth=7;x.stroke()}
 else if(m=='smug')line([[mx-14,54],[mx+20,46]],INK,8);
 else line([[mx-14,52],[mx+14,52]],INK,8);
 })}
const FL=1240,BH=46;
function floor(){line([[70,FL+4],[950,FL+4]],FLO,6)}
const shake=(t,t0,a=14)=>t>=t0?a*Math.exp(-(t-t0)*9)*Math.sin((t-t0)*70):0;
const talk=(t,i)=>t>st(i)&&t<en(i)?Math.abs(Math.sin(t*13)):0;
function heart(X,Y,z,c,k=1){at(X,Y,k,0,()=>{x.scale(z,z);x.beginPath();x.moveTo(0,.9);x.bezierCurveTo(-1.5,-.1,-.8,-1.1,0,-.4);x.bezierCurveTo(.8,-1.1,1.5,-.1,0,.9);x.fillStyle=c;x.fill()})}
function bubble(X,Y,s,k,col,tc,side,z=46){at(X,Y,k,0,()=>{F(z);const w=x.measureText(s).width+64,h=z*1.85;box(-w/2,-h/2,w,h,34,col);x.beginPath();x.moveTo(side*(w/2-70),h/2-6);x.lineTo(side*(w/2-24),h/2-6);x.lineTo(side*(w/2-20),h/2+30);x.fillStyle=col;x.fill();txt(s,0,0,z,tc)})}
function bg(){x.fillStyle='#0b0b0d';x.fillRect(0,0,1080,1920)}
// ---- timing: script.json lines -> scenes B[], captions CH[], word times WT[line]
const wgt=w=>{const d=(w.match(/\d/g)||[]).length;return (d?d*4.2+(/%/.test(w)?7:0):Math.max(3,w.length))+(/[,.?!:]$/.test(w)?2:0)};
let WT=[],NS=1;
function init(d,g){D=d;G=g;L=d.lines;NS=1+Math.max(...L.map(l=>l.sc));B=[0];for(let i=1;i<NS;i++)B.push(L.find(l=>l.sc==i).s-.15);CH=[];WT=[];
 for(const l of L){const all=l.cap.split(' ').filter(Boolean);WT.push([]);if(!all.length)continue;let ch=[],cur=[];for(const w of all){if(cur.length&&[...cur,w].join(' ').length>17){ch.push(cur);cur=[]}cur.push(w);if(/[,:.?!]$/.test(w)){ch.push(cur);cur=[]}}if(cur.length)ch.push(cur);
 const wt=ch.flat().map(wgt),tot=wt.reduce((a,b)=>a+b);let t=l.s,k=0;for(const q of ch){const ts=q.map(w=>{const r=[w,t];WT[WT.length-1].push(r);t+=wt[k++]/tot*(l.e-l.s);return r});CH.push([ts[0][1],t,ts])}}
 CH.forEach((c,i)=>c[1]=Math.min(i+1<CH.length?CH[i+1][0]:D.dur+1,c[1]+.45));CH[0][0]=0}
// start time of the word in line i that begins with s
function W(i,s){const r=WT[i].find(w=>w[0].toLowerCase().replace(/^["'“]/,'').startsWith(s.toLowerCase()));if(!r)throw Error('no word '+s+' in line '+i);return r[1]}
const pop=(t,t0,d=.24)=>bk((t-t0)/d),sl=(t,t0,d=.35)=>eo((t-t0)/d);
function src(s,Y=1305){x.save();F(30,'Inter');const sw=x.measureText(s).width;if(sw>880)F(30*880/sw,'Inter');x.textAlign='center';x.fillStyle=DIM;x.fillText(s,510,Y);x.restore()}
function cross(X,Y,r,k,w=26){const a=eo(k*2),b=eo(k*2-1);if(a>0)line([[X-r,Y-r],[X-r+2*r*a,Y-r+2*r*a]],RED,w);if(b>0)line([[X+r,Y-r],[X+r-2*r*b,Y-r+2*r*b]],RED,w)}
function alpha(a,f){x.save();x.globalAlpha*=cl(a);f();x.restore()}
function fit(s,X,Y,z,mw,c,k=1){F(z);const w=x.measureText(s).width;txt(s,X,Y,z,c,'center',k*Math.min(1,mw/w))}
const ME=(X,Y,s,t,o={})=>guy(X,Y,s,t,{who:'you',...o}),HE=(X,Y,s,t,o={})=>guy(X,Y,s,t,{who:'bro',...o});
function cap(t){for(const[a,b,ws]of CH)if(a<=t&&t<b){F(78);const sp=22,wd=ws.map(w=>x.measureText(w[0].toUpperCase()).width),tot=wd.reduce((p,q)=>p+q)+sp*(wd.length-1),s=Math.min(1,870/tot)*(a==0?1:.9+.1*bk((t-a)/.12+.01));x.save();x.translate(510,1410);x.scale(s,s);let X=-tot/2;ws.forEach((w,i)=>{const on=w[1]<=t&&(i+1>=ws.length||t<ws[i+1][1]);x.textAlign='left';x.lineJoin='round';x.lineWidth=20;x.strokeStyle=OUT;x.strokeText(w[0].toUpperCase(),X,28);x.fillStyle=on?HI:TXT;x.fillText(w[0].toUpperCase(),X,28);X+=wd[i]+sp});x.restore()}}
let ZOOM=true;
function frame(t){x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;bg();let i=0;for(let j=0;j<NS;j++)if(t>=B[j])i=j;x.save();const p=i&&ZOOM?eo((t-B[i])/.18):1;x.translate(510,900);x.scale(.94+.06*p,.94+.06*p);x.translate(-510,-900);scene(i,t);x.restore();cap(t)}
function grab(t){frame(t);return document.getElementById('c').toDataURL('image/jpeg',.95).slice(23)}
