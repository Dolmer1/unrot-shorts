import json,math,sys,subprocess,os
import cairocffi as c
W,H,F=1080,1920,30
D=json.load(open('t.json')); L=D['lines']; DUR=D['dur']; N=int(round(DUR*F))
INK=(.075,.06,.15);CREAM=(1,.965,.9);LIME=(.76,.96,.35);CORAL=(1,.42,.37);VIO=(.42,.34,.95);DIM=(.45,.42,.6);CARD=(.15,.125,.28)
def st(i): return L[i]['s']
B=[0,st(3)-.18,st(6)-.2,st(7)-.2,st(9)-.22,st(11)-.2,st(12)-.2,DUR+1]
cl=lambda x:max(0.,min(1.,x))
def eo(x): x=cl(x); return 1-(1-x)**3
def io(x): x=cl(x); return x*x*(3-2*x)
def bk(x):
    x=cl(x); s=1.7; x-=1; return x*x*((s+1)*x+s)+1
def rr(x,X,Y,w,h,r):
    r=min(r,w/2,h/2)
    x.new_sub_path();x.arc(X+w-r,Y+r,r,-math.pi/2,0);x.arc(X+w-r,Y+h-r,r,0,math.pi/2);x.arc(X+r,Y+h-r,r,math.pi/2,math.pi);x.arc(X+r,Y+r,r,math.pi,1.5*math.pi);x.close_path()
def box(x,X,Y,w,h,r,col,a=1):
    if w<=0 or h<=0:return
    rr(x,X,Y,w,h,r);x.set_source_rgba(*col,a);x.fill()
def font(x,s,f='Archivo Black'):
    x.select_font_face(f,c.FONT_SLANT_NORMAL,c.FONT_WEIGHT_NORMAL);x.set_font_size(s)
def txt(x,s,X,Y,size,col=CREAM,a=1,f='Archivo Black',al='c',sc=1):
    font(x,size,f);e=x.text_extents(s);w=e[4]
    x.save();x.translate(X,Y);x.scale(sc,sc)
    x.move_to({'c':-w/2,'l':0,'r':-w}[al],size*.36);x.set_source_rgba(*col,a);x.show_text(s);x.restore();return w
def line(x,p,col,w,a=1):
    x.move_to(*p[0]);[x.line_to(*q) for q in p[1:]];x.set_source_rgba(*col,a);x.set_line_width(w);x.set_line_cap(c.LINE_CAP_ROUND);x.set_line_join(c.LINE_JOIN_ROUND);x.stroke()
def page(x,X,Y,w,h,hl=0,col=CREAM,n=7,blank=False):
    box(x,X+8,Y+12,w,h,w*.07,(0,0,0),.35);box(x,X,Y,w,h,w*.07,col)
    if blank:return
    for i in range(n):
        y=Y+h*(.16+.72*i/(n-1));ww=w*[.55,.74,.68,.74,.6,.74,.42][i%7]
        q=cl(hl*n-i)
        if q>0: box(x,X+w*.1,y-h*.042,(ww+w*.06)*eo(q),h*.084,6,LIME)
        line(x,[(X+w*.13,y),(X+w*.13+ww,y)],INK,h*.022,.75)
def brain(x,X,Y,s,t,mood='ok',talk=0):
    """original round mascot: a brain with a face"""
    x.save();x.translate(X,Y+math.sin(t*3)*6);x.scale(s,s)
    PK=(1,.62,.68);PD=(.86,.38,.48)
    for dx in(-34,34): line(x,[(dx,95),(dx,135+3*math.sin(t*6+dx))],PD,14);line(x,[(dx,137),(dx+(12 if dx>0 else -12),137)],PD,14)
    for (a,b,r) in[(-70,-20,58),(-30,-62,60),(32,-62,60),(72,-20,58),(60,36,58),(-60,36,58),(0,20,86)]:
        x.arc(a,b,r,0,7);x.set_source_rgb(*PK);x.fill()
    for p in([(-88,-40),(-62,-52),(-52,-28)],[(-30,-96),(-18,-72),(-42,-60)],[(88,-40),(62,-52),(52,-28)],[(30,-96),(18,-72),(42,-60)],[(0,-112),(0,-66)]):
        x.move_to(*p[0])
        if len(p)==3:x.curve_to(*p[0],*p[1],*p[2])
        else:x.line_to(*p[1])
        x.set_source_rgb(*PD);x.set_line_width(9);x.set_line_cap(c.LINE_CAP_ROUND);x.stroke()
    bl=.12 if ((t+1)%2.7)<.1 else 1
    for dx in(-34,34):
        x.save();x.translate(dx,2);x.scale(1,bl);x.arc(0,0,23,0,7);x.set_source_rgb(1,1,1);x.fill();x.arc(4 if mood!='up' else 0,3 if mood!='up' else -8,12,0,7);x.set_source_rgb(*INK);x.fill();x.restore()
    if talk>0: x.save();x.translate(0,50);x.scale(1,.35+.65*talk);x.arc(0,0,17,0,7);x.restore();x.set_source_rgb(*INK);x.fill()
    elif mood=='sleepy': line(x,[(-14,50),(14,50)],INK,7)
    else: x.new_path();x.arc(0,38,20,.35,math.pi-.35);x.set_source_rgb(*INK);x.set_line_width(7);x.stroke()
    x.restore()
