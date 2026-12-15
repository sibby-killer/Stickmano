import numpy as np, wave, subprocess, imageio_ffmpeg, os
D=os.path.dirname(os.path.abspath(__file__)); F=imageio_ffmpeg.get_ffmpeg_exe();sr=44100
subprocess.run([F,'-v','error','-y','-i',D+'/voice.mp3','-ac','1','-ar',str(sr),D+'/voice.wav'],check=True)
def read(name):
 with wave.open(D+'/'+name) as w:return np.frombuffer(w.readframes(w.getnframes()),dtype='<i2').astype(np.float64)/32768
def rms(x):
 b=int(.4*sr); v=np.array([np.sqrt(np.mean(x[i:i+b]**2)) for i in range(0,len(x)-b+1,b)]);v=v[v>max(1e-5,np.max(v)*.1)];return np.sqrt(np.mean(v*v)) if len(v) else 0
v=read('voice.wav');n=len(v);m=read('music.wav')[:n];s=read('sfx.wav')[:n];m=np.pad(m,(0,max(0,n-len(m))));s=np.pad(s,(0,max(0,n-len(s))));vr=rms(v);m*=vr*.5/rms(m);s*=min(vr*.5/rms(s), .7*np.max(np.abs(v))/np.max(np.abs(s)));x=v+m+s;gain=min(1,.95/max(np.max(np.abs(x)),1e-9));x*=gain
with wave.open(D+'/mix.wav','wb') as w:w.setparams((1,2,sr,0,'NONE','not compressed'));w.writeframes((np.clip(x,-1,1)*32767).astype('<i2').tobytes())
print('music dB',20*np.log10(rms(m)/vr),'sfx dB',20*np.log10(rms(s)/vr),'mix gain',gain)
