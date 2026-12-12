from pathlib import Path
from array import array
import math,random,wave,tempfile,subprocess
out=Path(__file__).resolve().parents[1]/'www'/'sfx'
out.mkdir(parents=True,exist_ok=True)
rate=32000
profiles={'tap':(.16,720),'step':(.55,65),'glass':(.9,1250),'door':(2.4,48),'fail':(1.5,44),'clear':(2.2,165),'speaker':(.38,180)}
for k,(duration,freq) in profiles.items():
 for v in range(4):
  r=random.Random(k+str(v));data=array('h');low=0
  for i in range(int(rate*duration)):
   t=i/rate;u=t/duration;noise=r.uniform(-1,1);low=.94*low+.06*noise
   f=freq*(1+v*.035)
   env=min(1,t/.008)*min(1,(duration-t)/.045)
   if k=='tap':x=(math.sin(math.tau*f*t)*.3+noise*.15)*math.exp(-t*35)
   elif k=='step':x=(low*.8+math.sin(math.tau*f*t)*.35)*math.exp(-t*9)
   elif k=='glass':x=(noise*.18+sum(math.sin(math.tau*f*j*t)*math.exp(-t*(3+j))*.08 for j in (1,2.13,3.7)))*math.exp(-t*2)
   elif k=='door':x=(low*.7+math.sin(math.tau*(f*t+8*t*t))*.22)*math.sin(math.pi*u)**.6+math.sin(math.tau*90*t)*.2*math.exp(-abs(t-1.9)*25)
   elif k=='fail':x=(math.sin(math.tau*f*t)*.28+math.sin(math.tau*f*2.03*t)*.14+low*.35)*(1-u)
   elif k=='clear':x=sum(math.sin(math.tau*f*j*t)*.12*math.exp(-max(0,t-delay)*1.8)*(t>=delay) for j,delay in ((1,0),(1.5,.18),(2,.36)))
   else:x=(noise*.13+math.sin(math.tau*f*t)*.15)*(1-u)
   data.append(int(max(-1,min(1,x*env))*32767))
  with tempfile.TemporaryDirectory() as tmp:
   p=Path(tmp)/'fx.wav'
   with wave.open(str(p),'wb') as w:w.setparams((1,2,rate,0,'NONE','not compressed'));w.writeframes(data.tobytes())
   subprocess.run(['ffmpeg','-y','-loglevel','error','-i',str(p),'-c:a','libvorbis','-q:a','5',str(out/f'{k}-{v}.ogg')],check=True)
print('Generated',len(list(out.glob('*.ogg'))),'effects')
