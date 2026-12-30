skin=mat('skin','#F2B48C',.6);hair=mat('hair','#2A1B18',.6);swe=mat('swe','#2E6BD9',.8,bump=.12,bs=40);pant=mat('pant','#F1E3C6',.8);shoe=mat('shoe','#5B3322',.45);eye=mat('eye','#1B1512',.2);suit=mat('suit','#26304A',.6);shirt=mat('shirt','#FFFFFF',.6);tie=mat('tie','#D3263A',.5);dress=mat('dress','#2F9E77',.8,bump=.08,bs=40);hair2=mat('hair2','#6B2E1C',.6);legsk=mat('legsk','#E9A67E',.6);straw=mat('straw','#F0CF83',.8,bump=.3,bs=40);case=mat('case','#A8542E',.6);phone=mat('phone','#10151F',.2);umb=mat('umb','#E2383F',.6);catm=mat('catm','#F0913A',.8,bump=.15,bs=30);catw=mat('catw','#FFF3E0',.8);catd=mat('catd','#C9651E',.8);cheek=mat('cheek','#EE9278',.8)
def tube(pts,r,m,par,taper=None):
    cu=bpy.data.curves.new('tb','CURVE');cu.dimensions='3D';cu.bevel_depth=r;cu.bevel_resolution=5;cu.use_fill_caps=True;s=cu.splines.new('POLY');s.points.add(len(pts)-1)
    for i,(p,q) in enumerate(zip(s.points,pts)):p.co=(*q,1);p.radius=taper[i] if taper else 1
    o=bpy.data.objects.new('tb',cu);C.objects.link(o);cu.materials.append(m);o.parent=par
    for q,k in((pts[0],0),(pts[-1],-1)): sph(q,r*(taper[k] if taper else 1),m,par=par,seg=16)
    return o
def bend(a,b,c,n=7):
    a,b,c=map(Vector,(a,b,c));return [tuple((1-t)**2*a+2*t*(1-t)*(b*2-(a+c)/2)*.5+2*t*(1-t)*b*.5+t*t*c) for t in[i/(n-1) for i in range(n)]]
def lathe(prof,m,par,sc=(1,.86,1),seg=36):
    bm=bmesh.new();R=[[bm.verts.new((r*math.cos(k*math.tau/seg),r*math.sin(k*math.tau/seg),h)) for k in range(seg)] for r,h in prof]
    for A,B in zip(R,R[1:]):
        for k in range(seg): bm.faces.new((A[k],A[(k+1)%seg],B[(k+1)%seg],B[k]))
    bm.faces.new(R[0][::-1]);bm.faces.new(R[-1]);o=mk('l',bm,m);o.scale=sc;o.parent=par;return o
