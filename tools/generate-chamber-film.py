from pathlib import Path
import subprocess
root=Path(__file__).resolve().parents[1]
out=root/'www'/'film'
out.mkdir(parents=True,exist_ok=True)
for n in range(1,13):
 src=root/'www'/'art'/f'chamber-{n:02}.webp'
 if not src.exists(): raise FileNotFoundError(src)
 # Slow forward camera movement, alternating drift, seamless dark fade.
 direction='+' if n%2 else '-'
 vf=f"scale=1440:2560,zoompan=z='1.04+0.12*on/239':x='iw/2-iw/zoom/2{direction}20*sin(on/239*PI)':y='ih/2-ih/zoom/2':d=240:s=720x1280:fps=24,fade=t=in:st=0:d=0.7,fade=t=out:st=9.2:d=0.8,format=yuv420p"
 subprocess.run(['ffmpeg','-y','-loglevel','error','-i',str(src),'-vf',vf,'-frames:v','240','-an','-c:v','libx264','-preset','medium','-crf','19','-movflags','+faststart',str(out/f'chamber-{n:02}.mp4')],check=True)
 print(n,(out/f'chamber-{n:02}.mp4').stat().st_size,flush=True)
