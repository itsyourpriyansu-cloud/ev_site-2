# Builds assets/3d/neo.glb: the EnviQ Smart Series 360 kW cabinet (charcoal body, lime trim) for the homepage 3D tour (#inside).
# Modelled on the 360 kW product render (assets/img/products/neo-360.webp); sizes in metres, read off that render at 2.0 m tall.
# The 15 tour pins and 6 camera stops in index.html are placed on this geometry; the self-check below fails if a pin is off the surface.
# Run (Blender 4.3):  blender -b --python tools/build-neo-glb.py [-- preview-dir]
# Blender axes: Z up, front = -Y. The glTF exporter turns that into Y up, front = +Z (what model-viewer uses).
import bpy, bmesh, math, os, re, sys, tempfile
from mathutils import Matrix, Vector
from mathutils.bvhtree import BVHTree

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'assets', '3d', 'neo.glb')
PREVIEW = sys.argv[sys.argv.index('--') + 1] if '--' in sys.argv else None
FONT = 'C:/Windows/Fonts/seguibl.ttf'  # Segoe UI Black, closest local match to the render's heavy rounded "360"

bpy.ops.wm.read_factory_settings(use_empty=True)


def lin(h):
    c = [int(h[i:i + 2], 16) / 255 for i in (1, 3, 5)]
    return tuple(v / 12.92 if v <= .04045 else ((v + .055) / 1.055) ** 2.4 for v in c)


def mat(name, hex_, rough=.5, metal=0., emit=0.):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    b = m.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value = (*lin(hex_), 1)
    b.inputs['Roughness'].default_value = rough
    b.inputs['Metallic'].default_value = metal
    if emit:
        b.inputs['Emission Color'].default_value = (*lin(hex_), 1)
        b.inputs['Emission Strength'].default_value = emit
    return m


M = {
    'body': mat('Body_Charcoal_PowderCoat', '#3A3B3E', .62, .15),
    'panel': mat('Front_Panel_Charcoal', '#46474A', .6, .15),
    'lid': mat('Lid_Charcoal', '#4B4C4F', .55, .15),
    'lime': mat('Trim_Lime', '#7DCB0A', .45),
    'led': mat('LED_Light_Bar', '#8BE01E', .4, emit=2.5),
    'recess': mat('Recess_Black', '#121314', .45),
    'bezel': mat('Display_Bezel', '#0B0C0D', .15),
    'screen': mat('Display_Screen', '#1A1F22', .06, emit=.08),
    'tile': mat('RFID_Tile', '#2C2D30', .4),
    'white': mat('White', '#F4F5F2', .35),
    'red': mat('EStop_Red', '#D21F1B', .3),
    'amber': mat('EStop_Ring', '#E9A21B', .35),
    'dash': mat('Dash_Grey', '#6E6F72', .55),
    'mark': mat('Rating_Grey', '#6C6D70', .55),
    'gun': mat('CCS2_Gun', '#2A2B2D', .45),
    'cable': mat('DC_Cable', '#262729', .6),
    'screw': mat('Screw_Steel', '#9A9CA0', .35, .8),
    'vent': mat('Vent_Slat', '#3F4043', .55, .15),
}
PARTS = []  # every exported object, for the self-check


def keep(o, m):
    o.data.materials.append(m)
    PARTS.append(o)
    return o