def person(pos,face,kind='ali',phase=None,sit=False,wave=None,tea=False,ph=False,umbrella=False,suitcase=False,hat=False):
    N0=set(bpy.data.objects);root=bpy.data.objects.new('P',None);C.objects.link(root)
    W=kind=='w';top={'ali':swe,'suit':suit,'w':dress}[kind];bot={'ali':pant,'suit':suit,'w':legsk}[kind];sh=shoe if kind!='suit' else phone
    TH,SH=.26,.26;legs=[]
    for s,off in((1,0),(-1,math.pi)):
        if sit: a,k=1.42,1.42
        elif phase is None: a,k=(.02*s,.02)
        else:
            f=phase+off;A=.34 if W else .56;a=A*math.sin(f)+.06;k=.12+(.55 if W else .95)*max(0,math.cos(f+.25))**1.2
        kn=(TH*math.sin(a),-TH*math.cos(a));b=a-k;ft=(kn[0]+SH*math.sin(b),kn[1]-SH*math.cos(b));legs.append((s,kn,ft,b))
    hz=.5 if sit else -min(l[2][1] for l in legs)+.075
    root.location=(pos[0],pos[1],pos[2] if len(pos)>2 else 0);root.rotation_euler[2]=face
    for s,kn,ft,b in legs:
        y=(.085 if sit or W else .066)*s;tube(bend((0,y,hz),(kn[0],y,hz+kn[1]),(ft[0],y,hz+ft[1])) if not sit else [(0,y,hz-.02),(kn[0]-.05,y,hz+kn[1]),(kn[0],y,hz+kn[1]-.03),(kn[0]+.02,y,hz+kn[1]-.1),(ft[0]+.02,y,hz+ft[1]+.02)],.05 if W else .072,bot,root)
        o=sph((ft[0]+.05,y,hz+ft[1]-.02),.1,sh,(1.15,.62,.55),par=root,seg=20);o.rotation_euler[1]=0 if sit else max(-.5,min(.7,-b*.9))
    lean=0 if sit or phase is None else .05
    B=bpy.data.objects.new('B',None);C.objects.link(B);B.parent=root;B.location=(0,0,hz);B.rotation_euler[1]=lean
    if W:
        lathe([(.04,-.27),(.235,-.26),(.23,-.2),(.185,-.02),(.15,.12),(.155,.25),(.13,.36),(.07,.42)] if not sit else [(.19,-.05),(.15,.12),(.155,.25),(.13,.36),(.07,.42)],top,B)
    else:
        lathe([(.12,-.09),(.165,-.07),(.178,.02),(.172,.18),(.165,.3),(.135,.39),(.07,.44)],top,B)
        if kind=='ali': lathe([(.168,-.085),(.18,-.075),(.18,-.035),(.17,-.03)],mat('swe2','#2456B4',.8),B);lathe([(.075,.41),(.085,.425),(.08,.455),(.07,.46)],mat('swe2','#2456B4',.8),B)
        if kind=='suit':
            o=sph((.105,0,.3),.09,shirt,(.62,.55,1.25),par=B,seg=20);o=box((.165,0,.235),(.02,.045,.2),tie,.008,par=B);o.rotation_euler[1]=-.12;sph((.158,0,.355),.028,tie,par=B,seg=12)
    H=Vector((.015,0,.635));sph(tuple(H),.215,skin,(1,.98,1),par=B,seg=40);tube([(0,0,.38),(.005,0,.5)],.06,skin,B)
    # лицо
    for s in(-1,1):
        sph((H.x+.193,s*.075,H.z+.03),.024,eye,(.6,1,1.25),par=B,seg=14);sph((H.x+.02,s*.212,H.z-.01),.048,skin,(.7,.5,1),par=B,seg=14);sph((H.x+.175,s*.12,H.z-.055),.038,cheek,(.35,1,.8),par=B,seg=14)
        o=tube([(H.x+.2,s*.048,H.z+.1),(H.x+.196,s*.078,H.z+.104),(H.x+.182,s*.108,H.z+.09)],.0105,hair2 if W else hair,B)
    sph((H.x+.222,0,H.z-.015),.034,skin,par=B,seg=16)
    if W:
        sph((H.x-.03,0,H.z+.035),.228,hair2,(1,1.02,1),par=B,seg=36);sph((H.x-.13,0,H.z+.24),.095,hair2,par=B,seg=20);tube([(H.x+.2,-.03,H.z-.09),(H.x+.206,0,H.z-.098),(H.x+.2,.03,H.z-.09)],.011,tie,B)
        for s in(-1,1): sph((H.x+.02,s*.225,H.z-.07),.018,gold,par=B,seg=10)
    else:
        sph((H.x-.034,0,H.z+.042),.224,hair,(1,1.01,1),par=B,seg=36)
        for s in(-1,1): o=sph((H.x+.2,s*.04,H.z-.068),.05,hair,(.55,1.15,.5),par=B,seg=16);o.rotation_euler[0]=-s*.25
    if hat: cyl((H.x-.02,0,H.z+.13),.36,.025,straw,.01,par=B,seg=40);cyl((H.x-.02,0,H.z+.21),.2,.17,straw,.03,.17,par=B,seg=40);cyl((H.x-.02,0,H.z+.155),.204,.045,tie,.004,.2,par=B,seg=40)
    # руки
    UA,FA=.19,.18
    for s in(1,-1):
        S0=Vector((0,s*.155,.33))
        if sit and s==1 and wave is not None: E=S0+Vector((.04,.13,.1));Hn=E+Vector((.05,.03+.08*wave,.2))
        elif sit: E=S0+Vector((.09,s*.07,-.17));Hn=E+Vector((.17,-s*.05,.02))
        elif ph and s==1: E=S0+Vector((.12,.1,-.1));Hn=Vector((H.x+.07,.245,H.z-.02))
        elif umbrella and s==1: E=S0+Vector((.1,.05,-.12));Hn=E+Vector((.13,-.05,.14))
        elif phase is None: E=S0+Vector((-.01,s*.05,-UA));Hn=E+Vector((.05,0,-FA))
        elif suitcase and s==-1: E=S0+Vector((0,s*.05,-UA));Hn=E+Vector((.01,0,-FA))
        else:
            a=-(.35 if W else .62)*math.sin(phase+(0 if s==1 else math.pi));E=S0+Vector((UA*math.sin(a),s*.045,-UA*math.cos(a)));c=a+.62;Hn=E+Vector((FA*math.sin(c),0,-FA*math.cos(c)))
        tube(bend(S0,E,Hn),.052 if not W else .044,top,B);sph(tuple(Hn+(Hn-E).normalized()*.03),.052,skin,par=B,seg=18)
        if ph and s==1: o=box(tuple(Hn+Vector((.0,-.02,.03))),(.075,.022,.15),phone,.008,par=B);o.rotation_euler[1]=.35
        if suitcase and s==-1:
            q=Hn+Vector((.0,0,-.17));box(tuple(q),(.36,.12,.24),case,.025,par=B);tube([tuple(q+Vector((-.06,0,.12))),tuple(q+Vector((0,0,.165))),tuple(q+Vector((.06,0,.12)))],.012,shoe,B);[box(tuple(q+Vector((d,0,0))),(.03,.128,.248),straw,.006,par=B) for d in(-.1,.1)]
        if umbrella and s==1:
            tp=Hn+Vector((-.1,-.09,.83));tube([tuple(Hn-Vector((0,0,.05))),tuple(tp)],.011,shoe,B)
            bm=bmesh.new();n=8;R=.6;cp=bm.verts.new((0,0,.0));rings=[[bm.verts.new((R*u*math.cos(k*math.tau/16)*(1 if k%2==0 else .94),R*u*math.sin(k*math.tau/16)*(1 if k%2==0 else .94),-.3*u*u+(0 if k%2==0 else .025*u))) for k in range(16)] for u in(.3,.6,.85,1)]
            for k in range(16): bm.faces.new((cp,rings[0][k],rings[0][(k+1)%16]))
            for A,D2 in zip(rings,rings[1:]):
                for k in range(16): bm.faces.new((A[k],D2[k],D2[(k+1)%16],A[(k+1)%16]))
            bmesh.ops.recalc_face_normals(bm,faces=bm.faces);o=mk('um',bm,umb);o.location=tp;o.parent=B;so2=o.modifiers.new('s','SOLIDIFY');so2.thickness=.012;tube([tuple(tp),tuple(tp+Vector((0,0,.06)))],.012,gold,B)
    if tea: pass
    bpy.context.view_layer.update();return [o for o in bpy.data.objects if o not in N0]
