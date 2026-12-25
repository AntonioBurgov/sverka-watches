# Часовниците на „Сверка". Единица = радиусът на корпуса.
#   blender -b -P tools/watch.py -- layers [име ...]      пластовете отгоре (верижка, корпус, циферблат, знаци, стрелки) -> render/w
#   blender -b -P tools/watch.py -- angle [модел ...]     всеки модел под ъгъл -> render/img
#   blender -b -P tools/watch.py -- explode 0-59 [ширина] часовникът се разглобява -> render/x
#   blender -b -P tools/watch.py -- macro                 циферблатът отблизо
import bpy, sys, os, math, random
import numpy as np
from mathutils import Vector, Matrix, Euler
A = sys.argv[sys.argv.index('--')+1:]; MODE = A[0]
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); OUT = ROOT+'/render/'
S = int(os.environ.get('SAMPLES', 96))
bpy.ops.wm.read_factory_settings(use_empty=True); sc = bpy.context.scene; r = sc.render
r.engine = 'CYCLES'; cy = sc.cycles
try:
    p = bpy.context.preferences.addons['cycles'].preferences; p.compute_device_type = 'METAL'; p.get_devices()
    for d in p.devices: d.use = True
    cy.device = 'GPU'
except Exception as e: print('CPU', e)
cy.samples = S; cy.use_denoising = True; cy.max_bounces = 10; cy.transparent_max_bounces = 16; cy.sample_clamp_indirect = 6
sc.view_settings.view_transform = 'AgX'; sc.view_settings.look = 'AgX - Medium High Contrast'; r.film_transparent = True
r.image_settings.file_format = 'PNG'; r.image_settings.color_mode = 'RGBA'; r.image_settings.color_depth = '8'

def lin(h): h = h.lstrip('#'); c = [int(h[i:i+2], 16)/255 for i in (0, 2, 4)]; return tuple(x/12.92 if x < .04045 else ((x+.055)/1.055)**2.4 for x in c)+(1,)
def clamp(x, a=0, b=1): return max(a, min(b, x))
def ss(a, b, x): t = clamp((x-a)/(b-a)); return t*t*(3-2*t)
def link(o): sc.collection.objects.link(o); return o
def emp(p=None): o = link(bpy.data.objects.new('g', None)); o.parent = p; return o
def mesh(v, f, m=None, sm=True, p=None, bev=0, seg=3):
    me = bpy.data.meshes.new('m'); me.from_pydata([tuple(x) for x in v], [], f); me.update(); me.validate()
    if sm: me.polygons.foreach_set('use_smooth', [True]*len(me.polygons))
    o = link(bpy.data.objects.new('o', me)); o.parent = p
    if m: me.materials.append(m)
    if bev:
        b = o.modifiers.new('b', 'BEVEL'); b.width = bev; b.segments = seg; b.limit_method = 'ANGLE'; b.angle_limit = .6; b.harden_normals = True
    return o

# --- материали
def mat(name, col, metal=0, rough=.3, **k):
    m = bpy.data.materials.new(name); m.use_nodes = True; b = m.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value = lin(col) if isinstance(col, str) else col; b.inputs['Metallic'].default_value = metal; b.inputs['Roughness'].default_value = rough
    for n, v in k.items(): b.inputs[n.replace('_', ' ')].default_value = v
    return m
def N(m, t, **k):
    n = m.node_tree.nodes.new(t)
    for a, v in k.items(): setattr(n, a, v)
    return n
def L(m, a, b): m.node_tree.links.new(a, b)
def bsdf(m): return m.node_tree.nodes['Principled BSDF']
def bump(m, tex, strength, dist=.01):
    b = N(m, 'ShaderNodeBump'); b.inputs['Strength'].default_value = strength; b.inputs['Distance'].default_value = dist; L(m, tex, b.inputs['Height']); L(m, b.outputs[0], bsdf(m).inputs['Normal'])
def brushed(m, scale=(2, 220, 2), amt=.12):
    """Леко четкан метал: грапавостта се мени на тънки ивици."""
    tc = N(m, 'ShaderNodeTexCoord'); mp = N(m, 'ShaderNodeMapping'); mp.inputs['Scale'].default_value = scale; L(m, tc.outputs['Object'], mp.inputs[0])
    n = N(m, 'ShaderNodeTexNoise'); n.inputs['Scale'].default_value = 3; n.inputs['Detail'].default_value = 4; L(m, mp.outputs[0], n.inputs[0]); bump(m, n.outputs[0], amt, .004); return m