def box(name, x0, x1, y0, y1, z0, z1, m, bevel=.003):
    bpy.ops.mesh.primitive_cube_add(size=1, location=((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2))
    o = bpy.context.object
    o.name, o.scale = name, (x1 - x0, y1 - y0, z1 - z0)
    bpy.ops.object.transform_apply(scale=True)
    if bevel:
        b = o.modifiers.new('bevel', 'BEVEL')
        b.width, b.segments, b.limit_method = bevel, 3, 'ANGLE'
    return keep(o, m)


def rrect(name, cx, cz, w, h, r, y0, y1, m, seg=6):
    # rounded-rectangle prism through the front/back faces (y0..y1): panels, screen, light bar, dashes, holsters
    r = min(r, w / 2, h / 2)
    pts = []
    for ccx, ccz, a0 in ((cx + w / 2 - r, cz + h / 2 - r, 0), (cx - w / 2 + r, cz + h / 2 - r, 90), (cx - w / 2 + r, cz - h / 2 + r, 180), (cx + w / 2 - r, cz - h / 2 + r, 270)):
        pts += [(ccx + r * math.cos(math.radians(a0 + 90 * i / seg)), ccz + r * math.sin(math.radians(a0 + 90 * i / seg))) for i in range(seg + 1)]
    me, bm = bpy.data.meshes.new(name), bmesh.new()
    f = bm.faces.new([bm.verts.new((x, y0, z)) for x, z in pts])
    bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=1e-6)
    ext = bmesh.ops.extrude_face_region(bm, geom=[f])
    bmesh.ops.translate(bm, vec=(0, y1 - y0, 0), verts=[v for v in ext['geom'] if isinstance(v, bmesh.types.BMVert)])
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    bm.to_mesh(me)
    bm.free()
    o = bpy.data.objects.new(name, me)
    bpy.context.scene.collection.objects.link(o)
    return keep(o, m)


def cut(target, cutter):
    PARTS.remove(cutter)
    mod = target.modifiers.new('cut', 'BOOLEAN')
    mod.object = cutter
    bpy.ops.object.select_all(action='DESELECT')
    bpy.context.view_layer.objects.active = target
    bpy.ops.object.modifier_apply(modifier='cut')
    bpy.data.objects.remove(cutter)


def cyl(name, r, depth, loc, axis, m, bevel=0, verts=32):
    rot = {'x': (0, math.pi / 2, 0), 'y': (math.pi / 2, 0, 0), 'z': (0, 0, 0)}[axis]
    bpy.ops.mesh.primitive_cylinder_add(radius=r, depth=depth, vertices=verts, location=loc, rotation=rot)
    o = bpy.context.object
    o.name = name
    if bevel:
        b = o.modifiers.new('bevel', 'BEVEL')
        b.width, b.segments, b.limit_method = bevel, 4, 'ANGLE'
    o.data.shade_smooth()
    return keep(o, m)


def tube(name, pts, radius, m, smooth=True):
    # a round tube along a path: cables (bezier, smooth) and the contactless-symbol arcs (poly)
    cu = bpy.data.curves.new(name, 'CURVE')
    cu.dimensions, cu.bevel_depth, cu.bevel_resolution, cu.resolution_u, cu.use_fill_caps = '3D', radius, 3, 10, True
    if smooth:
        sp = cu.splines.new('BEZIER')
        sp.bezier_points.add(len(pts) - 1)
        for bp, p in zip(sp.bezier_points, pts):
            bp.co = p
            bp.handle_left_type = bp.handle_right_type = 'AUTO'
    else:
        sp = cu.splines.new('POLY')
        sp.points.add(len(pts) - 1)
        for pt, p in zip(sp.points, pts):
            pt.co = (*p, 1)
    o = bpy.data.objects.new(name, cu)
    bpy.context.scene.collection.objects.link(o)
    bpy.ops.object.select_all(action='DESELECT')
    bpy.context.view_layer.objects.active = o
    o.select_set(True)
    bpy.ops.object.convert(target='MESH')
    o = bpy.context.object
    o.data.shade_smooth()
    o.data.materials.clear()
    o.select_set(False)
    return keep(o, m)


