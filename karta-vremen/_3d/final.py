import json

exec(open('scene.py').read());exec(open('chars.py').read())
import time,os
os.makedirs('r',exist_ok=True)
W,H=1800,1553;PX=W/14.6;ENV=[o for o in bpy.data.objects if o.type in('MESH','CURVE','FONT')];SEA=[o for o in ENV if o.data.materials and o.data.materials[0] and o.data.materials[0].name in('sea','seaside','sand')]
OX,OY=W/2,H/2+1.5*math.cos(EL)*PX
def pj(x,y,z=0): return OX+(x+y)/math.sqrt(2)*PX, OY-(z*math.cos(EL)+(y-x)/math.sqrt(2)*math.sin(EL))*PX
def crop(x,y,z,l,r,t,b): cx,cy=pj(x,y,z);X0=round(cx-l*PX);X1=round(cx+r*PX);Y0=round(cy-t*PX);Y1=round(cy+b*PX);return (X0,Y0,X1,Y1)
def bd(c): return (c[0]/W,1-c[3]/H,c[2]/W,1-c[1]/H)
def env(v):
    for o in ENV:o.hide_render=not v
G=box((0,0,-.25),(60,60,.5),None,0,n='ground');G.is_shadow_catcher=True;G.hide_render=True
SP=(-.5,-1.0);R={'noon':1.4,'dusk':2.5,'dawn':2.3,'night':1.2,'rain':1.0,'mist':1.0}
def walk(name,k,n=12,**kw):
    light(k);env(False);G.hide_render=False;c=crop(*SP,0,.85,R[k],1.72,.75)
    for i in range(n):
        f=person(SP,kw.pop('face',HD) if False else kw.get('face',HD),kw.get('kind','ali'),phase=i/n*math.tau,**{a:b for a,b in kw.items() if a not in('face','kind')});render(f'r/{name}_{i:02d}.png',W,H,28,bd(c));kill(f)
    G.hide_render=True;env(True)
def patch(name,k,c,fs):
    light(k);env(True);L=fs();render(f'r/{name}.png',W,H,40,bd(c));kill([o for o in L]) if L else 0
def job(j):
    t=time.time()
    if j.startswith('bg_'): light(j[3:]);env(True);render(f'r/{j}.png',W,H,44)
    elif j=='mask':
        light('noon');env(True);[setattr(o,'hide_render',True) for o in SEA];render('r/mask.png',W,H,6);[setattr(o,'hide_render',False) for o in SEA]
    elif j.startswith('w_'):
        n=j[2:];walk(*{'noon':('w_noon','noon'),'dawn':('w_dawn','dawn'),'night':('w_night','night'),'rainf':('w_rainf','rain'),'rainb':('w_rainb','rain'),'hat':('w_hat','noon'),'woman':('w_woman','dusk'),'suit':('w_suit','night'),'dusk':('w_dusk','dusk')}[n],**{'rainb':dict(face=HD+math.pi,umbrella=True),'hat':dict(hat=True,suitcase=True),'woman':dict(kind='w'),'suit':dict(kind='suit')}.get(n,{}))
    elif j.startswith('sit_'):
        k=j[4:]
        for i,w in enumerate((0,.5,1,None)): patch(f'sit_{k}_{i}',k,crop(*SEAT,0,1.0,1.9,1.75,.55),lambda:person(SEAT,SFACE,sit=True,wave=w))
    elif j=='shoes':
        def f():
            N0=set(bpy.data.objects);person((-.62,.5),math.radians(-14),'w');shoes(.28,.42,math.pi/2);return [o for o in bpy.data.objects if o not in N0]
        patch('shoes_mist','mist',crop(-.1,.45,0,1.15,1.1,1.75,.45),f)
    elif j=='phone': patch('phone_dawn','dawn',crop(-.75,.45,0,.8,1.7,1.75,.45),lambda:person((-.75,.45),math.radians(-50),'w',ph=True))
    elif j.startswith('fe_'):
        light(j[3:]);env(False);f=ferry((-4.2,0,-.27),math.pi/2);render(f'r/{j}.png',W,H,40,bd(crop(-4.2,0,-.27,1.15,1.15,1.65,.75)));kill(f);env(True)
    elif j=='gull':
        light('noon');env(False)
        for i in range(8): f=gull((0,0,3),math.pi/4,i/8*math.tau);render(f'r/gull_{i:02d}.png',W,H,24,bd(crop(0,0,3,.5,.5,.55,.55)));kill(f)
        env(True)
    elif j.startswith('cl_'):
        light('noon');env(False);f=cloud(int(j[3:]));w,h=2700,2330;render(f'r/{j}.png',w,h,24,(.38,.36,.62,.55));kill(f);env(True)
    print('JOB',j,round(time.time()-t,1),flush=True)
for j in sys.argv[1].split(','): job(j)