METAL = {'steel': '#c9ccd0', 'gold': '#d99f7c', 'dark': '#2b2d31'}
def metal(k, rough=.16): return mat('metal-'+k, METAL[k], 1, rough+(.08 if k == 'dark' else 0))
def leather(c):
    m = mat('leather', c, 0, .5); m_ = bsdf(m); m_.inputs['Specular IOR Level'].default_value = .4
    tc = N(m, 'ShaderNodeTexCoord'); v = N(m, 'ShaderNodeTexVoronoi', feature='DISTANCE_TO_EDGE'); v.inputs['Scale'].default_value = 62; L(m, tc.outputs['Object'], v.inputs['Vector'])
    rp = N(m, 'ShaderNodeValToRGB'); rp.color_ramp.elements[1].position = .16; L(m, v.outputs[0], rp.inputs[0])
    n = N(m, 'ShaderNodeTexNoise'); n.inputs['Scale'].default_value = 9; n.inputs['Detail'].default_value = 6; L(m, tc.outputs['Object'], n.inputs[0])
    mx = N(m, 'ShaderNodeMath', operation='ADD'); L(m, rp.outputs[0], mx.inputs[0]); L(m, n.outputs[0], mx.inputs[1]); bump(m, mx.outputs[0], .3, .008)
    hs = N(m, 'ShaderNodeHueSaturation'); hs.inputs['Color'].default_value = lin(c); mr = N(m, 'ShaderNodeMapRange'); mr.inputs[3].default_value = .72; mr.inputs[4].default_value = 1.25; L(m, n.outputs[0], mr.inputs[0]); L(m, mr.outputs[0], hs.inputs['Value']); L(m, hs.outputs[0], m_.inputs['Base Color'])
    return m
DIAL = {'sinio': ('#0d3a63', '#03101f', 1), 'cherno': ('#26272b', '#060607', 1), 'zeleno': ('#12573d', '#031a12', 1), 'byalo': ('#eceae4', '#cfcdc7', 0)}
def dialmat(k):
    a, b, dark = DIAL[k]; m = mat('dial-'+k, a, .75 if dark else .15, .34 if dark else .45); q = bsdf(m)
    q.inputs['Anisotropic'].default_value = .85 if dark else .3
    tg = N(m, 'ShaderNodeTangent', direction_type='RADIAL', axis='Z'); L(m, tg.outputs[0], q.inputs['Tangent'])
    tc = N(m, 'ShaderNodeTexCoord'); sx = N(m, 'ShaderNodeVectorMath', operation='LENGTH'); L(m, tc.outputs['Object'], sx.inputs[0])
    rp = N(m, 'ShaderNodeValToRGB'); e = rp.color_ramp.elements; e[0].color = lin(a); e[0].position = .15; e[1].color = lin(b); e[1].position = .88; L(m, sx.outputs['Value'], rp.inputs[0])
    im = N(m, 'ShaderNodeTexImage'); im.image = bpy.data.images.load(ROOT+'/render/print.png', check_existing=True); im.extension = 'CLIP'
    mp = N(m, 'ShaderNodeMapping'); mp.inputs['Location'].default_value = (.5, .5, 0); mp.inputs['Scale'].default_value = (.5/.86, .5/.86, 1); L(m, tc.outputs['Object'], mp.inputs[0]); L(m, mp.outputs[0], im.inputs[0])
    mx = N(m, 'ShaderNodeMix', data_type='RGBA'); L(m, im.outputs[0], mx.inputs[0]); L(m, rp.outputs[0], mx.inputs[6]); mx.inputs[7].default_value = lin('#f2f0ea' if dark else '#17181a'); L(m, mx.outputs[2], q.inputs['Base Color'])
    iv = N(m, 'ShaderNodeMath', operation='SUBTRACT'); iv.inputs[0].default_value = 1; L(m, im.outputs[0], iv.inputs[1]); ml = N(m, 'ShaderNodeMath', operation='MULTIPLY'); L(m, iv.outputs[0], ml.inputs[0]); ml.inputs[1].default_value = .75 if dark else .15; L(m, ml.outputs[0], q.inputs['Metallic'])
    return m