# ---- cabinet: lime plinth, charcoal body and lid, raised front panel with a lime strip down its left edge ----
FRONT = -.318  # front panel surface
box('Plinth', -.41, .41, -.32, .32, 0, .11, M['lime'], .006)
box('Body', -.40, .40, -.30, .31, .11, 1.95, M['body'], .012)
box('Lid', -.414, .414, -.322, .322, 1.945, 2.0, M['lid'], .014)
box('Trim_Strip', -.402, -.338, FRONT, -.25, .11, 1.925, M['lime'], .004)
panel = box('Front_Panel', -.338, .388, FRONT, -.30, .125, 1.915, M['panel'], .004)
# light-bar slot and the instrument recess are cut into the panel, each with a black floor
cut(panel, rrect('cut_slot', .005, 1.89, .42, .07, .035, -.34, -.308, M['recess']))
cut(panel, rrect('cut_recess', -.005, 1.432, .534, .325, .022, -.34, -.303, M['recess']))
rrect('Slot_Floor', .005, 1.89, .416, .066, .033, -.3095, -.3075, M['recess'])
rrect('LED_Light_Bar', .005, 1.89, .39, .046, .023, -.312, -.307, M['led'])
rrect('Recess_Floor', -.005, 1.432, .53, .321, .02, -.3045, -.3025, M['recess'])

# instruments: landscape touchscreen, contactless reader tile, red emergency stop on an amber ring
rrect('Display_Bezel', -.061, 1.425, .336, .247, .012, -.310, -.302, M['bezel'])
rrect('Display_Screen', -.061, 1.42, .285, .193, .006, -.3115, -.309, M['screen'])
rrect('RFID_Tile', .178, 1.489, .099, .112, .012, -.309, -.302, M['tile'])
cyl('RFID_Dot', .0045, .002, (.178, -.3095, 1.489), 'y', M['white'], verts=16)
for s in (-1, 1):
    for rad in (.014, .023):
        arc = [(.178 + s * rad * math.cos(math.radians(a)), -.3095, 1.489 + rad * math.sin(math.radians(a))) for a in range(-40, 41, 10)]
        tube(f'RFID_Arc_{s}_{rad}', arc, .0016, M['white'], smooth=False)
cyl('EStop_Ring', .032, .006, (.178, -.306, 1.356), 'y', M['amber'])
cyl('EStop_Button', .024, .02, (.178, -.315, 1.356), 'y', M['red'], bevel=.007)

# lower front: dash pattern and the 360 kW rating
DASHES = [  # (row z, x0, x1, material)
    (.590, -.097, -.040, 'dash'), (.590, .002, .057, 'lime'),
    (.563, -.224, -.161, 'lime'), (.563, -.147, -.135, 'dash'), (.563, -.124, -.090, 'dash'), (.563, -.065, -.013, 'dash'), (.563, .015, .107, 'lime'),
    (.535, -.186, -.124, 'dash'), (.535, -.106, -.094, 'lime'), (.535, -.080, -.060, 'dash'), (.535, -.028, -.016, 'lime'), (.535, .007, .077, 'dash'), (.535, .090, .151, 'lime'),
]
for i, (z, x0, x1, m) in enumerate(DASHES):
    rrect(f'Dash_{i}', (x0 + x1) / 2, z, x1 - x0, .012, .006, FRONT - .0015, FRONT + .001, M[m], seg=4)


def text(name, body, height, x0, z0, m, upright=False, depth=.0015):
    # flat extruded text on the front panel, scaled so its ink is `height` tall (or long, when upright)
    cu = bpy.data.curves.new(name, 'FONT')
    cu.body, cu.font, cu.size, cu.resolution_u = body, bpy.data.fonts.load(FONT, check_existing=True), 1, 6
    o = bpy.data.objects.new(name, cu)
    bpy.context.scene.collection.objects.link(o)
    bpy.ops.object.select_all(action='DESELECT')
    bpy.context.view_layer.objects.active = o
    o.select_set(True)
    bpy.ops.object.convert(target='MESH')
    o = bpy.context.object
    if upright:
        o.data.transform(Matrix.Rotation(math.pi / 2, 4, 'Z'))  # reads bottom to top
    lo = Vector([min(v.co[i] for v in o.data.vertices) for i in range(3)])
    hi = Vector([max(v.co[i] for v in o.data.vertices) for i in range(3)])
    k = height / (hi.y - lo.y)
    o.data.transform(Matrix.Diagonal((k, k, 1, 1)) @ Matrix.Translation((-lo.x, -lo.y, 0)))
    bm = bmesh.new()
    bm.from_mesh(o.data)
    ext = bmesh.ops.extrude_face_region(bm, geom=list(bm.faces))
    bmesh.ops.translate(bm, vec=(0, 0, depth), verts=[v for v in ext['geom'] if isinstance(v, bmesh.types.BMVert)])
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    bm.to_mesh(o.data)
    bm.free()
    o.location, o.rotation_euler = (x0, FRONT + .0005, z0), (math.pi / 2, 0, 0)  # text plane -> panel face, depth toward the viewer
    o.data.materials.clear()
    return keep(o, m)