def kill(L):
    for o in L:
        d=o.data;bpy.data.objects.remove(o,do_unlink=True)
        if d and d.users==0:(bpy.data.meshes if isinstance(d,bpy.types.Mesh) else bpy.data.curves).remove(d)
def cat(pos,face):
    N0=set(bpy.data.objects);r=bpy.data.objects.new('K',None);C.objects.link(r);r.location=pos;r.rotation_euler[2]=face
    lathe([(.04,0),(.13,.01),(.15,.07),(.135,.17),(.1,.26),(.06,.31)],catm,r,(1.05,.9,1));sph((.06,0,.14),.1,catw,(.75,.7,1.1),par=r,seg=24)
    sph((.05,0,.39),.125,catm,(1,1.08,.92),par=r,seg=32);sph((.135,0,.36),.05,catw,(.7,1.15,.75),par=r,seg=18);sph((.172,0,.378),.012,cheek,par=r,seg=10)
    for s in(-1,1):
        o=cyl((.03,s*.075,.51),.045,.09,catm,0,.004,seg=20,par=r);o.rotation_euler[0]=-s*.2;sph((.155,s*.048,.41),.017,eye,(.6,1,1.2),par=r,seg=12);sph((.11,s*.055,.025),.036,catw,(1.3,1,.8),par=r,seg=14)
    for z in(.13,.19,.25): sph((-.05,0,z),.115 if z<.2 else .09,catd,(1,1.02,.12),par=r,seg=24)
    tube([(-.1,.03,.03),(-.17,.1,.04),(-.17,.2,.03),(-.1,.27,.05),(-.03,.27,.12)],.03,catm,r);sph((-.03,.27,.125),.034,catd,par=r,seg=12)
    bpy.context.view_layer.update();return [o for o in bpy.data.objects if o not in N0]