def glassmat():
    m = bpy.data.materials.new('glass'); m.use_nodes = True; t = m.node_tree; t.nodes.clear(); o = N(m, 'ShaderNodeOutputMaterial'); a = N(m, 'ShaderNodeBsdfTransparent'); g = N(m, 'ShaderNodeBsdfGlossy'); g.inputs['Roughness'].default_value = .02
    f = N(m, 'ShaderNodeFresnel'); f.inputs[0].default_value = 1.5 if MODE == 'explode' else 1.28; mx = N(m, 'ShaderNodeMixShader'); L(m, f.outputs[0], mx.inputs[0]); L(m, a.outputs[0], mx.inputs[1]); L(m, g.outputs[0], mx.inputs[2]); L(m, mx.outputs[0], o.inputs[0]); return m

# --- форми
def lathe(prof, m, p=None, seg=256, close=False):
    n = len(prof); v = [(R*math.cos(a), R*math.sin(a), z) for R, z in prof for a in [2*math.pi*i/seg for i in range(seg)]]
    f = [(i*seg+j, i*seg+(j+1) % seg, ((i+1) % n)*seg+(j+1) % seg, ((i+1) % n)*seg+j) for i in range(n if close else n-1) for j in range(seg)]
    o = mesh(v, f, m, p=p); e = o.modifiers.new('s', 'EDGE_SPLIT'); e.split_angle = .5; return o
def prism(poly, z0, z1, m, p=None, bev=.01, seg=3):
    n = len(poly); v = [(x, y, z0) for x, y in poly]+[(x, y, z1) for x, y in poly]
    return mesh(v, [tuple(range(n))[::-1], tuple(range(n, 2*n))]+[(i, (i+1) % n, n+(i+1) % n, n+i) for i in range(n)], m, sm=bev > 0, p=p, bev=bev, seg=seg)
def disc(R, z, m, p=None, seg=256): return mesh([(R*math.cos(2*math.pi*i/seg), R*math.sin(2*math.pi*i/seg), z) for i in range(seg)], [tuple(range(seg))], m, sm=False, p=p)
def cyl(R, z0, z1, m, p=None, seg=64, bev=.008):
    return prism([(R*math.cos(2*math.pi*i/seg), R*math.sin(2*math.pi*i/seg)) for i in range(seg)], z0, z1, m, p, bev)

def case(k, p=None):
    g = emp(p); pol = metal(k, .1); br = brushed(metal(k, .3), (2, 160, 2), .16)
    lathe([(.862, -.03), (.862, .03), (.874, .13), (.888, .152), (.92, .155), (.945, .14)], pol, g)
    lathe([(.945, .14), (.985, .05), (.992, .03)], pol, g)
    lathe([(.975, .03), (.975, .012), (1.0, .0), (1.008, -.02), (1.008, -.17), (.99, -.2), (.9, -.26), (.8, -.28)], br, g)
    for sx in (1, -1):                          # ушите, които държат каишката: сечение, водено по дължината
        for sy in (1, -1):
            n = 26; v = []; f = []
            for i in range(n+1):
                t = i/n; y = .69+.56*t; xi = .455+.10*(1-ss(0, .28, t)); xo = .725-.115*ss(.0, .75, t)-.035*max(0, (t-.88)/.12)**2; top = .012-.20*t**2.2; bot = -.19-.10*t
                y2 = y-(.03*max(0, (t-.9)/.1)**2)
                v += [(xi*sx, y2*sy, top), (xo*sx, y*sy, top-.012), (xo*sx, y*sy, bot), (xi*sx, y2*sy, bot)]
            for i in range(n):
                for k in range(4): a, b = 4*i+k, 4*i+(k+1) % 4; f.append((a, b, b+4, a+4))
            f += [(3, 2, 1, 0), (4*n, 4*n+1, 4*n+2, 4*n+3)]
            if sx*sy > 0: f = [x[::-1] for x in f]
            mesh(v, f, br, p=g, bev=.03, seg=4)
    c = emp(g); c.location = (1.0, 0, -.09); c.rotation_euler = (0, math.pi/2, 0)     # коронка
    n = 28; poly = [((.092 if i % 2 else .084)*math.cos(math.pi*i/n), (.092 if i % 2 else .084)*math.sin(math.pi*i/n)) for i in range(2*n)]
    prism(poly, .035, .14, pol, c, .006, 2); cyl(.072, .138, .152, pol, c); cyl(.055, -.02, .04, pol, c)
    return g