text('Rating_360', '360', .198, -.303, .264, M['mark'])
text('Rating_kW', 'kW', .157, .216, .28, M['mark'], upright=True)

# panel screws, plinth screws
for x, z in ((-.313, .15), (.363, .15), (-.313, 1.89), (.363, 1.89)):
    cyl('Screw', .0055, .004, (x, FRONT - .001, z), 'y', M['screw'], verts=16)
for x in (-.36, .36):
    cyl('Screw', .0055, .004, (x, -.3215, .055), 'y', M['screw'], verts=16)

# side access panels (whole left side; right side above the vents)
for x0, x1, z0 in ((-.406, -.400, .17), (.400, .406, .83)):
    box('Side_Panel', x0, x1, -.22, .27, z0, 1.88, M['panel'], .002)
    for y in (-.195, .245):
        for z in (z0 + .025, 1.855):
            cyl('Screw', .0055, .004, (x0 if x0 < 0 else x1, y, z), 'x', M['screw'], verts=16)

# right side: two banks of horizontal vent slats, low down
for z0, z1 in ((.165, .445), (.48, .78)):
    box('Vent_Back', .398, .403, -.20, .22, z0, z1, M['recess'], 0)
    n = int((z1 - z0 - .012) / .0215)
    for i in range(n):
        z = z0 + .012 + i * .0215
        box('Vent_Slat', .400, .413, -.195, .215, z, z + .008, M['vent'], .002)

# back: access door with a handle and the logo
rrect('Door_Back', 0, 1.03, .72, 1.72, .015, .31, .318, M['panel'])
box('Handle_Back', .25, .28, .318, .336, .95, 1.2, M['body'], .008)
for x, z in ((-.335, .2), (.335, .2), (-.335, 1.86), (.335, 1.86)):
    cyl('Screw', .0055, .004, (x, .319, z), 'y', M['screw'], verts=16)


# ---- holsters on both front edges, each holding a CCS2 gun whose cable loops down and is clipped halfway ----
def gun(s, side):
    x = s * .345
    rrect(f'Holster_{side}', x, 1.225, .115, .35, .04, -.40, -.30, M['body'])
    rrect(f'Holster_Opening_{side}', x, 1.225, .08, .30, .03, -.4035, -.399, M['recess'])
    gx = s * .348
    cyl(f'Gun_Head_{side}', .03, .06, (gx, -.428, 1.30), 'z', M['gun'], bevel=.006)
    cyl(f'Gun_Ring_{side}', .032, .01, (gx, -.428, 1.265), 'z', M['lime'])
    box(f'Gun_Handle_{side}', gx - .0225, gx + .0225, -.45, -.41, 1.07, 1.262, M['gun'], .015)
    cyl(f'Gun_Relief_{side}', .022, .04, (gx, -.432, 1.055), 'z', M['gun'])
    box(f'Cable_Clip_{side}', min(s * .318, s * .362), max(s * .318, s * .362), -.37, -.31, .775, .805, M['gun'], .005)
    pts = [(.348, -.432, 1.045), (.385, -.44, .86), (.42, -.43, .58), (.405, -.42, .40), (.37, -.405, .335),
           (.335, -.39, .40), (.335, -.365, .62), (.34, -.345, .79), (.34, -.33, .95), (.34, -.31, 1.02)]
    tube(f'Cable_{side}', [(s * px, py, pz) for px, py, pz in pts], .016, M['cable'])


gun(-1, 'Left')
gun(1, 'Right')