def pencil(x,X,Y,s,ang):
    x.save();x.translate(X,Y);x.rotate(ang);x.scale(s,s);box(x,-14,-90,28,120,4,LIME);box(x,-14,-104,28,20,8,CORAL)
    x.move_to(-14,30);x.line_to(14,30);x.line_to(0,64);x.close_path();x.set_source_rgb(*CREAM);x.fill();x.move_to(-5,52);x.line_to(5,52);x.line_to(0,64);x.close_path();x.set_source_rgb(*INK);x.fill();x.restore()
bg=None
def background():
    global bg
    if bg is None:
        bg=c.ImageSurface(c.FORMAT_RGB24,W,H);x=c.Context(bg);x.set_source_rgb(*INK);x.paint()
        g=c.RadialGradient(540,800,50,540,800,1150);g.add_color_stop_rgba(0,.26,.19,.55,.75);g.add_color_stop_rgba(1,.26,.19,.55,0);x.set_source(g);x.paint()
        for i in range(0,W,72):
            for j in range(0,H,72): x.arc(i+36,j+36,2.2,0,7);x.set_source_rgba(1,1,1,.07);x.fill()
    return bg
# captions: chunks with timings proportional to letters
CH=[]
for l in L:
    ws=l['cap'].split();ch=[];cur=[]
    for w in ws:
        if cur and len(' '.join(cur+[w]))>19: ch.append(cur);cur=[]
        cur.append(w)
        if w[-1] in ',:.?' : ch.append(cur);cur=[]
    if cur: ch.append(cur)
    wt=[max(3,len(w))+(2 if w[-1] in ',:' else 0)+(9 if '%' in w else 0) for q in ch for w in q];tot=sum(wt);t=l['s'];k=0
    for q in ch:
        ts=[]
        for w in q: ts.append((w,t));t+=wt[k]/tot*(l['e']-l['s']);k+=1
        CH.append([ts[0][1],t,ts])
for i in range(len(CH)-1): CH[i][1]=min(CH[i+1][0],CH[i][1]+.45)
CH[0][0]=0
def caption(x,t):
    for a,b,ws in CH:
        if a<=t<b:
            font(x,74);sp=22;wd=[x.text_extents(w)[4] for w,_ in ws];tot=sum(wd)+sp*(len(wd)-1);s=min(1,850/tot);p=.9+.1*bk((t-a)/.14)
            x.save();x.translate(510,1400);x.scale(s*p,s*p);X=-tot/2
            for i,(w,tt) in enumerate(ws):
                nx=ws[i+1][1] if i+1<len(ws) else 1e9;on=tt<=t<nx
                x.move_to(X,26);x.text_path(w);x.set_source_rgb(*INK);x.set_line_width(20);x.set_line_join(c.LINE_JOIN_ROUND);x.stroke_preserve();x.set_source_rgb(*(LIME if on else CREAM));x.fill();X+=wd[i]+sp
            x.restore()
def label(x,s,Y,t0,t,col=LIME,size=52):
    p=bk((t-t0)/.3)
    if t<t0:return
    font(x,size);w=x.text_extents(s)[4]+70
    x.save();x.translate(510,Y);x.scale(p,p);box(x,-w/2,-size*.85,w,size*1.7,size,col);x.restore();txt(x,s,510,Y,size,INK,1,sc=p)
def bars(x,a,b,t,ga):
    base=1150;full=700
    for X,v,col,nm in((170,a,CORAL,'REREAD'),(550,b,LIME,'RECALLED')):
        h=full*v/100*ga;box(x,X,base-full,300,full,26,CARD);box(x,X,base-h,300,h,26,col)
        txt(x,f'{round(v*ga)}%',X+150,base-h+75 if h>150 else base-h-60,104,INK if h>150 else CREAM);txt(x,nm,X+150,base+52,44,CREAM)
