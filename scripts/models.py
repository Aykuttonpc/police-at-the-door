"""3D models of the game and the photos without a story of their own.
Usage: blender -b -P scripts/models.py -- [models|photos|all]"""
import math
import os
import sys

import bpy

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MODELS = os.path.join(ROOT, "assets", "models")
RENDERS = os.path.join(ROOT, "assets", "renders")

COLORS = {
    "tile": "#16206F", "tile_soft": "#5468D9", "plaster": "#F2C4BC", "step": "#9A8FB5",
    "wall": "#E3ABA6", "ink": "#1D2926", "mustard": "#E3A72F", "brick": "#B23B27",
    "chair": "#7C2F3B", "chair_soft": "#9E4552", "chair_dark": "#5C222C", "light": "#F0D9A2",
    "wood": "#8A6040", "wood_dark": "#5D3B25", "steel": "#93A5A0", "shaft": "#59655F",
    "uniform": "#26395C", "uniform_soft": "#35507E", "cap": "#162440", "skin": "#E4B08B",
    "hair": "#30231D", "paper": "#FBF7EC", "box": "#B98B55", "tape": "#A07340",
    "cat": "#D79A58", "cat_dark": "#A66C31", "shirt": "#D7DDE0", "glow": "#7DF0D0", "lip": "#8C4334",
}


def linear(hex_color):
    def one(v):
        return v / 12.92 if v <= 0.04045 else ((v + 0.055) / 1.055) ** 2.4
    return tuple(one(int(hex_color[i:i + 2], 16) / 255) for i in (1, 3, 5)) + (1.0,)


def material(name):
    found = bpy.data.materials.get(name)
    if found:
        return found
    mat = bpy.data.materials.new(name)
    if mat.node_tree is None:
        mat.use_nodes = True
    shader = next(n for n in mat.node_tree.nodes if n.type == "BSDF_PRINCIPLED")
    shader.inputs["Base Color"].default_value = linear(COLORS[name])
    shader.inputs["Roughness"].default_value = 0.35 if name.startswith("chair") else 0.75
    if name == "glow":
        shader.inputs["Emission Color"].default_value = linear(COLORS[name])
        shader.inputs["Emission Strength"].default_value = 3
    return mat


def finish(name, mat, bevel=0.0, smooth=False, parent=None):
    obj = bpy.context.object
    obj.name = name
    obj.data.materials.append(material(mat))
    if bevel:
        mod = obj.modifiers.new("bevel", "BEVEL")
        mod.width, mod.segments = bevel, 3
    if smooth:
        bpy.ops.object.shade_smooth()
    if parent:
        obj.parent = parent
    return obj


def box(name, mat, at, size, bevel=0.02, rot=(0, 0, 0), parent=None):
    bpy.ops.mesh.primitive_cube_add(size=1, location=at, rotation=rot)
    bpy.context.object.scale = size
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    return finish(name, mat, bevel, False, parent)


def ball(name, mat, at, size, parent=None):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=24, ring_count=14, radius=1, location=at)
    bpy.context.object.scale = size
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    return finish(name, mat, 0, True, parent)


def tube(name, mat, at, radius, depth, rot=(0, 0, 0), top=None, bevel=0.0, parent=None):
    bpy.ops.mesh.primitive_cone_add(vertices=24, radius1=radius, radius2=radius if top is None else top,
                                    depth=depth, location=at, rotation=rot)
    return finish(name, mat, bevel, True, parent)


def label(text, mat, at, size, rot=(math.pi / 2, 0, 0), parent=None):
    bpy.ops.object.text_add(location=at, rotation=rot)
    obj = bpy.context.object
    obj.data.body, obj.data.size, obj.data.extrude = text, size, 0.004
    obj.data.align_x, obj.data.align_y = "CENTER", "CENTER"
    bpy.ops.object.convert(target="MESH")
    return finish("text", mat, parent=parent)


def group(name, at=(0, 0, 0)):
    bpy.ops.object.empty_add(location=at)
    bpy.context.object.name = name
    return bpy.context.object


def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True)


def export(name):
    bpy.ops.export_scene.gltf(filepath=os.path.join(MODELS, name + ".glb"), export_format="GLB",
                              export_apply=True, export_yup=True, export_cameras=False, export_lights=False)