# ---- Envizon EV logo, from the brand SVG ----
def logo(svg, wordmark, pillm, width, depth=.0006):
    # Blender's SVG importer fails on gradient fills and clip paths, so import a cleaned copy:
    # gradient -> flat green, clip path dropped (its only visible part, the dot in the "o", is kept below)
    txt = open(os.path.join(ROOT, 'assets', 'brand', svg), encoding='utf-8').read()
    txt = re.sub(r'fill="url\(#[^)]*\)"', 'fill="#16B14C"', txt)
    txt = re.sub(r'<clipPath.*?</clipPath>|<defs>.*?</defs>| clip-path="[^"]*"', '', txt)
    tmp = os.path.join(tempfile.gettempdir(), 'neo-logo-' + svg)
    open(tmp, 'w', encoding='utf-8').write(txt)
    before = set(bpy.data.objects)
    bpy.ops.import_curve.svg(filepath=tmp)
    os.remove(tmp)
    word, dot, pill, letters = sorted(set(bpy.data.objects) - before, key=lambda o: o.name)  # document order
    assert all(o.type == 'CURVE' for o in (word, dot, pill, letters)), 'logo SVG structure changed'
    pill_x = min(p.co.x for sp in pill.data.splines for p in sp.bezier_points)
    for sp in list(dot.data.splines):  # the clip kept only shapes left of the pill; a second pill outline here would z-fight with the pill
        if max(p.co.x for p in sp.bezier_points) >= pill_x - 1e-4:
            dot.data.splines.remove(sp)
    for sp in list(word.data.splines):  # drop the small "SOLUTIONS" tagline under the pill; the cabinet carries the plain wordmark
        if min(p.co.x for p in sp.bezier_points) >= pill_x - 1e-4:
            word.data.splines.remove(sp)
    xs = [(o.matrix_world @ Vector(c)).x for o in (word, pill) for c in o.bound_box]
    k = width / (max(xs) - min(xs))
    parts = []
    for o, m, lift in ((word, wordmark, 0), (dot, pillm, 0), (pill, pillm, 0), (letters, M['white'], 1.2)):
        o.data.extrude, o.data.resolution_u = depth / k, 6
        o.location.z += lift * depth / k  # "ev" letters stand proud of the pill
        bpy.ops.object.select_all(action='DESELECT')
        bpy.context.view_layer.objects.active = o
        o.select_set(True)
        bpy.ops.object.convert(target='MESH')
        o = bpy.context.object
        o.data.materials.clear()
        o.data.materials.append(m)
        parts.append(o)
    bpy.ops.object.select_all(action='DESELECT')
    for o in parts:
        o.select_set(True)
    bpy.context.view_layer.objects.active = parts[0]
    bpy.ops.object.join()
    o = bpy.context.object
    bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)
    centre = sum((Vector(c) for c in o.bound_box), Vector()) / 8
    o.data.transform(Matrix.Scale(k, 4) @ Matrix.Translation(-centre))  # centred on its origin, real size
    for c in list(o.users_collection):
        c.objects.unlink(o)
    bpy.context.scene.collection.objects.link(o)
    return o


def place(src, name, x, y, z, back=False):
    o = src.copy()  # shares the mesh, so the GLB stores the logo once
    bpy.context.scene.collection.objects.link(o)
    o.name, o.location = name, (x, y, z)
    o.rotation_euler = (math.pi / 2, 0, math.pi if back else 0)  # SVG plane -> facing out of the front (-Y) or back (+Y)
    PARTS.append(o)


light = logo('logo-full-white.svg', M['white'], M['lime'], .435)
place(light, 'Logo_Front', .01, FRONT - .0015, 1.745)
place(light, 'Logo_Back', 0, .3195, 1.80, back=True)  # above the chapter-06 "Insulation" pin at 1.67 m
bpy.data.objects.remove(light)  # keep only the placed copies
for c in list(bpy.data.collections):  # empty SVG import collections
    bpy.data.collections.remove(c)

