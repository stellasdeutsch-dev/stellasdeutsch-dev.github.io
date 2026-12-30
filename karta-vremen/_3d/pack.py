import glob,os,sys,json
import numpy as np
from PIL import Image,ImageFilter
O='/tmp/claude-0/s/840104452924/scratchpad/zam/out/dio/';W,H=1800,1553
import math
PX=W/14.6;EL=math.radians(30);OX,OY=W/2,H/2+1.5*math.cos(EL)*PX
def pj(x,y,z=0): return OX+(x+y)/math.sqrt(2)*PX, OY-(z*math.cos(EL)+(y-x)/math.sqrt(2)*math.sin(EL))*PX
def crop(x,y,z,l,r,t,b): cx,cy=pj(x,y,z);return [round(cx-l*PX),round(cy-t*PX),round(cx+r*PX),round(cy+b*PX)]
def save(im,n,q=84):
    im.save(O+n+'.webp',quality=q,method=6,alpha_quality=90);s=im.resize((round(im.width*2/3),round(im.height*2/3)),Image.LANCZOS);s.save(O+n+'-s.webp',quality=q-4,method=6,alpha_quality=88)
done=json.load(open('done.json')) if os.path.exists('done.json') else {}
def fresh(k,fs):
    if not all(os.path.exists(f) for f in fs): return False
    m=max(os.path.getmtime(f) for f in fs)
    if done.get(k)==m: return False
    done[k]=m;return True
R={'noon':1.4,'dusk':2.5,'dawn':2.3,'night':1.2,'rain':1.0,'mist':1.0};SP=(-.5,-1.0)
M=json.load(open('meta.json')) if os.path.exists('meta.json') else {}
for n,k in dict(noon='noon',dawn='dawn',night='night',rainf='rain',rainb='rain',hat='noon',woman='dusk',suit='night').items():
    fs=[f'r/w_{n}_{i:02d}.png' for i in range(12)]
    if not fresh('w_'+n,fs): continue
    if os.path.getmtime(fs[11])<os.path.getmtime(fs[0]): continue
    a=[Image.open(f).convert('RGBA') for f in fs];w,h=a[0].size
    # подрезаем пустые поля
    bb=[min(x) for x in list(zip(*[i.getbbox() for i in a]))[:2]]+[max(x) for x in list(zip(*[i.getbbox() for i in a]))[2:]]
    x0,y0,x1,y1=max(0,bb[0]-3),max(0,bb[1]-3),min(w,bb[2]+3),min(h,bb[3]+3);w2,h2=(x1-x0+3)//3*3,(y1-y0+3)//3*3
    c=crop(*SP,0,.85,R[k],1.72,.75);S=Image.new('RGBA',(w2*12,h2))
    for i,im in enumerate(a):
        cc=im.crop((x0,y0,x0+w2,y0+h2));al=np.array(cc).astype(float)
        A=al[...,3];T=max(6,float(np.percentile(np.concatenate([A[-6:].ravel(),A[:,:6].ravel()]),97))+4)
        yy,xx=np.mgrid[0:A.shape[0],0:A.shape[1]];soft=np.clip(np.minimum.reduce([xx/14,(A.shape[0]-1-yy)/14]),0,1)
        A=np.where(A<200,np.clip(A-T,0,255)*200/(200-T),A);A=np.where(A<200,A*soft,A)
        if n in('noon','hat'): A=np.where((al[...,:3].max(-1)<14)&(A<250),A*.78,A)
        al[...,3]=A

        if x0+w2>=w-4: # плавный край длинной тени
            f=np.clip((w2-np.arange(w2))/60,0,1);al[...,3]*=np.where(np.arange(w2)>w2-60,f,1)[None,:]
        S.paste(Image.fromarray(al.astype('uint8')),(i*w2,0))
    save(S,'w_'+n);M['w_'+n]=[c[0]+x0,c[1]+y0,w2,h2];print('w_'+n,S.size)
for k in('noon','dusk','night','dawn','mist','rain'):
    if fresh('bg_'+k,[f'r/bg_{k}.png']): save(Image.open(f'r/bg_{k}.png').convert('RGBA'),'bg_'+k,91);print('bg',k)
    if fresh('fe_'+k,[f'r/fe_{k}.png']):
        im=Image.open(f'r/fe_{k}.png').convert('RGBA');c=crop(-4.2,0,-.27,1.15,1.15,1.65,.75);w,h=im.width//3*3,im.height//3*3;save(im.crop((0,0,w,h)),'fe_'+k,86);M['fe']=[c[0],c[1],w,h]
def patch(n,k,c,name):
    if not os.path.exists(f'r/bg_{k}.png') or not fresh(name,[f'r/{n}.png',f'r/bg_{k}.png']): return
    p=Image.open(f'r/{n}.png').convert('RGBA');b=Image.open(f'r/bg_{k}.png').convert('RGBA').crop((c[0],c[1],c[0]+p.width,c[1]+p.height));A=np.array(p).astype(float);B=np.array(b).astype(float)
    d=np.abs(A[...,:3]-B[...,:3]).max(-1);m=Image.fromarray((np.clip((d-7)/12,0,1)*255).astype('uint8')).filter(ImageFilter.MedianFilter(5)).filter(ImageFilter.MaxFilter(7)).filter(ImageFilter.GaussianBlur(1.6))
    A[...,3]=np.array(m)*(A[...,3]/255);w,h=p.width//3*3,p.height//3*3;save(Image.fromarray(A.astype('uint8')).crop((0,0,w,h)),name,86);M[name]=[c[0],c[1],w,h];print(name)
for k in('noon','dusk'):
    for i in range(4): patch(f'sit_{k}_{i}',k,crop(2.42,-.42,0,1.0,1.9,1.75,.55),f'sit_{k}_{i}')
patch('shoes_mist','mist',crop(-.1,.45,0,1.15,1.1,1.75,.45),'shoes');patch('phone_dawn','dawn',crop(-.75,.45,0,.8,1.7,1.75,.45),'phone')
if fresh('mask',['r/mask.png']):
    a=255-np.array(Image.open('r/mask.png').convert('RGBA'))[...,3];Z=np.zeros((H,W,4),'uint8');Z[...,3]=a;Image.fromarray(Z).resize((900,777),Image.LANCZOS).save(O+'mask.webp',lossless=True)
fs=[f'r/gull_{i:02d}.png' for i in range(8)]
if fresh('gull',fs):
    a=[Image.open(f).convert('RGBA') for f in fs];w,h=a[0].size;S=Image.new('RGBA',(w*8,h));[S.paste(i,(j*w,0)) for j,i in enumerate(a)];S.save(O+'gull.webp',quality=84,method=6);M['gull']=[0,0,w,h]
for i,c in enumerate((1,4,9)):
    if fresh(f'cl{c}',[f'r/cl_{c}.png']):
        im=Image.open(f'r/cl_{c}.png').convert('RGBA');im=im.crop(im.getbbox());im.save(O+f'cloud{i+1}.webp',quality=86,method=6);print('cloud',im.size)
json.dump(done,open('done.json','w'));json.dump(M,open('meta.json','w'));print(M)