def chair(parent):
    """Faces -Y, sits on z=0."""
    p = {"parent": parent}
    box("base", "chair_dark", (0, 0, .12), (.8, .8, .2), .08, **p)
    box("seat", "chair_soft", (0, -.05, .42), (.62, .78, .26), .1, **p)
    box("back", "chair", (0, .42, .95), (.74, .26, 1.15), .12, (-.28, 0, 0), **p)
    for i, z in enumerate((.72, .98, 1.24)):
        box(f"segment{i}", "chair_soft", (0, .22 + i * .075, z), (.5, .14, .22), .06, (-.28, 0, 0), **p)
    box("pillow", "chair_soft", (0, .4, 1.5), (.46, .16, .2), .07, (-.28, 0, 0), **p)
    box("footrest", "chair", (0, -.62, .3), (.58, .3, .5), .1, (.5, 0, 0), **p)
    for s in (-1, 1):
        box("arm", "chair_dark", (s * .44, -.02, .5), (.2, .95, .5), .09, **p)
        tube("light", "glow", (s * .44, -.5, .6), .05, .03, (math.pi / 2, 0, 0), **p)


def officer(parent):
    p = {"parent": parent}
    for s in (-1, 1):
        tube("leg", "cap", (s * .07, 0, .13), .055, .26, **p)
        tube("arm", "uniform_soft", (s * .19, -.03, .43), .045, .3, (.35, 0, 0), **p)
    tube("torso", "uniform", (0, 0, .42), .17, .36, top=.13, bevel=.03, **p)
    ball("head", "skin", (0, 0, .71), (.12, .12, .13), **p)
    tube("cap", "uniform", (0, 0, .82), .13, .08, top=.16, **p)
    box("visor", "cap", (0, -.13, .785), (.22, .12, .02), .008, **p)


def building():
    height, floors = 1.2, 5
    for f in range(floors):
        z = f * height
        box("floor", "step", (1.05, .1, z - .04), (2.5, 1.5, .08), .01)
        box("landing", "step", (-1.95, .55, z - .04), (1.7, .6, .08), .01)
        way = 1 if f % 2 == 0 else -1
        for i in range(10):
            box("step", "step", (-1.95 + way * (-.7 + i * .155), -.05, z + .06 + i * .12), (.16, .6, .12), .008)
        if f < floors - 1:
            box("window", "light" if f == 2 else "tile_soft", (.7, .83, z + .65), (.6, .05, .5), .02)
            box("door", "wood", (1.7, .82, z + .46), (.48, .06, .92), .02)
            ball("knob", "mustard", (1.88, .77, z + .46), (.03, .03, .03))
    top = floors * height
    box("back_wall", "wall", (-.25, .9, top / 2), (5.2, .08, top), .01)
    box("left", "plaster", (-2.87, .1, top / 2), (.08, 1.6, top), .01)
    box("right", "plaster", (2.35, .1, top / 2), (.08, 1.6, top), .01)
    box("roof", "brick", (-.25, .05, top + .06), (5.5, 1.9, .14), .03)
    box("ground", "tile", (-.25, 0, -.18), (5.9, 2.4, .2), .04)
    box("shaft", "shaft", (-.62, .45, top / 2), (.72, .8, top), .01)
    box("cabin", "steel", (-.62, .02, .5), (.6, .08, .96), .02)
    box("cabin_line", "shaft", (-.62, -.03, .5), (.02, .02, .92), 0)
    box("sign", "paper", (-.62, -.07, .66), (.56, .02, .2), .01, (0, -.1, 0))
    label("ARIZALI", "brick", (-.62, -.09, .66), .13, (math.pi / 2, -.1, 0))
    seat = group("chair", (1.2, .25, (floors - 1) * height))
    chair(seat)
    seat.scale = (.55, .55, .55)
    seat.rotation_euler = (0, 0, -.4)


