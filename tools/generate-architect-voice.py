from pathlib import Path
import json, subprocess, tempfile
root=Path(__file__).resolve().parents[1]
out=root/'www'/'voice'
out.mkdir(parents=True,exist_ok=True)
lines=json.loads((root/'tools'/'architect-lines.json').read_text())
for line,id in lines.items():
 with tempfile.TemporaryDirectory() as tmp:
  wav=Path(tmp)/'voice.wav'
  subprocess.run(['espeak-ng','-v','en-us','-s','138','-p','29','-w',str(wav),'--',line],check=True)
  subprocess.run(['ffmpeg','-y','-loglevel','error','-i',str(wav),'-af','highpass=f=180,lowpass=f=3200,acompressor=threshold=0.1:ratio=3,aecho=0.8:0.7:38:0.18,volume=0.8','-c:a','libvorbis','-q:a','5',str(out/f'architect-{id}.ogg')],check=True)
