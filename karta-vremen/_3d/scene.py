import bpy,math,random,sys
from mathutils import Vector,Matrix
import bmesh
random.seed(7)
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.preferences.addon_enable(module='cycles')
S=bpy.context.scene;S.render.engine='CYCLES'
C=bpy.context.collection
def hx(h):
    h=h.lstrip('#');c=[int(h[i:i+2],16)/255 for i in (0,2,4)];return tuple((x/12.92 if x<=.04045 else ((x+.055)/1.055)**2.4) for x in c)+(1,)
M={}
def mat(n,c,r=.75,em=0,emc=None,metal=0,bump=0,bs=8,spec=.35,trans=0):
    if n in M: return M[n]
    m=bpy.data.materials.new(n);m.use_nodes=True;b=m.node_tree.nodes['Principled BSDF'];b.inputs['Base Color'].default_value=hx(c);b.inputs['Roughness'].default_value=r;b.inputs['Metallic'].default_value=metal;b.inputs['Specular IOR Level'].default_value=spec
    if trans: b.inputs['Transmission Weight'].default_value=trans
    if em: b.inputs['Emission Color'].default_value=hx(emc or c);b.inputs['Emission Strength'].default_value=em
    if bump:
        t=m.node_tree;no=t.nodes.new('ShaderNodeTexNoise');no.inputs['Scale'].default_value=bs;no.inputs['Detail'].default_value=3;bp=t.nodes.new('ShaderNodeBump');bp.inputs['Strength'].default_value=bump;bp.inputs['Distance'].default_value=.05;t.links.new(no.outputs['Fac'],bp.inputs['Height']);t.links.new(bp.outputs['Normal'],b.inputs['Normal'])
    M[n]=m;return m
def fin(o,m,bev=0,seg=2,smooth=True):
    if m: o.data.materials.append(m)
    if smooth:
        for p in o.data.polygons:p.use_smooth=True
    if bev:
        b=o.modifiers.new('b','BEVEL');b.width=bev;b.segments=seg;b.limit_method='ANGLE';b.angle_limit=.6;b.harden_normals=True
    return o
def mk(n,bm,m,bev=0,loc=(0,0,0),smooth=True,seg=2):
    me=bpy.data.meshes.new(n);bm.to_mesh(me);bm.free();o=bpy.data.objects.new(n,me);o.location=loc;C.objects.link(o);return fin(o,m,bev,seg,smooth)
def box(c,s,m,bev=.02,rot=0,n='b',par=None):
    bm=bmesh.new();bmesh.ops.create_cube(bm,size=1);bmesh.ops.scale(bm,vec=s,verts=bm.verts);o=mk(n,bm,m,bev,c);o.rotation_euler[2]=rot
    if par:o.parent=par
    return o
def cyl(c,r,h,m,bev=.01,r2=None,seg=32,n='c',par=None,axis=None):
    bm=bmesh.new();bmesh.ops.create_cone(bm,cap_ends=True,segments=seg,radius1=r,radius2=r if r2 is None else r2,depth=h);o=mk(n,bm,m,bev,c)
    if axis=='x':o.rotation_euler[1]=math.pi/2
    if axis=='y':o.rotation_euler[0]=math.pi/2
    if par:o.parent=par
    return o