# ---- self-check: 2.0 m tall on the floor, every tour pin sits on the surface ----
bpy.context.view_layer.update()
dg = bpy.context.evaluated_depsgraph_get()
bm = bmesh.new()
for o in PARTS:
    me = o.evaluated_get(dg).to_mesh()
    me.transform(o.matrix_world)
    bm.from_mesh(me)
    o.evaluated_get(dg).to_mesh_clear()
lo = Vector([min(v.co[i] for v in bm.verts) for i in range(3)])
hi = Vector([max(v.co[i] for v in bm.verts) for i in range(3)])
print('EnviQ 360 bounds', tuple(round(v, 3) for v in lo), tuple(round(v, 3) for v in hi))
assert abs(lo.z) < .005 and abs(hi.z - 2.0) < .005, f'height off: {lo.z:.3f}..{hi.z:.3f}'
assert hi.x - lo.x < 1.0 and hi.y - lo.y < .85, 'footprint larger than expected'
tree = BVHTree.FromBMesh(bm)
html = open(os.path.join(ROOT, 'index.html'), encoding='utf-8').read()
pins = re.findall(r'data-position="([-\d.]+)m ([-\d.]+)m ([-\d.]+)m"', html)
assert len(pins) == 15, f'expected 15 tour pins, found {len(pins)}'
for x, y, z in pins:
    p = Vector((float(x), -float(z), float(y)))  # glTF (Y up, front +Z) -> Blender
    d = tree.find_nearest(p)[3]
    print(f'pin {x} {y} {z}: {d * 100:.1f} cm from surface')
    assert d <= .015, f'pin {x} {y} {z} is {d * 100:.1f} cm off the model'
bm.free()

os.makedirs(os.path.dirname(OUT), exist_ok=True)
bpy.ops.export_scene.gltf(filepath=OUT, export_format='GLB', export_apply=True, export_yup=True,
                          export_draco_mesh_compression_enable=True, export_draco_mesh_compression_level=6)
size = os.path.getsize(OUT)
print(f'wrote {OUT} ({size / 1024:.0f} KB)')
assert size < 1024 * 1024, 'GLB over 1 MB'

# ---- optional preview renders at the tour's camera angles ----
if PREVIEW:
    os.makedirs(PREVIEW, exist_ok=True)
    sc = bpy.context.scene
    sc.render.engine, sc.cycles.samples, sc.cycles.use_denoising = 'CYCLES', 32, True
    sc.render.resolution_x, sc.render.resolution_y = 700, 900
    sc.world = bpy.data.worlds.new('w')
    sc.world.use_nodes = True
    sc.world.node_tree.nodes['Background'].inputs['Color'].default_value = (*lin('#BDB2C4'), 1)
    sc.world.node_tree.nodes['Background'].inputs['Strength'].default_value = 1.0
    sun = bpy.data.objects.new('sun', bpy.data.lights.new('sun', 'SUN'))
    sun.data.energy, sun.rotation_euler = 3, (math.radians(50), 0, math.radians(20))
    sc.collection.objects.link(sun)
    cam = bpy.data.objects.new('cam', bpy.data.cameras.new('cam'))
    sc.collection.objects.link(cam)
    sc.camera = cam
    for tag, theta, phi, r, target, fov in (('front', 24, 78, 4.9, (0, 0, 1.0), 30), ('display', 16, 88, 1.7, (.06, -.31, 1.44), 26),
                                            ('left', -82, 82, 3.1, (-.4, 0, 1.15), 28), ('back', 155, 76, 4.3, (0, .31, 1.0), 30)):
        t, ph = math.radians(theta), math.radians(phi)
        cam.data.angle = math.radians(fov)
        tv = Vector(target)
        cam.location = tv + Vector((r * math.sin(ph) * math.sin(t), -r * math.sin(ph) * math.cos(t), r * math.cos(ph)))
        cam.rotation_euler = (tv - cam.location).to_track_quat('-Z', 'Y').to_euler()
        sc.render.filepath = os.path.join(PREVIEW, f'enviq-{tag}.png')
        bpy.ops.render.render(write_still=True)
        print('preview', sc.render.filepath)
