"""Rasterises the ornaments, adds a gouache/paper grain so they sit beside the painted figures, saves WebP."""
import json,io,sys,numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter
from playwright.sync_api import sync_playwright
A=json.load(open('/tmp/art.json'));only=sys.argv[1:]
sc=dict(toran=1.5,garland=1.3,marigold=1,**{'marigold-gold':1},mandap=1.25,palace=1,miniature=1.3,seal=1.2,diya=1.2,niche=1.3,kalash=1.5,plant=1.4,spray=1.5)
rng=np.random.default_rng(4)
import glob,base64
css=''
for st,f in(('normal','600-normal'),('italic','600-italic')):
    p=glob.glob(f'node_modules/@fontsource/cormorant-garamond/files/cormorant-garamond-latin-{f}.woff2')
    if p: css+="@font-face{font-family:'Cormorant Garamond';font-weight:600;font-style:%s;src:url(data:font/woff2;base64,%s)}"%(st,base64.b64encode(open(p[0],'rb').read()).decode())
with sync_playwright() as pw:
    b=pw.chromium.launch()
    for n,a in A.items():
        if only and n not in only: continue
        pg=b.new_page(viewport=dict(width=a['w'],height=a['h']),device_scale_factor=sc.get(n,1.4))
        pg.set_content(f"<style>{css}*{{margin:0}}svg{{display:block}}</style>"+a['svg']);pg.evaluate("document.fonts.ready");pg.wait_for_timeout(150)
        im=Image.open(io.BytesIO(pg.screenshot(omit_background=True))).convert('RGBA');pg.close()
        x=np.asarray(im).astype(float);h,w=x.shape[:2]
        fine=gaussian_filter(rng.normal(size=(h,w)),.7);fine/=fine.std()
        wash=gaussian_filter(rng.normal(size=(h,w)),14);wash/=wash.std()
        k=1+.030*fine+.028*wash
        if n=='toran': k=1+.03*fine
        x[...,:3]=np.clip(x[...,:3]*k[...,None],0,255)
        o=Image.fromarray(x.astype('uint8'));o.save(f'public/art/{n}.webp',quality=84,method=6,alpha_quality=90);print(n,o.size)