def sph(c,r,m,sc=(1,1,1),n='s',par=None,seg=32):
    bm=bmesh.new();bmesh.ops.create_uvsphere(bm,u_segments=seg,v_segments=seg//2,radius=r);bmesh.ops.scale(bm,vec=sc,verts=bm.verts);o=mk(n,bm,m,0,c)
    if par:o.parent=par
    return o
def poly(vs,fs,m,bev=0,n='p',loc=(0,0,0),smooth=False):
    bm=bmesh.new();v=[bm.verts.new(x) for x in vs];[bm.faces.new([v[i] for i in f]) for f in fs];bmesh.ops.recalc_face_normals(bm,faces=bm.faces);return mk(n,bm,m,bev,loc,smooth=smooth or bev>0)
def curve(pts,r,m,n='cv',par=None,cyc=False):
    cu=bpy.data.curves.new(n,'CURVE');cu.dimensions='3D';cu.bevel_depth=r;cu.bevel_resolution=3;s=cu.splines.new('BEZIER');s.bezier_points.add(len(pts)-1)
    for p,q in zip(s.bezier_points,pts):p.co=q;p.handle_left_type=p.handle_right_type='AUTO'
    s.use_cyclic_u=cyc;o=bpy.data.objects.new(n,cu);C.objects.link(o);cu.materials.append(m);
    if par:o.parent=par
    return o
def text(t,c,size,m,rot=(math.pi/2,0,0),ext=.012,n='t'):
    cu=bpy.data.curves.new(n,'FONT');cu.body=t;cu.size=size;cu.extrude=ext;cu.align_x='CENTER';cu.align_y='CENTER'
    try:cu.font=FONT
    except Exception:pass
    o=bpy.data.objects.new(n,cu);o.location=c;o.rotation_euler=rot;C.objects.link(o);cu.materials.append(m);return o
import os
FONT=bpy.data.fonts.load('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf') if os.path.exists('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf') else None
# ---------- материалы
stone=mat('stone','#E9DCC4',.85,bump=.12,bs=14);stone2=mat('stone2','#DCCBAC',.85,bump=.12,bs=14);stone3=mat('stone3','#F1E7D3',.85);edge=mat('edge','#CDBB9B',.8,bump=.15,bs=10);earth=mat('earth','#B98A63',.95,bump=.3,bs=6);earth2=mat('earth2','#8F6448',.95,bump=.3,bs=5)
coral=mat('coral','#F0745A',.8,bump=.05,bs=30);cream=mat('cream','#FFF4E1',.6);teal=mat('teal','#15606B',.45);must=mat('must','#F6C66B',.8,bump=.05,bs=30);blue=mat('blue','#6FB6C9',.8);roof=mat('roof','#C85A3A',.75);roof2=mat('roof2','#B24C31',.75);wood=mat('wood','#9A6441',.6);wood2=mat('wood2','#6E4530',.6);red=mat('red','#D23B34',.5);white=mat('white','#FFFFFF',.45);dark=mat('dark','#26303F',.4);gold=mat('gold','#F2B632',.35);grn=mat('grn','#5E9E6A',.9,bump=.6,bs=7);grn2=mat('grn2','#43805A',.9,bump=.6,bs=7);grn3=mat('grn3','#86B96B',.9,bump=.6,bs=7);clay=mat('clay','#C9704A',.8);pink=mat('pink','#F0567A',.7);iron=mat('iron','#2F4A4E',.45,metal=.3)
glass=mat('winglass','#2C5F70',.12,spec=.8);lampm=mat('lampglass','#FFF1C9',.3);tea=mat('tea','#A8330F',.1,spec=.8);tglass=mat('tglass','#F6FBFF',.05,trans=.92,spec=.6);bulb=mat('bulb','#FFE3A0',.3)
# море
sea=bpy.data.materials.new('sea');sea.use_nodes=True;t=sea.node_tree;b=t.nodes['Principled BSDF'];b.inputs['Base Color'].default_value=hx('#2C9DB4');b.inputs['Roughness'].default_value=.12;b.inputs['Specular IOR Level'].default_value=.6
co=t.nodes.new('ShaderNodeTexCoord');mp=t.nodes.new('ShaderNodeMapping');mp.inputs['Scale'].default_value=(1.6,.9,1);no=t.nodes.new('ShaderNodeTexNoise');no.inputs['Scale'].default_value=2.1;no.inputs['Detail'].default_value=4;bp=t.nodes.new('ShaderNodeBump');bp.inputs['Strength'].default_value=.55;bp.inputs['Distance'].default_value=.16
t.links.new(co.outputs['Object'],mp.inputs['Vector']);t.links.new(mp.outputs['Vector'],no.inputs['Vector']);t.links.new(no.outputs['Fac'],bp.inputs['Height']);t.links.new(bp.outputs['Normal'],b.inputs['Normal'])
cr=t.nodes.new('ShaderNodeValToRGB');cr.color_ramp.elements[0].position=.38;cr.color_ramp.elements[0].color=hx('#1F87A3');cr.color_ramp.elements[1].position=.72;cr.color_ramp.elements[1].color=hx('#63CBD3');t.links.new(no.outputs['Fac'],cr.inputs['Fac']);t.links.new(cr.outputs['Color'],b.inputs['Base Color'])
seaside=mat('seaside','#1C7F9B',.15,spec=.6);sand=mat('sand','#E6CF9D',.95,bump=.3,bs=9)
# ---------- остров
X0,X1,Y0,Y1,Q=-5,5,-5,5,-2.55
box((( Q+X1)/2,0,-.62),(X1-Q,10,.86),earth,.06);box(((Q+X1)/2,0,-1.2),(X1-Q-.0,10,.42),earth2,.08)
box(((X0+Q)/2,0,-.72),(Q-X0,9.96,.88),seaside,.05);o=box(((X0+Q)/2,0,-.3),(Q-X0,9.96,.1),sea,.02);box(((X0+Q)/2,0,-1.26),(Q-X0,9.98,.3),sand,.08)
# мостовая
nx,ny=15,19;tx=(X1-Q-.34)/nx;ty=10/ny
for i in range(nx):
    for j in range(ny):
        off=(j%2)*.5*tx;x=Q+.34+tx*(i+.5)+off
        w=tx
        if x+tx/2>X1: w=tx-(x+tx/2-X1);x=X1-w/2
        if w<.06: continue
        box((x,Y0+ty*(j+.5),-.1+random.uniform(-.008,.008)),(w-.018,ty-.018,.22),random.choice([stone,stone,stone2,stone3]),.022)
    pass
for j in range(1,ny,2): box((Q+.34+tx*.25,Y0+ty*(j+.5),-.1),(tx*.5-.018,ty-.018,.22),stone2,.02)
for j in range(10): box((Q+.16,Y0+.5+j,-.16),(.36,.985,.42),edge,.035)
for y in (-3.4,-.2,2.2): cyl((Q+.17,y,.13),.075,.2,iron,.02);sph((Q+.17,y,.25),.1,iron,(1,1,.6))
# пирс
for k in range(7): box((Q-.52,-1.95+k*.2,-.06),(1.0,.17,.05),wood,.012)
for (x,y) in ((-3.0,-2.0),(-3.0,-.75),(-3.52,-2.0),(-3.52,-.75)): cyl((x,y,-.3),.05,.62,wood2,.01)
# ---------- окно/дверь
def window(x,y,z,w,h,face='y',sh=None,fl=False,sl=.24):
    a=0 if face=='y' else math.pi/2;R=Matrix.Rotation(a,3,'Z');P=Vector((x,y,z));f=lambda dx,dy,dz:tuple(P+R@Vector((dx,dy,dz)))
    def bx(d,s,m,bv=.012): return box(f(*d),s,m,bv,a)
    bx((0,-.02,0),(w+.12,.08,h+.12),cream);bx((0,-.045,0),(w,.06,h),glass,.004);bx((0,-.08,0),(.035,.03,h),cream,.006);bx((0,-.08,h*.12),(w,.03,.035),cream,.006);bx((0,-.09,-h/2-.08),(w+sl,.17,.055),cream)
    if sh:
        for s in(-1,1):
            bx((s*(w/2+.17),-.045,0),(.2,.05,h+.06),sh,.012)
            for q in range(5): bx((s*(w/2+.17),-.075,-h/2+.1+q*(h-.18)/4),(.15,.02,.035),sh,.005)
    if fl:
        bx((0,-.17,-h/2+.02),(w+.1,.14,.12),clay)
        for q in range(7): c=f(-w/2+q*w/6,-.18+random.uniform(-.03,.03),-h/2+.13+random.uniform(0,.05));sph(c,.065,random.choice([pink,red,pink]),seg=12);sph((c[0],c[1],c[2]-.05),.06,grn2,seg=10)
# ---------- главный дом
hx0,hx1,hy0,hy1,H=-.55,2.75,1.35,4.35,4.35;cx,cy=(hx0+hx1)/2,(hy0+hy1)/2
box((cx,cy,H/2),(hx1-hx0,hy1-hy0,H),coral,.05);box((cx,cy,.18),(hx1-hx0+.1,hy1-hy0+.1,.38),stone3,.03);box((cx,cy,1.72),(hx1-hx0+.09,hy1-hy0+.09,.09),cream,.02);box((cx,cy,H-.04),(hx1-hx0+.22,hy1-hy0+.22,.16),cream,.03)
def hip(x0,x1,y0,y1,z,h,ov,m,m2):
    x0-=ov;x1+=ov;y0-=ov;y1+=ov;cx=(x0+x1)/2;cy=(y0+y1)/2;L=min(x1-x0,y1-y0)/2*.98
    if (x1-x0)>(y1-y0): a,b=(x0+L,cy,z+h),(x1-L,cy,z+h)
    else:a,b=(cx,y0+L,z+h),(cx,y1-L,z+h)
    vs=[(x0,y0,z),(x1,y0,z),(x1,y1,z),(x0,y1,z),a,b]
    fs=[(0,1,5,4),(1,2,5),(2,3,4,5),(3,0,4),(0,3,2,1)] if (x1-x0)>(y1-y0) else [(0,1,4),(1,2,5,4),(2,3,5),(3,0,4,5),(0,3,2,1)]
    poly(vs,fs,m,.03)
    # черепица: ряды валиков вдоль ската
    def rows(p0,p1,q0,q1,k):
        p0,p1,q0,q1=map(Vector,(p0,p1,q0,q1));n=int((p1-p0).length/k)
        for i in range(n+1):
            u=i/n;A=p0.lerp(p1,u)
            # верх по прямой наверх
            d=(q0.lerp(q1,.5)-p0.lerp(p1,.5));e=(p1-p0).normalized();up=d-e*d.dot(e)
            lim=1.0
            le=(A-p0).length;re=(p1-A).length;ql=(q0-p0).dot(e);qr=(p1-q1).dot(e)
            if ql>1e-4: lim=min(lim,le/ql)
            if qr>1e-4: lim=min(lim,re/qr)
            if lim<.06: continue
            B=A+up*lim;off=Vector((0,0,.015));c=cylb(A+off,B+off,.038,random.choice([m,m,m2]))
    rows(vs[0],vs[1],vs[4],vs[5] if (x1-x0)>(y1-y0) else vs[4],.115);rows(vs[1],vs[2],vs[5] if (x1-x0)>(y1-y0) else vs[4],vs[5],.115)
    for s,e in ((0,4),(1,5 if (x1-x0)>(y1-y0) else 4),(2,5),(4,5)): cylb(Vector(vs[s])+Vector((0,0,.03)),Vector(vs[e])+Vector((0,0,.03)),.06,m2)
def cylb(a,b,r,m):
    d=b-a;o=cyl(tuple((a+b)/2),r,d.length,m,0,seg=10);o.rotation_mode='QUATERNION';o.rotation_quaternion=d.to_track_quat('Z','Y');return o
hip(hx0,hx1,hy0,hy1,H+.03,1.05,.26,roof,roof2)
box((2.05,3.4,H+.95),(.32,.32,.95),coral,.02);box((2.05,3.4,H+1.45),(.42,.42,.09),cream,.02)
# дверь
dx=.28;box((dx,hy0-.03,.98),(.86,.12,1.72),cream,.02);D=box((dx,hy0-.08,.93),(.66,.09,1.5),teal,.015,n='door')
for z,h in((1.22,.62),(.5,.42)):
    for s in(-1,1): box((dx+s*.155,hy0-.13,z),(.22,.03,h),mat('teal2','#1E7683',.45),.012)
sph((dx+.24,hy0-.16,.9),.035,gold,seg=12);box((dx,hy0-.24,.09),(1.05,.36,.18),stone3,.02);box((dx,hy0-.55,.045),(1.2,.34,.09),stone2,.02)
mt=box((dx,hy0-.95,.02),(.92,.46,.035),mat('mat','#9E2F2B',.95),.012);box((dx,hy0-.95,.034),(.76,.32,.02),mat('mat2','#E8B75A',.95),.006);box((dx,hy0-.95,.042),(.66,.23,.02),mat('mat','#9E2F2B'),.005)
box((-.3,hy0-.03,1.32),(.24,.04,.17),teal,.015);text('12',(-.3,hy0-.055,1.32),.14,cream,ext=.004)
# чайная с маркизой
sx=1.78;box((sx,hy0-.02,.95),(1.42,.09,1.16),cream,.02);box((sx,hy0-.05,.98),(1.24,.08,.96),glass,.01);box((sx,hy0-.1,.98),(.04,.03,.96),cream,.006)
for i in range(8):
    x=sx-.8+.2*i+.1;poly([(x-.1,hy0-.02,1.66),(x+.1,hy0-.02,1.66),(x+.1,hy0-.72,1.36),(x-.1,hy0-.72,1.36),(x-.1,hy0-.72,1.22),(x+.1,hy0-.72,1.22),(x-.1,hy0-.02,1.62),(x+.1,hy0-.02,1.62),(x-.1,hy0-.69,1.22),(x+.1,hy0-.69,1.22),(x-.1,hy0-.69,1.33),(x+.1,hy0-.69,1.33)],[(0,1,2,3),(3,2,5,4),(4,5,9,8),(8,9,11,10),(10,11,7,6),(6,7,1,0)],red if i%2==0 else cream)
# эркер
ex,ew=1.75,1.62;box((ex,hy0-.24,2.72),(ew,.62,1.62),cream,.03);box((ex,hy0-.24,1.88),(ew+.12,.7,.12),wood2,.02);box((ex,hy0-.24,3.56),(ew+.2,.78,.13),wood2,.02)
for s in(-.6,.6): poly([(ex+s-.05,hy0,1.45),(ex+s+.05,hy0,1.45),(ex+s+.05,hy0,1.84),(ex+s-.05,hy0,1.84),(ex+s-.05,hy0-.45,1.84),(ex+s+.05,hy0-.45,1.84)],[(0,1,2,3),(3,2,5,4),(0,4,5,1),(0,3,4),(1,5,2)],wood2)
for i in(-1,0,1): window(ex+i*.5,hy0-.54,2.78,.33,.98,sl=.14)
window(ex+ew/2,hy0-.24,2.78,.3,.98,'x')
window(.12,hy0,2.75,.5,.92,'y',teal,True)
for z,fl in((2.75,True),(1.02,False)):
    for y in(2.15,3.5): window(hx1,y,z,.5,.86,'x',teal,fl)
# плющ
for i in range(95):
    u=random.random();z=.3+u*3.7;y=hy1-.12-random.random()*(.62-.35*u);sph((hx1+.05+random.random()*.06,y,z),random.uniform(.06,.13),random.choice([grn,grn2,grn3]),seg=8)
# ---------- жёлтый дом
bx0,bx1,by0,by1,BH=3.35,4.8,2.75,4.8,2.95;ccx,ccy=(bx0+bx1)/2,(by0+by1)/2
box((ccx,ccy,BH/2),(bx1-bx0,by1-by0,BH),must,.05);box((ccx,ccy,.16),(bx1-bx0+.08,by1-by0+.08,.34),stone3,.03);box((ccx,ccy,BH-.03),(bx1-bx0+.18,by1-by0+.18,.14),cream,.02);hip(bx0,bx1,by0,by1,BH+.03,.8,.2,roof,roof2)
window(bx1,3.3,2.05,.4,.72,'x',mat('sage','#6C9A8B',.6),True);window(bx1,4.25,2.05,.4,.72,'x',mat('sage','#6C9A8B',.6));box((bx1+.03,3.78,.78),(.1,.62,1.3),cream,.02);box((bx1+.06,3.78,.74),(.08,.48,1.18),wood2,.015);window(ccx,by0,2.05,.42,.72,'y',mat('sage','#6C9A8B',.6))
# ---------- башня
gx,gy=-1.62,3.75
K0=len(C.objects)
cyl((gx,gy,.25),1.0,.5,edge,.08,.86);TW=mat('tower','#EADBC0',.9,bump=.35,bs=11);cyl((gx,gy,2.75),.66,5.0,TW,.02,.6,48);cyl((gx,gy,5.3),.74,.16,stone3,.02,seg=48);cyl((gx,gy,5.72),.58,.8,TW,.02,seg=48);cyl((gx,gy,6.14),.68,.1,stone3,.02,seg=48);cyl((gx,gy,6.85),.64,1.36,mat('tcone','#5D7F8C',.6),.01,.02,48);cyl((gx,gy,7.65),.02,.32,gold,0);sph((gx,gy,7.82),.045,gold,seg=12)
for k in range(24):
    a=k*math.tau/24;cyl((gx+.71*math.cos(a),gy+.71*math.sin(a),5.5),.012,.26,iron,0,seg=6)
curve([(gx+.71*math.cos(k*math.tau/16),gy+.71*math.sin(k*math.tau/16),5.63) for k in range(16)],.018,iron,cyc=True)
for z,n in((5.72,10),(4.35,8),(3.0,8),(1.7,8)):
    for k in range(n):
        a=k*math.tau/n+.2;r=.585 if z>5 else .66-(z-.25)*.012-.0;o=box((gx+r*math.cos(a),gy+r*math.sin(a),z),(.05,.13,.3 if z<5 else .36),glass,.01,a);o.rotation_euler[2]=a
for o in list(C.objects)[K0:]:
    if o.location.z>1.0 or o.type=='CURVE':
        if o.type=='CURVE': o.location.z-=1.35
        elif o.location.z>4.9: o.location.z-=1.35
        elif abs(o.location.z-2.75)<.01 and abs(o.location.x-gx)<.01: o.location.z-=.675;o.scale.z=.73
        elif abs(o.location.z-4.35)<.01: o.location.z=3.45
        elif abs(o.location.z-3.0)<.01: o.location.z=2.3
        elif abs(o.location.z-1.7)<.01: o.location.z=1.2
# кипарисы и кусты
for (x,y,h) in((-2.1,2.4,1.5),(-1.15,2.55,1.15),(-2.2,4.75,1.7)):
    cyl((x,y,.12),.05,.3,wood2,0);sph((x,y,.2+h*.52),.5,grn2,(.46,.46,h*.95))
for (x,y,r) in((-1.75,2.75,.24),(-1.45,2.3,.2),(-.85,2.25,.2)): sph((x,y,r*.7),r,random.choice([grn,grn3]),(1,1,.85))
# ---------- платан
tx0,ty0=4.25,1.55;cyl((tx0,ty0,.75),.13,1.5,wood,.01,.09);curve([(tx0,ty0,1.2),(tx0+.2,ty0+.1,1.6),(tx0+.42,ty0+.12,1.95)],.05,wood);curve([(tx0,ty0,1.25),(tx0-.2,ty0-.1,1.7),(tx0-.4,ty0-.16,2.0)],.05,wood)
for (x,y,z,r,m) in((0,0,2.35,.72,grn),(.5,.12,2.1,.5,grn2),(-.5,-.15,2.15,.52,grn3),(.12,-.42,2.05,.46,grn),(-.1,.42,2.2,.5,grn2),(.22,-.05,2.85,.45,grn3),(-.3,.1,2.7,.44,grn)):
    o=sph((tx0+x,ty0+y,z),r,m,(1,1,.88),seg=40);d=o.modifiers.new('d','DISPLACE');tt=bpy.data.textures.new('n','CLOUDS');tt.noise_scale=.22;d.texture=tt;d.strength=.13
cyl((tx0,ty0,.03),.42,.08,edge,.02);cyl((tx0,ty0,.05),.34,.08,earth2,.01)
# ---------- фонари
def lamp(x,y,h=2.5):
    cyl((x,y,.1),.13,.2,iron,.02,.09);cyl((x,y,h/2),.035,h,iron,0);sph((x,y,.24),.07,iron,seg=12);cyl((x,y,h+.02),.1,.05,iron,.01);cyl((x,y,h+.2),.1,.32,lampm,.01,.15,seg=6);cyl((x,y,h+.44),.19,.16,iron,.01,.03,seg=6);sph((x,y,h+.55),.035,gold,seg=10)
    return (x,y,h+.2)
L1=lamp(-2.05,.75);L2=lamp(4.72,-.2)
# гирлянда
def garl(a,b,sag,n):
    a,b=Vector(a),Vector(b);pts=[a.lerp(b,i/12)-Vector((0,0,sag*4*(i/12)*(1-i/12))) for i in range(13)];curve([tuple(p) for p in pts],.008,dark)
    for i in range(1,n): u=i/n;p=a.lerp(b,u)-Vector((0,0,sag*4*u*(1-u)+.07));sph(tuple(p),.05,bulb,seg=12)
garl((L2[0],L2[1],2.75),(2.72,1.3,3.45),.4,13)
# ---------- стол и чай
T=(3.1,-.95);cyl((T[0],T[1],.6),.5,.05,wood,.015,seg=48);cyl((T[0],T[1],.3),.05,.58,wood2,.01);cyl((T[0],T[1],.03),.26,.05,wood2,.02)
cyl((T[0],T[1],.632),.36,.012,mat('cloth','#F7F1E4',.9),.004,seg=48)
def stool(x,y):
    cyl((x,y,.42),.2,.07,red,.025);[cylb(Vector((x+.13*math.cos(a),y+.13*math.sin(a),.4)),Vector((x+.18*math.cos(a),y+.18*math.sin(a),.0)),.022,wood2) for a in(.8,2.37,3.94,5.5)]
stool(3.95,-.55);stool(2.42,-.42)
def teaglass(x,y,z=.64):
    prof=[(.0,0),(.045,0),(.05,.02),(.042,.07),(.058,.13),(.056,.135),(.04,.072),(.045,.025),(0,.018)]
    def rev(pr,m,n):
        bm=bmesh.new();seg=28;rings=[[bm.verts.new((r*math.cos(k*math.tau/seg),r*math.sin(k*math.tau/seg),h)) for k in range(seg)] if r>0 else [bm.verts.new((0,0,h))] for r,h in pr]
        for A,B in zip(rings,rings[1:]):
            for k in range(seg):
                a=A[k%len(A)];b=A[(k+1)%len(A)];c=B[(k+1)%len(B)];d=B[k%len(B)];f=[];[f.append(v) for v in(a,b,c,d) if v not in f]
                if len(f)>2: bm.faces.new(f)
        bmesh.ops.recalc_face_normals(bm,faces=bm.faces);o=mk(n,bm,m,0,(x,y,z));return o
    a=cyl((x,y,z+.006),.1,.012,white,.004);b=rev([(k*1.55,h*1.55+.012) for k,h in prof],tglass,'tg');c=rev([(0,.03),(.06,.032),(.056,.1),(.075,.165),(0,.165)],tea,'tt');return [a,b,c]
teaglass(T[0]-.2,T[1]-.06)
G2=teaglass(T[0]+.12,T[1]-.24)
# чайник
sph((T[0]+.12,T[1]+.17,.72),.12,mat('pot','#D8E2E6',.2,metal=.8),(1,1,.8));sph((T[0]+.12,T[1]+.17,.88),.085,mat('pot2','#FFFFFF',.3),(1,1,.85));sph((T[0]+.12,T[1]+.17,.965),.02,red,seg=10);curve([(T[0]+.22,T[1]+.17,.71),(T[0]+.3,T[1]+.17,.76),(T[0]+.33,T[1]+.17,.83)],.017,mat('pot','#D8E2E6'))
curve([(T[0]-.12+.07*math.cos(a),T[1]+.2+.07*math.sin(a),.662) for a in(0,1.05,2.1,3.14,4.2,5.25)],.026,mat('simit','#C27B33',.7),cyc=True)
# тележка с симитами
kx,ky=.75,-3.85
box((kx,ky,.62),(1.15,.62,.42),red,.03);box((kx,ky,.4),(1.2,.66,.05),cream,.01);box((kx,ky,1.05),(1.05,.54,.42),tglass,.01);box((kx,ky,.86),(1.12,.6,.04),cream,.01);box((kx,ky,1.3),(1.32,.8,.05),cream,.01)
for i in range(6): box((kx-.55+.22*i,ky,1.36),(.21,.82,.07),red if i%2==0 else cream,.02)
for s in(-1,1):
    o=cyl((kx+.32*s,ky-.36,.24),.24,.05,wood2,.01,axis='y');cyl((kx+.32*s,ky-.37,.24),.18,.06,cream,.01,axis='y');cyl((kx+.32*s,ky-.38,.24),.05,.08,gold,.01,axis='y')
for i in range(9): x=kx-.4+(i%3)*.3+random.uniform(-.03,.03);z=.9+(i//3)*.045;curve([(x+.075*math.cos(a),ky+random.uniform(-.1,.1)*.2+.075*math.sin(a),z) for a in(0,1.05,2.1,3.14,4.2,5.25)],.024,mat('simit','#C27B33',.7),cyc=True)
text('SİMİT',(kx,ky-.325,.63),.23,cream)
# горшки
def pot(x,y,s=1,k=0):
    cyl((x,y,.14*s),.11*s,.28*s,clay,.015,.16*s);[sph((x+random.uniform(-.12,.12)*s,y+random.uniform(-.12,.12)*s,(.36+random.uniform(0,.14))*s),.085*s,random.choice([grn,grn2]) if q%2 else random.choice([pink,red,gold][k:k+1] or [pink]),seg=10) for q in range(13)]
pot(-.35,1.02,1,0);pot(2.62,1.0,1.1,1);pot(2.98,1.75,1,0);pot(4.65,2.35,1.1,1);pot(-.9,-4.5,1.15,0);pot(4.6,-4.6,1.3,1);pot(4.05,-4.65,1,2)
# вывеска ÇAY
box((sx,hy0-.13,1.76),(.0001,.0001,.0001),cream,0)
cylb(Vector((2.72,1.32,1.62)),Vector((3.3,1.32,1.62)),.018,iron) if False else None
# маяк-буй и лодка
bh=mat('boat','#2E6FB5',.5)
def boat(x,y,l,w,rot,m,m2,z=-.24):
    bm=bmesh.new();n=14;top=[];bot=[]
    for i in range(n+1):
        u=i/n*2-1;ww=w/2*(1-abs(u)**2.6);top.append((u*l/2,ww,.16+.07*u*u));bot.append((u*l/2*.86,ww*.6,0))
    ring=lambda a:[(x,y,z) for x,y,z in a]+[(x,-y,z) for x,y,z in reversed(a[1:-1])]
    A=[bm.verts.new(v) for v in ring(top)];B=[bm.verts.new(v) for v in ring(bot)];N=len(A)
    for i in range(N): bm.faces.new((A[i],A[(i+1)%N],B[(i+1)%N],B[i]))
    bm.faces.new(B);inn=[bm.verts.new((v.co.x*.88,v.co.y*.78,v.co.z-.07)) for v in A]
    for i in range(N): bm.faces.new((A[i],inn[i],inn[(i+1)%N],A[(i+1)%N]))
    bm.faces.new(inn);bmesh.ops.recalc_face_normals(bm,faces=bm.faces);o=mk('boat',bm,m,.008,(x,y,z));o.rotation_euler[2]=rot;return o
boat(-3.15,1.35,1.0,.42,1.45,bh,None);box((-3.15,1.35,-.1),(.34,.14,.025),wood,.005,1.45)
# ---------- камера
cam=bpy.data.cameras.new('cam');cam.type='ORTHO';co=bpy.data.objects.new('cam',cam);C.objects.link(co);S.camera=co
AZ,EL=math.radians(-45),math.radians(30)
d=Vector((math.cos(EL)*math.cos(AZ),math.cos(EL)*math.sin(AZ),math.sin(EL)));LOOK=Vector((0,0,1.5));co.location=LOOK+d*30;co.rotation_euler=(-d).to_track_quat('-Z','Y').to_euler();cam.ortho_scale=14.6;cam.clip_end=100
bpy.context.view_layer.update()
# ---------- свет
W=bpy.data.worlds.new('w');S.world=W;W.use_nodes=True;bgn=W.node_tree.nodes['Background']
sun=bpy.data.lights.new('sun','SUN');so=bpy.data.objects.new('sun',sun);C.objects.link(so)
fill=bpy.data.lights.new('fill','AREA');fo=bpy.data.objects.new('fill',fill);C.objects.link(fo);fill.size=14
PL=[]
for i,(p,e) in enumerate([(L1,38),(L2,38),((sx,hy0-.5,1.0),14),((T[0],T[1]+.2,2.3),10),((dx,hy0-.45,1.9),7)]):
    l=bpy.data.lights.new('pl%d'%i,'POINT');l.color=hx('#FFC777')[:3];l.shadow_soft_size=.12;lo=bpy.data.objects.new('pl%d'%i,l);lo.location=p;C.objects.link(lo);PL.append((l,e))
def light(k):
    # az: откуда солнце, el, сила, цвет, мир, сила мира, заливка, окна
    T={'noon':(200,52,4.3,'#FFF3DC','#BFE3F5',.85,60,0),'dusk':(192,32,4.2,'#FFB27A','#F3BFB4',.74,60,1.0),'mist':(200,60,1.1,'#E9EEF4','#C9D3DE',1.0,70,.7),'dawn':(208,34,3.3,'#FFC6A6','#CDBDEB',.8,60,.5),'night':(200,50,1.15,'#A9C2FF','#3A5490',.95,60,3.2),'rain':(200,60,.95,'#CBD6E6','#9DB0CC',.9,65,1.7)}[k]
    a,e=math.radians(T[0]),math.radians(T[1]);v=Vector((math.cos(e)*math.cos(a),math.cos(e)*math.sin(a),math.sin(e)));so.rotation_euler=(-v).to_track_quat('-Z','Y').to_euler();sun.energy=T[2];sun.color=hx(T[3])[:3];sun.angle=math.radians(3 if k in('noon','dusk','dawn') else 14)
    bgn.inputs[0].default_value=hx(T[4]);bgn.inputs[1].default_value=T[5]
    fo.location=(9,-9,10);fo.rotation_euler=(Vector((9,-9,8))).to_track_quat('Z','Y').to_euler();fill.energy=T[6]*2.2;fill.color=hx(T[4])[:3]
    g=T[7];gn=M['winglass'].node_tree.nodes['Principled BSDF'];gn.inputs['Emission Color'].default_value=hx('#FFC56B');gn.inputs['Emission Strength'].default_value=g*.95
    for n,s in(('lampglass',5),('bulb',7)): x=M[n].node_tree.nodes['Principled BSDF'];x.inputs['Emission Color'].default_value=hx('#FFD07A');x.inputs['Emission Strength'].default_value=min(g,2.2)*s*.6
    for l,en in PL: l.energy=en*min(1.0,g/3.2)**1.3 if g>.6 else 0
S.render.film_transparent=True;S.cycles.use_denoising=True;S.cycles.max_bounces=5;S.cycles.transmission_bounces=4;S.cycles.transparent_max_bounces=6;S.cycles.use_adaptive_sampling=True;S.cycles.adaptive_threshold=.03
try:S.view_settings.view_transform='AgX';S.view_settings.look='AgX - Medium High Contrast'
except Exception as ex:print(ex)
S.render.image_settings.file_format='PNG';S.render.image_settings.color_mode='RGBA';S.render.threads_mode='AUTO'
def render(p,w,h,smp,border=None):
    S.render.resolution_x=w;S.render.resolution_y=h;S.render.resolution_percentage=100;S.cycles.samples=smp;S.render.filepath=p
    if border:S.render.use_border=True;S.render.use_crop_to_border=True;S.render.border_min_x,S.render.border_min_y,S.render.border_max_x,S.render.border_max_y=border
    else:S.render.use_border=False
    bpy.ops.render.render(write_still=True)
