# python3 ../../kit/render.py still 0 5 10 | go v.mp4   (run inside the Short's folder)
import sys,json,base64,subprocess,os
from playwright.sync_api import sync_playwright
from concurrent.futures import ProcessPoolExecutor
K=os.path.dirname(os.path.abspath(__file__));D=json.load(open('t.json'));N=round(D['dur']*30)
HT='<html><body style="margin:0"><canvas id=c width=1080 height=1920></canvas><script>\n'+open(K+'/base.js').read()+'\n'+open('scenes.js').read()+'\n</script></body></html>'
def page(p,errs):
    b=p.chromium.launch();g=b.new_page(viewport=dict(width=1080,height=1920));g.on('pageerror',lambda e:errs.append(str(e)))
    g.set_content(HT);g.evaluate("Promise.all([document.fonts.load('40px \"Archivo Black\"'),document.fonts.load('40px Inter')])")
    g.evaluate('a=>init(a[0],a[1])',[D,json.load(open('beat.json'))]);return g
def part(a,e,o):
    er=[]
    with sync_playwright() as p:
        g=page(p,er);f=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','image2pipe','-c:v','mjpeg','-r','30','-i','-','-vf','scale=in_range=pc:out_range=tv,format=yuv420p','-c:v','libx264','-crf','18','-preset','veryfast','-r','30','tmp_'+o],stdin=subprocess.PIPE)
        for n in range(a,e): f.stdin.write(base64.b64decode(g.evaluate('t=>grab(t)',n/30)))
        f.stdin.close();assert f.wait()==0 and not er,er;os.rename('tmp_'+o,o)
if __name__=='__main__':
    if sys.argv[1]=='still':
        er=[]
        with sync_playwright() as p:
            g=page(p,er)
            for v in sys.argv[2:]: open(f's_{float(v):05.2f}.jpg','wb').write(base64.b64decode(g.evaluate('t=>grab(t)',float(v))))
        print(er or 'ok')
    else:
        with ProcessPoolExecutor(2) as x: list(x.map(part,[0,N//2],[N//2,N],['p0.mp4','p1.mp4']))
        open('p.txt','w').write("file 'p0.mp4'\nfile 'p1.mp4'\n");subprocess.run(['ffmpeg','-y','-loglevel','error','-f','concat','-i','p.txt','-c','copy',sys.argv[2]],check=True)
        for f in('p0.mp4','p1.mp4','p.txt'):os.remove(f)
        print('frames',N)
