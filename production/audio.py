import numpy as np, wave, subprocess, imageio_ffmpeg, os
F=imageio_ffmpeg.get_ffmpeg_exe(); D=os.path.dirname(os.path.abspath(__file__)); sr=44100
subprocess.run([F,'-v','error','-y','-i',D+'/voice.mp3','-ac','1','-ar',str(sr),D+'/voice.wav'],check=True)
with wave.open(D+'/voice.wav') as w: voice=np.frombuffer(w.readframes(w.getnframes()),dtype='<i2').astype(np.float64)/32768
N=len(voice);t=np.arange(N)/sr
music=np.zeros(N);sfx=np.zeros(N)
def tone(arr,start,dur,f,vol=.3):
 a=int(start*sr); n=min(int(dur*sr),N-a)
 if n<=0:return
 x=np.arange(n)/sr; env=(1-np.exp(-x*35))*np.exp(-x*4/dur); arr[a:a+n]+=vol*env*(np.sin(2*np.pi*f*x)+.22*np.sin(2*np.pi*f*2*x))
# restrained plucked melody and warm bass; stop before the final twist
notes=[261.63,329.63,392,329.63,293.66,349.23,440,349.23,246.94,293.66,392,293.66,261.63,329.63,392,493.88]
for i in range(100):
 st=i*.43
 if st>=44: break
 tone(music,st,.36,notes[i%len(notes)],.16)
 if i%4==0:tone(music,st,.9,[130.81,146.83,123.47,130.81][(i//4)%4],.17)
# small, nonverbal punctuation cues
for st in [0.1,9.3,13.4,18.9,25.4,32.7,38.6,45.6]:
 tone(sfx,st,.25,480 if st not in [18.9,45.6] else 180,.28)
 if st in [18.9,45.6]:tone(sfx,st,.5,90,.4)
def gated_rms(x):
 block=int(.4*sr); vals=[np.sqrt(np.mean(x[i:i+block]**2)) for i in range(0,len(x)-block+1,block)]; v=np.array(vals); v=v[v>max(1e-5,np.max(v)*.1)];return np.sqrt(np.mean(v*v)) if len(v) else 0
vr=gated_rms(voice);mr=gated_rms(music);er=gated_rms(sfx);music*=vr*.5/mr
# sfx gated RMS target, peak capped at 0.7 voice peak
sfx*=min(vr*.5/er, .7*np.max(np.abs(voice))/max(np.max(np.abs(sfx)),1e-9))
mix=voice+music+sfx; gain=min(1,.95/max(np.max(np.abs(mix)),1e-9)); mix*=gain
for name,x in [('music.wav',music),('sfx.wav',sfx),('mix.wav',mix)]:
 with wave.open(D+'/'+name,'wb') as w:w.setparams((1,2,sr,0,'NONE','not compressed'));w.writeframes((np.clip(x,-1,1)*32767).astype('<i2').tobytes())
print('voice RMS:',round(vr,4),'music relative dB:',round(20*np.log10(gated_rms(music)/vr),2),'sfx relative dB:',round(20*np.log10(gated_rms(sfx)/vr),2),'whole mix gain:',round(gain,3),'duration',len(voice)/sr)
