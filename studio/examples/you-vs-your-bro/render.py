import sys,json,base64,subprocess,os
from playwright.sync_api import sync_playwright
D=json.load(open('t.json'));N=round(D['dur']*30)
with sync_playwright() as p:
    b=p.chromium.launch();g=b.new_page(viewport=dict(width=1080,height=1920));g.on('pageerror',lambda e:print('ERR',e))
    g.goto('file://'+os.path.abspath('draw.html'));g.evaluate("document.fonts.load('40px \"Archivo Black\"')");g.evaluate('a=>init(a[0],a[1])',[D,json.load(open('beat.json'))])
    if sys.argv[1]=='still':
        for v in sys.argv[2:]: open(f's_{float(v):05.2f}.jpg','wb').write(base64.b64decode(g.evaluate('t=>grab(t)',float(v))))
    else:
        a,e,o=int(sys.argv[2]),min(N,int(sys.argv[3])),sys.argv[4]
        f=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','image2pipe','-c:v','mjpeg','-r','30','-i','-','-vf','scale=in_range=pc:out_range=tv,format=yuv420p','-c:v','libx264','-crf','18','-preset','veryfast','-r','30','tmp_'+o],stdin=subprocess.PIPE)
        for n in range(a,e): f.stdin.write(base64.b64decode(g.evaluate('t=>grab(t)',n/30)))
        f.stdin.close()
        if f.wait()==0: os.rename('tmp_'+o,o)
