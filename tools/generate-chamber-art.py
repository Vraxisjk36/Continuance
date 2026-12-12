from PIL import Image, ImageDraw, ImageFilter
from pathlib import Path
import random, math
out=Path(__file__).resolve().parents[1]/'www'/'art'
out.mkdir(parents=True,exist_ok=True)
W,H=1440,2560
palettes=[(48,83,104),(28,93,112),(93,78,62),(75,66,85),(85,71,46),(43,87,79),(53,75,101),(76,57,87),(92,70,58),(42,63,82),(87,48,48),(59,77,89)]
for n,c in enumerate(palettes,1):
 r=random.Random(931+n)
 im=Image.new('RGB',(W,H),(7,11,16));d=ImageDraw.Draw(im)
 vx=W//2+(n%3-1)*130;vy=H//3
 def shade(k):return tuple(int(x*k) for x in c)
 d.polygon([(0,0),(vx,vy),(0,H)],fill=shade(.45))
 d.polygon([(W,0),(vx,vy),(W,H)],fill=shade(.32))
 d.polygon([(0,H),(vx,vy),(W,H)],fill=shade(.23))
 for j in range(1,8):
  t=j/8
  x=int(vx*(1-t));xx=int(vx+(W-vx)*t);y=int(vy*(1-t));yy=int(vy+(H-vy)*t)
  d.line([(x,yy),(x,y),(xx,y),(xx,yy)],fill=shade(.75),width=5+j*2)
  d.line([(x,yy),(xx,yy)],fill=shade(.4),width=3)
  if j%2==0:
   d.line([(x+15,y+12),(xx-15,y+12)],fill=shade(1.4),width=8)
 for j in range(24):
  x=r.randrange(W);y=r.randrange(H)
  d.line([(x,y),(vx,vy)],fill=shade(r.uniform(.25,.55)),width=r.randrange(1,5))
 # Chamber-specific architectural motifs: flood line, storage, grids, machinery.
 for j in range(5+n%4):
  x=r.randrange(30,W-180);y=r.randrange(100,H//2);w=r.randrange(45,140);h=r.randrange(80,260)
  if n in (2,6,10):d.ellipse((x,y,x+w,y+w),outline=shade(.9),width=7)
  elif n in (3,5,7,8,9):d.rectangle((x,y,x+w,y+h),fill=shade(.3),outline=shade(.75),width=5)
  else:d.line([(x,y),(x+w,y),(x+w,y+h)],fill=shade(.85),width=9)
 glow=im.filter(ImageFilter.GaussianBlur(24));im=Image.blend(im,glow,.3)
 grain=Image.effect_noise((W,H),12).convert('RGB')
 im=Image.blend(im,grain,.045)
 im.save(out/f'chamber-{n:02}.webp',quality=88,method=4)
 print(n,(out/f'chamber-{n:02}.webp').stat().st_size,flush=True)
