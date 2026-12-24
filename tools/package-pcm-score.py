from pathlib import Path
import subprocess
root=Path(__file__).resolve().parents[1]
audio=root/'www'/'audio'
tracks=sorted(audio.glob('chamber-*.ogg'))
assert len(tracks)==13
for p in tracks:
    target=p.with_suffix('.wav')
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i',str(p),'-c:a','pcm_s16le',str(target)],check=True)
    p.unlink()
html=root/'www'/'index.html'
s=html.read_text()
import re
s,n=re.subn(r"(audio/chamber-[^\n]{0,150}?)\.ogg",r"\1.wav",s)
assert n or re.search(r"audio/chamber-[^\n]{0,150}?\.wav",s), 'Soundtrack reference not found'
html.write_text(s)
print('PCM soundtrack bytes:',sum(p.stat().st_size for p in audio.glob('*.wav')))
