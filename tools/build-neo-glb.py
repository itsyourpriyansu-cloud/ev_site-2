# Builds assets/3d/neo.glb: Envizon's own NEO cabinet for the homepage 3D tour (#inside).
# Same outline as the old placeholder, so the 15 pins and 6 camera stops in index.html still land.
# Run (Blender 4.3):  blender -b --python tools/build-neo-glb.py [-- preview-dir]
# Blender axes: Z up, front = -Y. The glTF exporter turns that into Y up, front = +Z (what model-viewer uses).
import bpy, bmesh, math, os, re, sys, tempfile
from mathutils import Matrix, Vector
from mathutils.bvhtree import BVHTree

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'assets', '3d', 'neo.glb')
PREVIEW = sys.argv[sys.argv.index('--') + 1] if '--' in sys.argv else None

bpy.ops.wm.read_factory_settings(use_empty=True)


def lin(h):
    c = [int(h[i:i + 2], 16) / 255 for i in (1, 3, 5)]
    return tuple(v / 12.92 if v <= .04045 else ((v + .055) / 1.055) ** 2.4 for v in c)


def mat(name, hex_, rough=.5, metal=0., emit=0., tex=None):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    b = m.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value = (*lin(hex_), 1)
    b.inputs['Roughness'].default_value = rough
    b.inputs['Metallic'].default_value = metal
    if emit:
        b.inputs['Emission Color'].default_value = (*lin(hex_), 1)
        b.inputs['Emission Strength'].default_value = emit
    if tex:
        t = m.node_tree.nodes.new('ShaderNodeTexImage')
        t.image = tex
        m.node_tree.links.new(t.outputs['Color'], b.inputs['Base Color'])
    return m


def perforation():
    # one 8 mm tile: door grey with a dark round hole; tiled across the louvre panels by their UVs
    n, img = 64, bpy.data.images.new('perforation', 64, 64)
    grey, hole = (*lin('#B4B3AE'), 1), (*lin('#17181A'), 1)
    px = []
    for y in range(n):
        for x in range(n):
            px += hole if (x - 31.5) ** 2 + (y - 31.5) ** 2 < 20 ** 2 else grey
    img.pixels = px
    img.pack()
    return img


M = {
    'door': mat('Door_SteelGrey_PowderCoat', '#B4B3AE', .55),
    'body': mat('Body_NearBlack_PowderCoat', '#1C1D1F', .5, .1),
    'louvre': mat('Louvre_Perforated', '#B4B3AE', .6, tex=perforation()),
    'acrylic': mat('Display_Acrylic_Black', '#050607', .05),
    'screen': mat('Display_Screen', '#0C1714', .04, emit=.15),
    'led': mat('LED_Green', '#16B14C', .4, emit=2.),
    'holster': mat('Holster_White', '#ECEDEA', .35),
    'gun': mat('CCS2_Gun', '#151617', .4),
    'cable': mat('DC_Cable', '#101112', .6),
    'green': mat('Logo_Green', '#16B14C', .35),
    'white': mat('Logo_White', '#F4F5F2', .35),
    'black': mat('Logo_Black', '#0A0B0B', .35),
}
PARTS = []  # every exported object, for the self-check