def ferry(pos,face):
    N0=set(bpy.data.objects);r=bpy.data.objects.new('F',None);C.objects.link(r);r.location=pos;r.rotation_euler[2]=face
    def hull(l,w,z0,z1,m,sh=.0):
        n=22;pt=[]
        for i in range(n+1): u=i/n*2-1;ww=w/2*(1-max(0,(abs(u)-.42)/.58)**2.2);pt.append((u*l/2,ww))
        ring=pt+[(x,-y) for x,y in reversed(pt[1:-1])];bm=bmesh.new();A=[bm.verts.new((x*(1-sh),y*(1-sh*2),z0)) for x,y in ring];D=[bm.verts.new((x,y,z1)) for x,y in ring];k=len(ring)
        for i in range(k): bm.faces.new((A[i],A[(i+1)%k],D[(i+1)%k],D[i]))
        bm.faces.new(A[::-1]);bm.faces.new(D);bmesh.ops.recalc_face_normals(bm,faces=bm.faces);o=mk('h',bm,m,.01,smooth=False);o.parent=r
    hull(2.0,.62,-.02,.05,mat('hullr','#C8372F',.5),.05);hull(2.04,.64,.05,.2,mat('hullb','#1D2B45',.45));hull(2.06,.66,.2,.25,white)
    hull(1.7,.56,.25,.45,white);hull(1.78,.62,.45,.48,mat('deck','#E8B75A',.6));hull(1.3,.48,.48,.68,white);hull(1.4,.56,.68,.71,mat('deck','#E8B75A'))
    for z,n,l in((.355,13,1.36),(.585,10,1.02)):
        for i in range(n):
            for s in(-1,1): w=(.28 if z<.5 else .24);box((-l/2+l*i/(n-1),s*w,z),(.066,.012,.09),glass,.004,par=r)
    box((.42,0,.79),(.26,.3,.16),white,.02,par=r);box((.555,0,.81),(.012,.25,.07),glass,.003,par=r)
    cyl((-.12,0,.86),.075,.32,mat('fun','#F2B632',.5),.01,par=r);cyl((-.12,0,1.0),.078,.07,dark,.006,par=r);cyl((-.12,0,.86),.077,.05,red,.004,par=r)
    for s in(-1,1):
        for i in range(3): cyl((-.62+.2*i,s*.2,.73),.035,.035,tie,.01,par=r)
    cyl((-.86,0,.6),.008,.4,dark,0,par=r);box((-.93,0,.74),(.13,.006,.085),red,.002,par=r)
    bpy.context.view_layer.update();return [o for o in bpy.data.objects if o not in N0]
def gull(pos,face,f):
    N0=set(bpy.data.objects);r=bpy.data.objects.new('G',None);C.objects.link(r);r.location=pos;r.rotation_euler[2]=face
    sph((0,0,0),.1,white,(1.9,.8,.75),par=r,seg=24);sph((.18,0,.045),.07,white,(1.1,1,1),par=r,seg=20);cyl((.27,0,.035),.022,.08,gold,0,.003,par=r,seg=12).rotation_euler[1]=math.pi/2;poly([(-.15,-.03,0),(-.15,.03,0),(-.32,.08,.01),(-.32,-.08,.01)],[(0,1,2,3)],white).parent=r
    for s in(-1,1):
        sph((.22,s*.045,.07),.012,eye,par=r,seg=8);a=.75*math.sin(f);b=a-.55*math.cos(f)-.1
        p0=Vector((0,s*.04,.04));p1=p0+Vector((.02,s*.26*math.cos(a),.26*math.sin(a)));p2=p1+Vector((-.1,s*.3*math.cos(b),.3*math.sin(b)))
        o=poly([(p0.x+.09,p0.y,p0.z),(p0.x-.09,p0.y,p0.z),(p1.x-.1,p1.y,p1.z),(p1.x+.09,p1.y,p1.z)],[(0,1,2,3)],white,smooth=True);o.parent=r;o.modifiers.new('s','SOLIDIFY').thickness=.018
        o=poly([(p1.x+.09,p1.y,p1.z),(p1.x-.1,p1.y,p1.z),(p2.x-.05,p2.y,p2.z),(p2.x+.01,p2.y,p2.z)],[(0,1,2,3)],mat('gw','#AEBCCB',.7),smooth=True);o.parent=r;o.modifiers.new('s','SOLIDIFY').thickness=.018
    bpy.context.view_layer.update();return [o for o in bpy.data.objects if o not in N0]
def cloud(seed):
    random.seed(seed);N0=set(bpy.data.objects);cm=mat('cloud','#FFFFFF',1,spec=.05);L=[(-1.1,.32),(-.6,.55),(0,.72),(.62,.52),(1.1,.3)]
    for x,r in L: sph((x*.7+random.uniform(-.08,.08),x*.7+random.uniform(-.1,.1),r*.55),r*random.uniform(.9,1.08),cm,(1,1,.85),seg=40)
    for i in range(5): x=random.uniform(-.8,.8);sph((x*.7+.25,x*.7-.25,.2+random.uniform(0,.2)),random.uniform(.25,.4),cm,(1,1,.8),seg=32)
    bpy.context.view_layer.update();return [o for o in bpy.data.objects if o not in N0]
def shoes(x,y,face):
    for s in(-1,1):
        a=face+.12*s;dx_,dy_=-math.sin(face)*.075*s,math.cos(face)*.075*s
        o=sph((x+dx_,y+dy_,.07),.105,shoe,(1.2,.6,.58),seg=24);o.rotation_euler[2]=a;o=sph((x+dx_-math.cos(a)*.03,y+dy_-math.sin(a)*.03,.115),.055,phone,(1.15,.72,.4),seg=18);o.rotation_euler[2]=a
cat((3.95,-.55,.455),math.radians(-62))
PATH0,PATH1=Vector((-2.95,-1.35)),Vector((1.95,-.62));HD=math.atan2(.73,4.9);SEAT=(2.42,-.42);SFACE=math.radians(-40)