R0 = 1.12; Y0 = 1.03                            # извивката около китката
def bend(s, h=0):                               # s по дължината, h над повърхността
    a = s/R0; rr = R0+h; return Y0+rr*math.sin(a), -.13-R0+rr*math.cos(a)
SMAX = R0*math.radians(97)
def strap(k, p=None):
    g = emp(p)
    if k == 'veriga':
        a = brushed(metal('steel', .28), (90, 2, 2), .2); b = metal('steel', .12); step = .168
        for sg in (1, -1):
            s = -.02; i = 0
            while s < SMAX:
                w = .435-.065*ss(0, SMAX, s)
                for x0, x1, m, off in ((-w, -w*.40, a, 0), (-w*.37, w*.37, b, .012), (w*.40, w, a, 0)):
                    n = 5; v = []; st = step*.47
                    for h in (-.055, .0+off):
                        for j in range(n+1):
                            y, z = bend(s-st+2*st*j/n, h); v += [(x0, y*sg, z), (x1, y*sg, z)]
                    q = 2*(n+1); f = []
                    for j in range(n):
                        t = 2*j; f += [(q+t, q+t+1, q+t+3, q+t+2), (t+2, t+3, t+1, t), (t, q+t, q+t+2, t+2), (t+1, t+3, q+t+3, q+t+1)]
                    f += [(0, 1, q+1, q), (2*n, q+2*n, q+2*n+1, 2*n+1)]
                    if sg < 0: f = [x[::-1] for x in f]
                    mesh(v, f, m, p=g, bev=.013, seg=3)
                s += step; i += 1
        return g
    col, st = STRAP[k]; m = leather(col); th = mat('thread', st, 0, .7)
    for sg in (1, -1):
        nu, nv = 90, 40; v = []
        for i in range(nu+1):
            s = -.12+(SMAX+.12)*i/nu; w = .43-.06*ss(0, SMAX, s)
            pad = .055*(1-ss(.25, 1.1, s))+.035                     # подплънка към корпуса
            end = 1-.6*(1-ss(-.12, .0, s))
            for j in range(nv+1):
                u = -1+2*j/nv; h = pad*end*(1-abs(u)**5)**.5
                if .80 < abs(u) < .92: h -= .010*math.sin((abs(u)-.80)/.12*math.pi)   # улейчето на шева
                y, z = bend(s, h); v.append((u*w, y*sg, z))
        f = [(i*(nv+1)+j, i*(nv+1)+j+1, (i+1)*(nv+1)+j+1, (i+1)*(nv+1)+j) for i in range(nu) for j in range(nv)]
        if sg < 0: f = [x[::-1] for x in f]
        o = mesh(v, f, m, p=g); so = o.modifiers.new('t', 'SOLIDIFY'); so.thickness = .05; so.offset = -1
        s = .10
        while s < SMAX-.05:
            w = .43-.06*ss(0, SMAX, s); pad = .055*(1-ss(.25, 1.1, s))+.035
            for x in (-.86*w, .86*w):
                y0, z0 = bend(s, pad*.80); y1, z1 = bend(s+.042, pad*.80); c = Vector((x, sg*(y0+y1)/2, (z0+z1)/2)); d = Vector((0, sg*(y1-y0), z1-z0))
                bpy.ops.mesh.primitive_uv_sphere_add(segments=10, ring_count=8, location=c); q = bpy.context.object; q.scale = (.0085, .0085, d.length*.56); q.rotation_euler = d.to_track_quat('Z', 'X').to_euler(); q.data.materials.append(th); q.parent = g; bpy.ops.object.shade_smooth()
            s += .072
    return g
STRAP = {'cherna': ('#141416', '#3a3a3d'), 'zelena': ('#123527', '#6f9c83'), 'konyak': ('#7b3f1c', '#e2c79d'), 'pyasak': ('#cfc8ba', '#f3efe6')}

def dial(k, p=None): return disc(.866, 0, dialmat(k), p)
def marks(k, p=None):
    g = emp(p); m = metal(k, .12)
    for i in range(12):
        a = -i*math.pi/6; w = .017; q = emp(g); q.rotation_euler = (0, 0, a)
        for dx in ((-.028, .028) if i == 0 else (0,)):
            prism([(dx-w, .625), (dx+w, .625), (dx+w, .79), (dx-w, .79)], .002, .026, m, q, .009, 3)
    return g
