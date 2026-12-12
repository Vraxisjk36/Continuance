import math, random, wave, subprocess, tempfile
from array import array
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
OUT=ROOT/'www'/'audio'
OUT.mkdir(parents=True,exist_ok=True)
RATE=24000
DURATION=96
PROFILES=[(43,[0,7,12]),(46,[0,3,7]),(36,[0,1,7]),(48,[0,3,10]),(44,[0,5,12]),(52,[0,1,6]),(39,[0,5,8]),(55,[0,7,14]),(47,[0,2,9]),(42,[0,3,6]),(34,[0,7,13]),(32,[0,5,7]),(29,[0,1,8])]
for n,(root,notes) in enumerate(PROFILES):
 rng=random.Random(1300+n)
 phases=[rng.random()*math.tau for _ in notes]
 with tempfile.TemporaryDirectory() as tmp:
  wav=Path(tmp)/'score.wav'
  with wave.open(str(wav),'wb') as w:
   w.setparams((2,2,RATE,0,'NONE','not compressed'))
   noise=0
   for second in range(DURATION):
    buf=array('h')
    for i in range(RATE):
     t=second+i/RATE
     edge=min(1,t/2,(DURATION-t)/2)
     noise=.985*noise+.015*rng.uniform(-1,1)
     drone=sum(math.sin(math.tau*root*2**(note/12)*t+phase)*(.55+.45*math.sin(math.tau*t/(13+j*7)+phase))/(j+1) for j,(note,phase) in enumerate(zip(notes,phases)))
     pulse=math.sin(math.tau*root*t)*(.5+.5*math.sin(math.tau*t/(3+n*.3)))**3
     air=noise*.8
     pan=math.sin(math.tau*t/19+n)*.15
     v=(drone*.16+pulse*.10+air)*edge
     buf.extend(int(max(-1,min(1,v*(1+p)))*32767) for p in (pan,-pan))
    w.writeframes(buf.tobytes())
  subprocess.run(['ffmpeg','-y','-loglevel','error','-i',str(wav),'-c:a','libvorbis','-q:a','5',str(OUT/f'chamber-{n:02}.ogg')],check=True)
 print(n, (OUT/f'chamber-{n:02}.ogg').stat().st_size,flush=True)
