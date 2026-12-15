import numpy as np, wave, os
D=os.path.dirname(os.path.abspath(__file__)); sr=44100; N=int(45.25*sr); music=np.zeros(N);sfx=np.zeros(N)
def tone(arr,start,dur,f,vol=.3):
 a=int(start*sr);n=min(int(dur*sr),N-a)
 if n<=0:return
 x=np.arange(n)/sr; env=(1-np.exp(-x*35))*np.exp(-x*4/dur); arr[a:a+n]+=vol*env*(np.sin(2*np.pi*f*x)+.22*np.sin(2*np.pi*f*2*x))
notes=[261.63,329.63,392,329.63,293.66,349.23,440,349.23,246.94,293.66,392,293.66,261.63,329.63,392,493.88]
for i in range(100):
 st=i*.43
 if st>=31.8: break
 tone(music,st,.36,notes[i%len(notes)],.16)
 if i%4==0:tone(music,st,.9,[130.81,146.83,123.47,130.81][(i//4)%4],.17)
for st in [0.1,4.2,8.94,12.7,19.12,21.7,24.26,26.12,29.54,32.03,42.08]:
 tone(sfx,st,.25,480 if st not in [24.26,32.03] else 180,.28)
 if st in [24.26,32.03]:tone(sfx,st,.5,90,.4)
for name,x in [('music.wav',music),('sfx.wav',sfx)]:
 with wave.open(D+'/'+name,'wb') as w:w.setparams((1,2,sr,0,'NONE','not compressed'));w.writeframes((np.clip(x,-1,1)*32767).astype('<i2').tobytes())