def hand(kind, k, p=None):
    g = emp(p)
    def ridge(l, w0, w1, z, m, tail=.0):        # стрелка с ръб по средата
        y = [(-tail, w0*.75), (0, w0), (l*.55, w1), (l*.94, w1*.62), (l, .002)]; v = []; f = []
        for yy, w in y: v += [(-w, yy, z), (0, yy, z+min(w, .02)*.9), (w, yy, z), ]
        for i in range(len(y)-1): t = 3*i; f += [(t+1, t+4, t+3, t), (t+2, t+5, t+4, t+1)]
        mesh(v, f, m, sm=False, p=g)
    if kind == 's':
        m = mat('sec', '#ffb000', 0, .4); prism([(-.0065, -.2), (.0065, -.2), (.004, .78), (-.004, .78)], .082, .09, m, g, .002, 2); prism([(-.016, -.2), (.016, -.2), (.016, -.08), (-.016, -.08)], .082, .09, m, g, .006, 3); cyl(.034, .08, .096, m, g)
    else:
        m = metal(k, .14); ridge(*((.47, .034, .046, .04) if kind == 'h' else (.71, .025, .035, .058)), m, .13); cyl(.05 if kind == 'h' else .044, .035, .058 if kind == 'h' else .074, m, g)
    return g

def gear(R, n, z, m, p, holes=5, th=.02):
    g = emp(p); poly = []
    for i in range(n):
        for d, rr in ((-.32, .93), (-.16, 1), (.16, 1), (.32, .93)): a = 2*math.pi*(i+d)/n; poly.append((R*rr*math.cos(a), R*rr*math.sin(a)))
    # венец и спици
    k = len(poly); inn = [(R*.76*math.cos(math.atan2(y, x)), R*.76*math.sin(math.atan2(y, x))) for x, y in poly]
    v = [(x, y, zz) for zz in (z, z+th) for x, y in poly]+[(x, y, zz) for zz in (z, z+th) for x, y in inn]; f = []
    for i in range(k): j = (i+1) % k; f += [(i, j, k+j, k+i), (k+i, k+j, 3*k+j, 3*k+i), (2*k+j, 2*k+i, 3*k+i, 3*k+j), (j, i, 2*k+i, 2*k+j)]
    mesh(v, f, m, sm=False, p=g)
    for i in range(holes): q = emp(g); q.rotation_euler = (0, 0, 2*math.pi*i/holes); prism([(-.02, 0), (.02, 0), (.014, R*.8), (-.014, R*.8)], z+.003, z+th-.003, m, q, .003, 2)
    cyl(R*.17, z-.01, z+th+.015, m, g, 32); return g