def scene(x,i,t):
    s=t-B[i]
    if i==0:
        pw=t; p=1+.05*math.exp(-t*5)
        x.save();x.translate(510,0)
        n1=st(1);on1=t>=n1;on2=t>=n1+1.45
        for X,Y,v,col,on,tm in((-235,560,'40%',CORAL,on1,n1),(235,840,'61%',LIME,on2,n1+1.45)):
            k=1+(.22*math.sin(cl((t-tm)/.35)*math.pi) if on else 0)
            box(x,X-235,Y-150,470,300,46,CARD);txt(x,v,X,Y,172,col,1,'Archivo Black','c',p*k)
        txt(x,'VS',0 ,702,70,CREAM)
        x.restore()
        txt(x,'REMEMBERED',510,340,62,CREAM,.92)
        brain(x,300,1090,.95,t,'up')
        if t>=st(2): txt(x,'?',650,1100,330,LIME,1,sc=bk((t-st(2))/.25))
    elif i==1:
        t1,t2=st(4),st(5)
        k=io((t-t1+.25)/.45)
        w=420-190*k
        if k<1: page(x,510-w/2,430+0*k,w,w*1.32,0)
        if k<.5: txt(x,'SAME PAGE',510,1110,66,CREAM,1-2*k)
        if t>=t1-.05:
            a=eo((t-t1+.05)/.3);box(x,90,300,840,400,40,CARD,a);txt(x,'GROUP A',130,365,46,CORAL,a,al='l')
            for q in range(4):
                z=bk((t-t1-.35-q*.2)/.22)
                if z>0.01: x.save();x.translate(205+q*198,535);x.scale(z,z);page(x,-70,-92,140,184,1);x.restore()
            z=eo((t-t1-1.1)/.2);txt(x,'STUDY x4',890,365,40,CREAM,z,al='r')
        if t>=t2-.1:
            a=eo((t-t2+.1)/.3);box(x,90,740,840,400,40,CARD,a);txt(x,'GROUP B',130,805,46,LIME,a,al='l')
            z=bk((t-t2-.75)/.22)
            if z>.01: x.save();x.translate(205,975);x.scale(z,z);page(x,-70,-92,140,184,1);x.restore()
            for q in range(3):
                z=bk((t-t2-1.5-q*.62)/.22)
                if z>.01:
                    x.save();x.translate(403+q*198,975);x.scale(z,z);page(x,-70,-92,140,184,0,CREAM,blank=True)
                    pr=cl((t-t2-1.6-q*.62)/.6)
                    for r in range(5):
                        u=cl(pr*5-r)
                        if u>0: line(x,[(-48,-58+r*29),(-48+92*u,-58+r*29)],VIO,8)
                    if pr<1: pencil(x,-48+92*cl((pr*5)%1),-100+int(pr*5)*29,.65,.5)
                    x.restore()
            z=eo((t-t2-2.9)/.2);txt(x,'STUDY x1 + RECALL x3',890,805,34,CREAM,z,al='r')
    elif i in(2,3):
        if i==2: label(x,'5 MINUTES LATER',330,B[2]+.05,t);bars(x,81,75,t,eo((s-.1)/.8)); 
        else:
            m1=io((t-st(8)+.2)/.0001) # noqa
            da=io((s-.35)/.9);reveal=io((t-st(9-0)+0)/1) if False else 0
            label(x,'1 WEEK LATER' if s>.25 else '5 MINUTES LATER',330,B[3]+(.25 if s>.25 else -1),t,CORAL if s>.25 else LIME)
            tb=st(8); db=io((t-tb-.35)/.7)
            b=75-14*db
            bars(x,81-41*da,b,t,1)
            if t<tb+.35:
                box(x,550,450,300,700,26,CARD,io((s-.1)/.3));txt(x,'?',700,800,260,LIME,io((s-.1)/.3))
            if t>tb+1.05: txt(x,'+21 POINTS',510,1285-0,58,LIME,1,sc=bk((t-tb-1.05)/.25))
        txt(x,'Roediger & Karpicke, 2006',510,1530,32,CREAM,.75,'Inter')
    elif i==4:
        t2=st(10)
        k=io((t-t2+.2)/.4)
        x.save();x.translate(-1000*k,0)
        page(x,270,360,480,640,cl(s/2.2));brain(x,770,1060,.8,t,'sleepy')
        if t>st(9)+1.9: txt(x,'"I know this"',510,290,60,CREAM,1,sc=bk((t-st(9)-1.9)/.25))
        x.restore()
        if k>0:
            x.save();x.translate(1000*(1-k),0);brain(x,510,900,1.7,t,'up')
            for q,(dx,dy,ww) in enumerate(((-290,-420,250),(0,-560,280),(290,-420,250))):
                u=bk((t-t2-.35-q*.42)/.45)
                if u>.01: X=510+dx*u;Y=760+(dy+140)*u+8*math.sin(t*4+q);z=max(.01,u);box(x,X-ww*z/2,Y-45*z,ww*z,90*z,45*z,LIME);line(x,[(X-ww*.32*z,Y),(X+ww*.32*z,Y)],INK,12*z)
            x.restore()
    elif i==5:
        # book closes
        k=io((s-.35)/.5);cx=350;y=520;w=250;h=430
        box(x,cx+8,y+12,w,h,18,(0,0,0),.35);box(x,cx,y,w,h,18,VIO if k>=1 else CREAM)
        if k<1:
            for r in range(7): line(x,[(cx+35,y+60+r*50),(cx+w-45,y+60+r*50)],INK,9,.7)
        ang=math.cos(math.pi*(1-k)) # -1 open left -> 1 closed
        ww=w*ang
        x.move_to(cx,y);x.line_to(cx+ww,y-22*(1-abs(ang)));x.line_to(cx+ww,y+h+22*(1-abs(ang)));x.line_to(cx,y+h);x.close_path();x.set_source_rgb(*(CREAM if ang<0 else VIO));x.fill()
        if ang<0:
            for r in range(7): line(x,[(cx+ww*.14,y+60+r*50),(cx+ww*.84,y+60+r*50)],INK,9,.7)
        if k>=1: box(x,cx,y,w,h,18,VIO);box(x,cx,y,30,h,14,(.3,.23,.75));box(x,cx+65,y+80,150,70,10,CREAM)
        t2=st(11)+1.15
        tk=abs(math.sin(t*11)) if t>t2 and t<L[11]['e'] else 0
        brain(x,740,930,1.05,t,'ok',tk)
        if t>t2:
            z=bk((t-t2)/.28);x.save();x.translate(560,330);x.scale(z,z);box(x,-330,-105,700,190,60,CREAM);x.move_to(120,70);x.line_to(230,70);x.line_to(210,190);x.close_path();x.set_source_rgb(*CREAM);x.fill();txt(x,'OUT LOUD',20,-10,96,INK);x.restore()
    elif i==6:
        a=st(12);q=a+.75
        txt(x,'YOUR TURN' if t<st(13)-.1 else 'NOT SURE?',510,340,84,LIME,1,sc=bk(s/.3))
        for X,col in((275,CORAL),(745,LIME)):
            box(x,X-215,470,430,300,46,CARD);txt(x,'??%',X,620,170,col,1,sc=1+.03*math.sin(t*6+X))
        e=L[12]['e'];
        if t<st(13)-.1:
            r=cl((t-e)/(st(13)-e-.1));x.new_path();x.arc(510,985,120,0,7);x.set_source_rgba(*CARD,1);x.set_line_width(30);x.stroke();x.arc(510,985,120,-math.pi/2,-math.pi/2+2*math.pi*(1-r)+.001);x.set_source_rgb(*LIME);x.set_line_width(30);x.set_line_cap(c.LINE_CAP_ROUND);x.stroke();txt(x,'?',510,985,130,CREAM)
        else:
            z=bk((t-st(13)+.1)/.3);x.save();x.translate(510,1000);x.scale(z,z);x.rotate((t-st(13))*2.2);x.new_path();x.arc(0,0,120,.5,5.6);x.set_source_rgb(*LIME);x.set_line_width(34);x.set_line_cap(c.LINE_CAP_ROUND);x.stroke();x.translate(120*math.cos(5.6),120*math.sin(5.6));x.rotate(5.6+math.pi/2);x.move_to(-46,-6);x.line_to(46,-6);x.line_to(0,58);x.close_path();x.fill();x.restore();brain(x,790,1090,.6,t,'up')
def frame(t):
    s=c.ImageSurface(c.FORMAT_RGB24,W,H);x=c.Context(s);x.set_source_surface(background());x.paint()
    i=max(j for j in range(7) if t>=B[j]);d=t-B[i]
    x.save()
    if i and i!=3:
        p=eo(d/.22);x.translate(0,60*(1-p))
    scene(x,i,t);x.restore();caption(x,t)
    return s
if __name__=='__main__':
    if sys.argv[1]=='still':
        for v in sys.argv[2:]: frame(float(v)).write_to_png(f's_{v}.png')
    else:
        a,b,o=int(sys.argv[2]),int(sys.argv[3]),sys.argv[4]
        p=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','rawvideo','-pix_fmt','bgr0','-s','1080x1920','-r','30','-i','-','-c:v','libx264','-crf','18','-preset','veryfast','-pix_fmt','yuv420p','-threads','1','tmp_'+o],stdin=subprocess.PIPE)
        for n in range(a,b): p.stdin.write(bytes(frame(n/F).get_data()))
        p.stdin.close()
        if p.wait()==0: os.rename('tmp_'+o,o)