def box(name, x0, x1, y0, y1, z0, z1, m, bevel=.003):
    bpy.ops.mesh.primitive_cube_add(size=1, location=((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2))
    o = bpy.context.object
    o.name, o.scale = name, (x1 - x0, y1 - y0, z1 - z0)
    bpy.ops.object.transform_apply(scale=True)
    if bevel:
        b = o.modifiers.new('bevel', 'BEVEL')
        b.width, b.segments, b.limit_method = bevel, 2, 'ANGLE'
    o.data.materials.append(m)
    PARTS.append(o)
    return o


def ring(name, cx, cz, w, h, t, y0, y1, m):
    # flat rectangular outline on a front/back face (LED frame, RFID mark)
    x0, x1, z0, z1 = cx - w / 2, cx + w / 2, cz - h / 2, cz + h / 2
    for i, a in enumerate([(x0, x1, z1 - t, z1), (x0, x1, z0, z0 + t), (x0, x0 + t, z0, z1), (x1 - t, x1, z0, z1)]):
        box(f'{name}_{i}', a[0], a[1], y0, y1, a[2], a[3], m, 0)


def louvre(name, x, y0, y1, z0, z1, pitch=.008):
    me = bpy.data.meshes.new(name)
    bm = bmesh.new()
    v = [bm.verts.new((x, y, z)) for y, z in [(y0, z0), (y1, z0), (y1, z1), (y0, z1)]]
    f = bm.faces.new(v if x > 0 else v[::-1])  # face outward
    uv = bm.loops.layers.uv.new()
    for loop in f.loops:
        co = loop.vert.co
        loop[uv].uv = ((co.y - y0) / pitch, (co.z - z0) / pitch)
    bm.to_mesh(me)
    o = bpy.data.objects.new(name, me)
    bpy.context.scene.collection.objects.link(o)
    me.materials.append(M['louvre'])
    PARTS.append(o)


# ---- cabinet (sizes in metres, from the old model's outline) ----
box('Plinth', -.33, .33, -.50, .48, 0, .18, M['body'], .004)
box('Frame', -.372, .372, -.552, .522, .16, 1.83, M['body'])
box('Door_Front', -.38, .25, -.570, -.550, .18, 1.91, M['door'], .004)
box('Door_Front_Strip', .254, .38, -.566, -.550, .18, 1.91, M['door'], .004)
box('Door_Back', -.38, .38, .520, .540, .18, 1.91, M['door'], .004)
for s, side in ((-1, 'Left'), (1, 'Right')):
    box(f'Door_{side}', min(s * .36, s * .38), max(s * .36, s * .38), -.45, .43, .18, 1.91, M['door'], .004)
    louvre(f'Louvre_{side}', s * .382, -.15, .31, .34, 1.77)
    box(f'Lock_{side}', min(s * .38, s * .40), max(s * .38, s * .40), -.405, -.37, .87, 1.24, M['body'], .005)
box('Handle_Front', .205, .232, -.590, -.570, .86, 1.12, M['body'], .006)
box('Handle_Back', .27, .297, .540, .560, .86, 1.12, M['body'], .006)

# top hood: one block with an open cable-arm recess cut into each top side edge
hood = box('Hood', -.345, .345, -.525, .520, 1.82, 2.10, M['body'], 0)
bpy.context.view_layer.objects.active = hood
for s in (-1, 1):
    cut = box('cut', min(s * .16, s * .40), max(s * .16, s * .40), -.30, .38, 1.94, 2.20, M['body'], 0)
    PARTS.remove(cut)
    hood.modifiers.new('cut', 'BOOLEAN').object = cut
    bpy.ops.object.modifier_apply(modifier='cut')
    bpy.data.objects.remove(cut)
b = hood.modifiers.new('bevel', 'BEVEL')
b.width, b.segments, b.limit_method = .006, 2, 'ANGLE'
for s, side in ((-1, 'Left'), (1, 'Right')):
    box(f'Cable_Arm_{side}', min(s * .31, s * .36), max(s * .31, s * .36), -.26, .30, 1.95, 2.03, M['gun'], .008)
    box(f'Cable_Clamp_{side}', min(s * .36, s * .42), max(s * .36, s * .42), -.22, -.16, 1.89, 1.95, M['gun'], .008)

# display: green LED rim, acrylic panel, screen, RFID mark below the screen
ring('Display_LED', -.03, 1.278, .312, .520, .008, -.574, -.570, M['led'])
box('Display_Acrylic', -.178, .118, -.576, -.570, 1.026, 1.53, M['acrylic'], .002)
box('Display_Screen', -.148, .088, -.5775, -.576, 1.18, 1.50, M['screen'], 0)
ring('RFID_Mark', -.07, 1.085, .05, .05, .003, -.5778, -.576, M['led'])


# ---- guns, holsters and cables (one per side) ----
def gun(s, side):
    box(f'Holster_{side}', min(s * .375, s * .42), max(s * .375, s * .42), -.30, -.17, .96, 1.13, M['holster'], .008)
    bpy.ops.mesh.primitive_cylinder_add(radius=.042, depth=.06, vertices=24, location=(s * .45, -.235, 1.045), rotation=(0, math.pi / 2, 0))
    h = bpy.context.object
    h.name = f'Gun_Head_{side}'
    h.data.materials.append(M['gun'])
    h.data.shade_smooth()
    PARTS.append(h)
    box(f'Gun_Body_{side}', min(s * .47, s * .60), max(s * .47, s * .60), -.265, -.205, 1.005, 1.095, M['gun'], .02)
    g = box(f'Gun_Grip_{side}', min(s * .55, s * .60), max(s * .55, s * .60), -.26, -.21, .93, 1.03, M['gun'], .015)
    g.rotation_euler.y = s * math.radians(-18)
    # cable: arm clamp, down the side, loop near the floor, up into the grip
    cu = bpy.data.curves.new(f'Cable_{side}', 'CURVE')
    cu.dimensions, cu.bevel_depth, cu.bevel_resolution, cu.resolution_u, cu.use_fill_caps = '3D', .016, 3, 10, True
    sp = cu.splines.new('BEZIER')
    pts = [(.40, -.19, 1.90), (.45, -.28, 1.45), (.50, -.36, .70), (.53, -.22, .30), (.57, -.02, .45), (.60, -.10, .78), (.585, -.235, .94)]
    sp.bezier_points.add(len(pts) - 1)
    for bp, (x, y, z) in zip(sp.bezier_points, pts):
        bp.co = (s * x, y, z)
        bp.handle_left_type = bp.handle_right_type = 'AUTO'
    o = bpy.data.objects.new(f'Cable_{side}', cu)
    bpy.context.scene.collection.objects.link(o)
    bpy.ops.object.select_all(action='DESELECT')
    bpy.context.view_layer.objects.active = o
    o.select_set(True)
    bpy.ops.object.convert(target='MESH')
    o = bpy.context.object
    o.data.shade_smooth()
    o.data.materials.clear()
    o.data.materials.append(M['cable'])
    PARTS.append(o)
    o.select_set(False)


gun(-1, 'Left')
gun(1, 'Right')


# ---- Envizon EV logo, from the brand SVGs ----
def logo(svg, wordmark, width, depth=.0006):
    # Blender's SVG importer fails on gradient fills and clip paths, so import a cleaned copy:
    # gradient -> flat brand green, clip path dropped (its only visible part, the dot in the "o", is kept below)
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
    for sp in list(dot.data.splines):  # the clip kept only shapes left of the pill
        if min(p.co.x for p in sp.bezier_points) >= pill_x - 1e-4:
            dot.data.splines.remove(sp)
    xs = [(o.matrix_world @ Vector(c)).x for o in (word, pill) for c in o.bound_box]
    k = width / (max(xs) - min(xs))
    parts = []
    for o, m, lift in ((word, wordmark, 0), (dot, M['green'], 0), (pill, M['green'], 0), (letters, M['white'], 1.2)):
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
    o = src.copy()  # shares the mesh, so the GLB stores each logo once
    bpy.context.scene.collection.objects.link(o)
    o.name, o.location = name, (x, y, z)
    o.rotation_euler = (math.pi / 2, 0, math.pi if back else 0)  # SVG plane -> facing out of the front (-Y) or back (+Y)
    PARTS.append(o)


dark = logo('logo-full.svg', M['black'], .40)
light = logo('logo-full-white.svg', M['white'], .34)
place(dark, 'Logo_Door_Front', -.03, -.5715, 1.70)
place(dark, 'Logo_Door_Back', 0, .5415, 1.80, back=True)  # above the chapter-06 "Insulation" pin at 1.67 m
place(light, 'Logo_Hood_Front', 0, -.5265, 1.965)
place(light, 'Logo_Hood_Back', 0, .5215, 1.965, back=True)
for src in (dark, light):
    bpy.data.objects.remove(src)  # keep only the placed copies
for c in list(bpy.data.collections):  # empty SVG import collections
    bpy.data.collections.remove(c)

# ---- self-check: outline matches the old model, every tour pin sits on the surface ----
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
print('NEO bounds', tuple(round(v, 3) for v in lo), tuple(round(v, 3) for v in hi))
for i, (a, b) in enumerate([(-.622, .622), (-.567, .567), (0, 2.10)]):  # old model's outline
    assert abs(lo[i] - a) < .03 and abs(hi[i] - b) < .03, f'outline off on axis {"xyz"[i]}: {lo[i]:.3f}..{hi[i]:.3f}'
tree = BVHTree.FromBMesh(bm)
html = open(os.path.join(ROOT, 'index.html'), encoding='utf-8').read()
pins = re.findall(r'data-position="([-\d.]+)m ([-\d.]+)m ([-\d.]+)m"', html)
assert len(pins) == 15, f'expected 15 tour pins, found {len(pins)}'
for x, y, z in pins:
    p = Vector((float(x), -float(z), float(y)))  # glTF (Y up, front +Z) -> Blender
    d = tree.find_nearest(p)[3]
    print(f'pin {x} {y} {z}: {d * 100:.1f} cm from surface')
    assert d <= .02, f'pin {x} {y} {z} is {d * 100:.1f} cm off the model'
bm.free()

os.makedirs(os.path.dirname(OUT), exist_ok=True)
bpy.ops.export_scene.gltf(filepath=OUT, export_format='GLB', export_apply=True, export_yup=True,
                          export_draco_mesh_compression_enable=True, export_draco_mesh_compression_level=6,
                          export_image_format='WEBP')
size = os.path.getsize(OUT)
print(f'wrote {OUT} ({size / 1024:.0f} KB)')
assert size < 1024 * 1024, 'GLB over 1 MB'

# ---- optional preview renders (front 3/4 and the chapter-06 back view) ----
if PREVIEW:
    os.makedirs(PREVIEW, exist_ok=True)
    sc = bpy.context.scene
    sc.render.engine, sc.cycles.samples, sc.cycles.use_denoising = 'CYCLES', 48, True
    sc.render.resolution_x, sc.render.resolution_y = 900, 1100
    sc.world = bpy.data.worlds.new('w')
    sc.world.use_nodes = True
    sc.world.node_tree.nodes['Background'].inputs['Color'].default_value = (*lin('#9AA39E'), 1)
    sc.world.node_tree.nodes['Background'].inputs['Strength'].default_value = 1.0
    sun = bpy.data.objects.new('sun', bpy.data.lights.new('sun', 'SUN'))
    sun.data.energy, sun.rotation_euler = 3, (math.radians(50), 0, math.radians(-30))
    sc.collection.objects.link(sun)
    cam = bpy.data.objects.new('cam', bpy.data.cameras.new('cam'))
    cam.data.angle = math.radians(30)
    sc.collection.objects.link(cam)
    sc.camera = cam
    for tag, theta in (('front', -28), ('back', 155)):  # model-viewer orbit angles from index.html
        t, ph, r = math.radians(theta), math.radians(78), 4.9
        target = Vector((0, 0, 1.05))
        cam.location = target + Vector((r * math.sin(ph) * math.sin(t), -r * math.sin(ph) * math.cos(t), r * math.cos(ph)))
        cam.rotation_euler = (target - cam.location).to_track_quat('-Z', 'Y').to_euler()
        sc.render.filepath = os.path.join(PREVIEW, f'neo-{tag}.png')
        bpy.ops.render.render(write_still=True)
        print('preview', sc.render.filepath)