def movement(p=None):
    g = emp(p); st = metal('steel', .26); brass = mat('brass', '#d8a24a', 1, .22); ruby = mat('ruby', '#c0143c', 0, .08, Coat_Weight=1.); blue = mat('blue', '#1d3f9c', 1, .2)
    plate = brushed(metal('steel', .3), (60, 60, 2), .25); cyl(.84, -.12, -.04, plate, g, 160, .01)
    v = N(plate, 'ShaderNodeTexVoronoi')
    gear(.34, 64, -.02, brass, g).location = (-.33, .30, 0); gear(.25, 48, .01, brass, g).location = (.20, .40, 0); gear(.19, 36, .035, brass, g).location = (.49, .16, 0); gear(.13, 28, -.0, st, g, 4).location = (.02, .02, .03)
    b = emp(g); b.location = (.36, -.33, .05); lathe([(.235, 0), (.235, .035), (.268, .035), (.268, 0)], brass, b, 96, True)
    for i in range(3): q = emp(b); q.rotation_euler = (0, 0, i*2.094); prism([(-.014, 0), (.014, 0), (.014, .25), (-.014, .25)], .008, .026, brass, q, .003, 2)
    pts = [(.03+.15*t/40*1., t*.62) for t in range(41)]                           # спиралата на баланса
    for i in range(40): (r0, a0), (r1, a1) = pts[i], pts[i+1]; x0, y0, x1, y1 = r0*math.cos(a0), r0*math.sin(a0), r1*math.cos(a1), r1*math.sin(a1); mesh([(x0, y0, .03), (x1, y1, .03), (x1, y1, .05), (x0, y0, .05)], [(0, 1, 2, 3)], blue, sm=False, p=b)
    br = brushed(metal('steel', .24), (2, 40, 2), .35)
    def arc(cx, cy, r0, r1, a0, a1, n=30): return [(cx+r1*math.cos(a0+(a1-a0)*i/n), cy+r1*math.sin(a0+(a1-a0)*i/n)) for i in range(n+1)]+[(cx+r0*math.cos(a1-(a1-a0)*i/n), cy+r0*math.sin(a1-(a1-a0)*i/n)) for i in range(n+1)]
    prism(arc(0, 0, .30, .80, math.radians(188), math.radians(272)), .0, .075, br, g, .012, 3); prism(arc(0, 0, .56, .80, math.radians(20), math.radians(76)), .06, .10, br, g, .01, 3)
    for x, y, z, R in [(-.33, .30, .02, .035), (.20, .40, .05, .032), (.49, .16, .075, .03), (.36, -.33, .06, .04), (-.42, -.28, .078, .034), (-.16, -.58, .078, .03)]: cyl(R*1.5, z, z+.012, brass, g, 40); cyl(R, z+.006, z+.02, ruby, g, 40)
    for a in (195, 228, 262, 30, 66): rr = .72 if a > 100 else .7; x, y = rr*math.cos(math.radians(a)), rr*math.sin(math.radians(a)); z = .075 if a > 100 else .1; cyl(.036, z, z+.014, blue, g, 40); prism([(x-.03, y-.005), (x+.03, y-.005), (x+.03, y+.005), (x-.03, y+.005)], z+.0141, z+.0146, mat('slot', '#0a1536', 0, .5), g, 0).location = (0, 0, 0); g.children[-2].location = (x, y, 0)
    return g
def glass(p=None): n = 14; return lathe([(.874*math.sin(math.pi/2*i/n)+1e-4, .125+.035*math.cos(math.pi/2*i/n)) for i in range(n, -1, -1)], glassmat(), p)

# --- светлина: тъмно студио с меки кутии, за да има какво да се отразява в метала
w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True; w.node_tree.nodes['Background'].inputs[0].default_value = (.92, .96, 1, 1); w.node_tree.nodes['Background'].inputs[1].default_value = .3
def area(loc, size, e, col=(1, 1, 1), to=(0, 0, 0)):
    l = bpy.data.lights.new('a', 'AREA'); l.shape = 'RECTANGLE'; l.size, l.size_y = size; l.energy = e; l.color = col; o = link(bpy.data.objects.new('a', l)); o.location = loc; o.rotation_euler = (Vector(to)-Vector(loc)).to_track_quat('-Z', 'Y').to_euler(); return o
def studio():
    area((-4.2, 4.5, 6), (4.5, 3), 520, (1, .97, .93)); area((5, 1.5, 4), (1.2, 6), 260, (.86, .93, 1)); area((-5, -3, 3), (1.4, 5), 150); area((0, -6, 4), (6, 1), 150, (1, .95, .9)); area((1.0, 1.6, 9), (2.2, 2.2), 150); area((0, 5.2, 8.5), (9, .9), 230); area((0, -4.4, 8.5), (9, .7), 190)
def cam(loc, to, lens, W, H):
    c = bpy.data.cameras.new('c'); o = link(bpy.data.objects.new('c', c)); o.location = loc; o.rotation_euler = (Vector(to)-Vector(loc)).to_track_quat('-Z', 'Y').to_euler(); c.lens = lens; c.sensor_width = 36; c.sensor_height = 36; c.sensor_fit = 'VERTICAL'; sc.camera = o; r.resolution_x = W; r.resolution_y = H; r.resolution_percentage = 100; return o
def shoot(path): os.makedirs(os.path.dirname(path), exist_ok=True); r.filepath = path; bpy.ops.render.render(write_still=True); print('OK', os.path.relpath(path, ROOT), flush=True)
def tree(o): return [o]+[y for c in o.children for y in tree(c)]
def show(o, cam=True, on=True):
    for x in tree(o): x.visible_camera = cam; x.hide_render = not on