def detective():
    """Brows and mouth are separate nodes: the game moves them with the mood."""
    body = group("body")
    tube("torso", "uniform", (0, 0, .3), .5, .9, top=.3, bevel=.08, parent=body)
    for s in (-1, 1):
        ball("shoulder", "uniform", (s * .37, 0, .6), (.19, .19, .17), parent=body)
        box("collar", "uniform_soft", (s * .1, -.25, .74), (.18, .05, .12), .02, (0, s * .6, 0), parent=body)
    tube("neck", "skin", (0, 0, .82), .11, .22, parent=body)
    box("badge", "mustard", (.2, -.37, .5), (.1, .03, .12), .02, (.2, 0, 0), parent=body)
    head = group("head", (0, 0, 1.12))
    p = {"parent": head}
    ball("face", "skin", (0, 0, 0), (.27, .26, .31), **p)
    ball("hair", "hair", (0, .06, .03), (.3, .27, .33), **p)
    ball("bun", "hair", (0, .32, .02), (.13, .12, .13), **p)
    ball("nose", "skin", (0, -.27, -.02), (.035, .05, .05), **p)
    for s in (-1, 1):
        ball("eye", "ink", (s * .1, -.243, .05), (.024, .016, .03), **p)
        box("brow_left" if s < 0 else "kas_sag", "hair", (s * .1, -.262, .125), (.11, .03, .024), .01, **p)
    box("mouth", "lip", (0, -.245, -.13), (.12, .03, .022), .01, **p)
    tube("cap", "uniform", (0, 0, .27), .29, .16, top=.35, bevel=.02, **p)
    box("visor", "cap", (0, -.29, .2), (.42, .2, .03), .012, (.2, 0, 0), **p)
    ball("emblem", "mustard", (0, -.31, .29), (.05, .03, .05), **p)


def doorway():
    box("wall_left", "tile_soft", (-1.6, .1, 1), (1.8, .12, 3.4), .01)
    box("wall_right", "tile_soft", (1.6, .1, 1), (1.8, .12, 3.4), .01)
    box("back_wall", "light", (0, 1.7, 1), (4.6, .1, 3.4), 0)
    for i in range(6):
        box("step", "step", (.9 + i * .22, 1.2, -.5 + i * .2), (.24, .8, .2), .01)
    for s in (-1, 1):
        box("trim", "wood_dark", (s * .72, .02, 1), (.12, .22, 3.4), .02)
    box("leaf", "wood", (-1.02, -.3, 1), (.08, .72, 3.2), .02, (0, 0, -.7))


def cat():
    ball("torso", "cat", (.1, 0, .2), (.42, .26, .2))
    ball("head", "cat", (-.36, -.08, .28), (.19, .17, .17))
    for s in (-1, 1):
        tube("ear", "cat", (-.36 + s * .1, -.05, .45), .06, .13, top=0.005)
        box("eye", "ink", (-.36 + s * .07, -.248, .3), (.07, .01, .012), .003)
    for i in range(3):
        ball("line", "cat_dark", (.0 + i * .15, -.01, .22), (.03, .262, .195))
    for i in range(9):
        a = i / 8 * 2.4
        ball("tail", "cat", (.42 + math.sin(a) * .16, -.12 - i * .025, .12), (.06, .06, .06))


def photo(name, cam, look, lens=45, sky="#EFE8D8", light=350):
    scene = bpy.context.scene
    world = bpy.data.worlds.new("world")
    scene.world = world
    if world.node_tree is None:
        world.use_nodes = True
    back = next(n for n in world.node_tree.nodes if n.type == "BACKGROUND")
    back.inputs[0].default_value, back.inputs[1].default_value = linear(sky), .5
    bpy.ops.object.light_add(type="AREA", location=(cam[0] + 1.8, cam[1], cam[2] + 2.2))
    lamp = bpy.context.object
    lamp.data.energy, lamp.data.size = light, 2.5
    bpy.ops.object.empty_add(location=look)
    target = bpy.context.object
    bpy.ops.object.camera_add(location=cam)
    camera = bpy.context.object
    camera.data.lens = lens
    for obj in (camera, lamp):
        track = obj.constraints.new("TRACK_TO")
        track.target, track.track_axis, track.up_axis = target, "TRACK_NEGATIVE_Z", "UP_Y"
    scene.camera = camera
    scene.render.engine = "CYCLES"
    scene.cycles.device, scene.cycles.samples, scene.cycles.use_denoising = "CPU", 48, True
    scene.render.threads_mode, scene.render.threads = "FIXED", 6
    scene.view_settings.view_transform = "Standard"
    scene.render.resolution_x = scene.render.resolution_y = 640
    scene.render.image_settings.file_format = "JPEG"
    scene.render.filepath = os.path.join(RENDERS, name + ".jpg")
    bpy.ops.render.render(write_still=True)


def room(wall, floor):
    box("wall", wall, (0, 1.6, 1.5), (7, .1, 5), 0)
    box("floor", floor, (0, 0, -.05), (7, 5, .1), 0)


def photos():
    reset(); room("uniform", "wood_dark"); chair(group("chair_root"))
    tube("pajamas", "shirt", (0, .08, .85), .27, .6, (-.25, 0, 0), .2, .05)
    ball("head", "skin", (0, .16, 1.32), (.19, .18, .21))
    ball("hair", "hair", (0, .2, 1.4), (.2, .17, .16))
    box("mustache", "hair", (0, -.03, 1.26), (.17, .03, .04), .015)
    for s in (-1, 1):
        box("eye", "ink", (s * .07, -.02, 1.35), (.06, .01, .012), .003)
    photo("elevator_selfie", (.55, -2.1, 1.75), (0, .1, 1.05), 42, "#2B3A55", 130)

    reset(); room("tile_soft", "step")
    box("box", "box", (0, 0, .75), (1.4, 1.2, 1.5), .02)
    box("tape", "tape", (0, 0, .75), (.14, 1.215, 1.515), 0)
    box("tag", "paper", (0, -.615, .85), (1.05, .015, .5), .005)
    label("Huzur Apt.", "ink", (0, -.63, .95), .17); label("Yönetimi", "ink", (0, -.63, .75), .17)
    photo("elevator_box_tr", (.9, -3.4, 1.5), (0, 0, .8))

    reset(); room("wall", "tile")
    box("frame", "shaft", (0, 1.5, 1.2), (1.8, .1, 2.6), .03)
    for s in (-1, 1):
        box("door", "steel", (s * .4, 1.42, 1.15), (.78, .08, 2.3), .02)
    box("sign", "paper", (0, 1.35, 1.35), (1.15, .02, .6), .01, (0, .08, 0))
    label("ARIZALI", "brick", (0, 1.33, 1.44), .23, (math.pi / 2, .08, 0))
    label("parça bekleniyor", "ink", (0, 1.33, 1.2), .11, (math.pi / 2, .08, 0))
    photo("elevator_door_tr", (.5, -1.9, 1.5), (0, 1.4, 1.25))

    reset(); room("tile", "chair_dark")
    box("cushion", "chair", (0, 0, .1), (2.4, 1.7, .3), .14)
    cat_root = group("cat", (0, 0, .24)); before = set(bpy.data.objects); cat()
    for obj in set(bpy.data.objects) - before:
        obj.parent = cat_root
    box("remote", "ink", (.15, -.5, .28), (.5, .16, .06), .02, (0, 0, .15))
    ball("button", "glow", (0, -.52, .32), (.025, .025, .012))
    photo("elevator_cat", (-.5, -2.1, 1.3), (0, 0, .4))

    reset(); room("wood", "wood")
    box("sheet", "paper", (0, 0, .01), (1.5, 2, .01), 0)
    flat = (0, 0, 0)
    label("RAHATKÖŞK", "ink", (0, .75, .02), .2, flat)
    box("line", "step", (0, .58, .018), (1.25, .015, .004), 0)
    label("Kemal Özkan", "ink", (0, .36, .02), .16, flat)
    label("Sultan Pro, turbo mod dahil", "ink", (0, .08, .02), .1, flat)
    label("84.000 TL", "brick", (0, -.6, .02), .24, flat)
    photo("elevator_invoice_tr", (.35, -1.6, 2.7), (0, -.02, 0), 48)


def models():
    for name, build in (("building_tr", building), ("officer", lambda: officer(group("officer"))),
                        ("detective", detective), ("door", doorway), ("chair", lambda: chair(group("chair")))):
        reset()
        build()
        export(name)


if __name__ == "__main__":
    want = sys.argv[sys.argv.index("--") + 1] if "--" in sys.argv else "all"
    os.makedirs(MODELS, exist_ok=True)
    os.makedirs(RENDERS, exist_ok=True)
    if want in ("models", "all"):
        models()
    if want in ("photos", "all"):
        photos()