MODELS = {'kaliakra': ('steel', 'sinio', 'veriga', 'steel'), 'perperikon': ('gold', 'cherno', 'cherna', 'gold'), 'strandzha': ('gold', 'zeleno', 'zelena', 'gold'), 'pirin': ('dark', 'byalo', 'pyasak', 'dark')}
def full(mod, p=None, hands=(305, 50, 175)):
    c, d, s, mk = MODELS[mod]; g = emp(p); G = {'strap': strap(s, g), 'case': case(c, g), 'dial': dial(d, g), 'marks': marks(mk, g), 'glass': glass(g)}
    for n, a in zip('hms', hands): G[n] = hand(n, mk, g); G[n].rotation_euler = (0, 0, -math.radians(a))
    return g, G

studio()
if MODE == 'layers':
    want = set(A[1:]); D = 26; H = 4.62; W, Hh = 1100, 2024
    cam((0, 0, D), (0, 0, 0), 36*D/H, W, Hh)
    todo = [('strap-'+k, lambda k=k: strap(k)) for k in ['veriga', *STRAP]]+[('case-'+k, lambda k=k: case(k)) for k in METAL]+[('dial-'+k, lambda k=k: dial(k)) for k in DIAL]+[('marks-'+k, lambda k=k: marks(k)) for k in METAL]+[(f'{h}-{k}', lambda h=h, k=k: hand(h, k)) for h in 'hm' for k in METAL]+[('s', lambda: hand('s', ''))]
    base = {'strap': case('steel')}; body = disc(.86, -.06, mat('blk', '#050505')); hold = disc(.861, .0, mat('hold', '#000000')); hold.is_holdout = True
    for n, fn in todo:
        if want and not any(n.startswith(x) for x in want): continue
        k = n.split('-')[0]; o = fn(); show(base['strap'], False, k in ('strap', 'dial')); show(body, False, k == 'strap'); hold.hide_render = k != 'case'
        shoot(f'{OUT}w/{n}.png'); show(o, False, False)
elif MODE == 'angle':
    cam((3.6, -8.4, 8.2), (0, -.02, -.28), 112, 1500, 1500); sc.camera.data.shift_x = -.024; sc.camera.data.shift_y = -.13
    for m in (A[1:] or MODELS): g, _ = full(m); g.rotation_euler = (0, 0, math.radians(-24)); shoot(f'{OUT}img/angle-{m}.png'); show(g, False, False)
elif MODE == 'face':                            # голям циферблат за края на страницата: лице и три отделни стрелки
    D = 26; H = 2.12; cam((0, 0, D), (0, 0, 0), 36*D/H, 2000, 2000); c, d, _, mk = MODELS['kaliakra']; g = emp(); a = [case(c, g), dial(d, g), marks(mk, g)]
    shoot(OUT+'img/face.png'); show(g, False, False)
    for k in 'hms': o = hand(k, mk); shoot(f'{OUT}img/face-{k}.png'); show(o, False, False)
elif MODE == 'macro':
    r.film_transparent = False; cam((.9, -2.6, 1.55), (.20, .02, .02), 58, 1920, 1200); sc.camera.data.dof.use_dof = True; sc.camera.data.dof.focus_distance = 2.95; sc.camera.data.dof.aperture_fstop = .22
    full(A[1] if len(A) > 1 else 'kaliakra'); shoot(f'{OUT}img/macro.png')
elif MODE == 'explode':
    a, b = map(int, A[1].split('-')); W = int(A[2]) if len(A) > 2 else 1100; g, G = full('kaliakra'); G['mov'] = movement(g); g.rotation_euler = (0, 0, math.radians(-30))
    cam((4.6, -11.0, 7.6), (0, 0, .42), 92, W, int(W*1.25)); NF = 60
    UP = {'glass': (2.55, .0), 's': (1.98, .10), 'm': (1.84, .12), 'h': (1.70, .14), 'marks': (1.16, .2), 'dial': (1.16, .2), 'mov': (.44, .3), 'case': (-.62, .36), 'strap': (-.62, .36)}
    for f in range(a, b+1):
        t = f/(NF-1)
        for k, (h, d) in UP.items(): e = ss(d*.5, .62+d, t); G[k].location.z = h*e-(.16*(1-e) if k == 'mov' else 0)
        G['mov'].rotation_euler = (0, 0, 0); g.rotation_euler = (0, 0, math.radians(-30+34*t)); shoot(f'{OUT}x/{f:03d}.png')
