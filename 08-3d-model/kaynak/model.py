"""
VERDA P1 — Arazi Tipi Otonom Tarım Taşıyıcısı & MA-1 Modülleri
Parametrik B-Rep CAD Modeli (CadQuery / OpenCASCADE -> SolidWorks, Fusion 360, Onshape)

Kaynak şartname: 02-ana-tasiyici/06-cad-ve-mekanik-paketleme.md (v0.1), MA-1 v0.1, 04-moduller/*
Koordinat sistemi (mm):
  X = ön tampondan geriye doğru (0 = ön tampon ucu, 2600 = arka),
  Y = sola (+Y = sol, -Y = sağ),
  Z = yerden yukarı (0 = lastik temas düzlemi).
"""
import math
import cadquery as cq
from cadquery import Vector as V

# ---------------------------------------------------------------- parametreler (mm)
P = dict(
    L=2600,
    WB=1750,
    X_FA=425,
    TRACK=1250,         # 1250 - 1850 mm teleskopik iz genişliği
    R_WHEEL=330,        # 26x12-12 tarım lastiği (Ø660 mm)
    W_TIRE=305,
    BEAM_Z=(480, 580),  # S355 ana kutu profil kirişleri (100x100x6)
    BEAM_Y=220,
    BODY_TOP=1015,
    DECK_TOP=1050,      # MA-1 D üst platform kotu
    DECK_X=(600, 2000),
    DECK_W=1100,
    MAST_TOP=1480,      # LiDAR üst kotu
)
P["X_RA"] = P["X_FA"] + P["WB"]

# Renkler (STEP AP214 & GLB görsel kimliği)
C = dict(
    body_green=cq.Color(0.14, 0.28, 0.18),     # Mat orman yeşili kaporta
    gunmetal=cq.Color(0.18, 0.20, 0.22),       # RAL 7016 antrasit zırh & şasi
    chassis=cq.Color(0.12, 0.14, 0.16),        # Koyu şasi çeliği
    lime=cq.Color(0.56, 0.79, 0.13),           # VERDA lime vurgu
    safety=cq.Color(0.92, 0.35, 0.05),         # RAL 2004 güvenlik turuncusu
    yellow=cq.Color(0.96, 0.65, 0.0),          # RAL 1003 sarı
    red=cq.Color(0.84, 0.10, 0.10),            # E-stop kırmızı
    alu=cq.Color(0.78, 0.80, 0.82),            # Fırçalanmış alüminyum
    chrome=cq.Color(0.88, 0.90, 0.92),         # Krom / paslanmaz
    tire=cq.Color(0.10, 0.10, 0.10),           # Lastik kauçuk
    rim=cq.Color(0.15, 0.17, 0.19),            # Mat siyah çelik jant
    motor=cq.Color(0.32, 0.35, 0.38),          # Motor / redüktör gövdesi
    glass=cq.Color(0.06, 0.10, 0.14),          # Optik cam / LiDAR
    led=cq.Color(0.96, 0.98, 1.0),             # LED far / ışık barı
    crate=cq.Color(0.09, 0.40, 0.20),          # Hasat kasası yeşili
    white=cq.Color(0.94, 0.95, 0.96),          # RTK anten kubbesi
)

# ---------------------------------------------------------------- yardımcılar
def W(shape):
    return cq.Workplane("XY").add(shape)

def box(x0, x1, y0, y1, z0, z1):
    x0, x1 = min(x0, x1), max(x0, x1)
    y0, y1 = min(y0, y1), max(y0, y1)
    z0, z1 = min(z0, z1), max(z0, z1)
    return cq.Workplane("XY").box(x1 - x0, y1 - y0, z1 - z0).translate(
        ((x0 + x1) / 2.0, (y0 + y1) / 2.0, (z0 + z1) / 2.0)
    )

def cyl(p, d, r, h):
    return W(cq.Solid.makeCylinder(r, h, V(*p), V(*d)))

def rod(p1, p2, r):
    a, b = V(*p1), V(*p2)
    d = b - a
    return W(cq.Solid.makeCylinder(r, d.Length, a, d))

def sphere_dome(c, r):
    return W(cq.Solid.makeSphere(r, V(*c), angleDegrees1=0, angleDegrees2=90))

def union(parts):
    out = parts[0]
    for p in parts[1:]:
        out = out.union(p)
    return out

def side_profile(pts, y0, y1):
    """X-Z düzlemindeki çokgeni Y yönünde y0..y1 arasında ekstrüde et."""
    wp = cq.Workplane("XZ").polyline(pts).close().extrude(-(y1 - y0))
    return wp.translate((0, y0, 0))

def try_fillet(wp, selector, r):
    try:
        return wp.edges(selector).fillet(r)
    except Exception:
        return wp

def try_chamfer(wp, selector, d):
    try:
        return wp.edges(selector).chamfer(d)
    except Exception:
        return wp


# ---------------------------------------------------------------- tekerlek & tahrik köşesi
def wheel(xc, yc, side):
    """26x12-12 R-1 çavuş dişli arazi lastiği + derin ofsetli çelik jant + 6 bijon."""
    R, Wt = P["R_WHEEL"], P["W_TIRE"]
    out = 1 if side > 0 else -1
    y0 = yc - Wt / 2.0

    # Yuvarlatılmış lastik karkası
    tire = cyl((xc, y0, R), (0, 1, 0), R - 28, Wt)
    tire = try_fillet(tire, "|Y or >Y or <Y", 52)

    # 16 çift kademeli R-1 çavuş (herringbone) diş
    lugs = []
    n = 16
    for i in range(n):
        base_a = 360.0 * i / n
        for half in (0, 1):
            a = base_a + (180.0 / n if half else 0.0)
            ly0 = y0 + 10 + half * (Wt / 2.0 - 10)
            ly1 = ly0 + Wt / 2.0 - 14
            lug = box(-22, 22, ly0, ly1, 2 * R - 38, 2 * R)
            ym = (ly0 + ly1) / 2.0
            lug = (
                lug.rotate((0, ym, 0), (0, ym, 1), 22 if half else -22)
                .translate((xc, 0, 0))
                .rotate((xc, 0, R), (xc, 1, R), a)
            )
            lugs.append(lug)
    tire = tire.union(union(lugs))

    # Derin ofsetli çelik jant + göbek kapağı
    rim_outer_y = yc + out * (Wt * 0.40)
    rim_drum = cyl((xc, yc - out * (Wt * 0.36), R), (0, out, 0), 168, Wt * 0.76)
    rim_cavity = cyl((xc, yc + out * (Wt * 0.14), R), (0, out, 0), 152, Wt * 0.30)
    rim = rim_drum.cut(rim_cavity)
    hub = cyl((xc, yc + out * (Wt * 0.14), R), (0, out, 0), 72, 62)
    rim = rim.union(hub)

    # 6 adet krom bijon + 12 beadlock çevre cıvatası
    bolt_list = [
        cyl(
            (xc + 102 * math.cos(k * math.pi / 3), yc + out * (Wt * 0.14), R + 102 * math.sin(k * math.pi / 3)),
            (0, out, 0),
            10,
            26,
        )
        for k in range(6)
    ]
    for k in range(12):
        ang = k * math.pi / 6
        bolt_list.append(
            cyl(
                (xc + 160 * math.cos(ang), rim_outer_y - out * 4, R + 160 * math.sin(ang)),
                (0, out, 0),
                5.5,
                14,
            )
        )
    bolts = union(bolt_list)
    return tire, rim, bolts


def corner(xc, side, track):
    """Tahrik köşesi + çift salıncak + coilover amortisör + 48V 5kW PMSM motor + planet redüktör."""
    s = 1 if side > 0 else -1
    R, Wt = P["R_WHEEL"], P["W_TIRE"]
    yc = s * track / 2.0
    y_in = yc - s * Wt / 2.0
    leg_y = y_in - s * 110
    parts = {}

    # Teleskopik iç kızak profili (85x85 mm)
    slider_y0, slider_y1 = sorted([s * 260, leg_y])
    parts["Slider"] = (box(xc - 46, xc + 46, slider_y0, slider_y1, 488, 572), C["gunmetal"])

    # Taşıyıcı bacak (portal upright) & 4 cıvatalı flanş
    upright = box(xc - 68, xc + 68, leg_y - 40, leg_y + 40, R - 80, P["BEAM_Z"][0] + 10)
    flange = box(xc - 88, xc + 88, leg_y - 55, leg_y + 55, P["BEAM_Z"][0] - 18, P["BEAM_Z"][0] + 5)
    parts["Upright"] = (upright.union(flange), C["chassis"])

    # Çift salıncak kolları (Double-wishbone A-arms)
    z_in = s * 280
    z_out = leg_y
    arms = union([
        rod((xc - 140, z_in, 540), (xc, z_out, 460), 17),
        rod((xc + 140, z_in, 540), (xc, z_out, 460), 17),
        rod((xc - 145, z_in, 445), (xc, z_out, 345), 17),
        rod((xc + 145, z_in, 445), (xc, z_out, 345), 17),
    ])
    parts["Wishbone_Arms"] = (arms, C["chassis"])

    # Coilover amortisör (gövde + lime yay zarfı)
    p_top = (xc, s * 340, 710)
    p_bot = (xc, leg_y - s * 15, 395)
    parts["Shock_Damper"] = (rod(p_top, p_bot, 18), C["chrome"])
    p_s1 = (xc, s * 340 + (leg_y - s * 15 - s * 340) * 0.18, 710 + (395 - 710) * 0.18)
    p_s2 = (xc, s * 340 + (leg_y - s * 15 - s * 340) * 0.82, 710 + (395 - 710) * 0.82)
    parts["Coilover_Spring"] = (rod(p_s1, p_s2, 34), C["lime"])

    # 36:1 planet redüktör + 5 kW BLDC motor + fren kaliperi
    gb = cyl((xc, leg_y + s * 35, R), (0, s, 0), 108, abs(y_in - (leg_y + s * 35)) + 15)
    motor = cyl((xc, leg_y - s * 35, R), (0, -s, 0), 96, 155)
    caliper = box(xc + 45, xc + 115, y_in - s * 10, y_in + s * 45, R + 10, R + 105)
    parts["Gearbox_Motor"] = (gb.union(motor), C["motor"])
    parts["Brake_Caliper"] = (caliper, C["safety"])

    # Tekerlek
    tire, rim, bolts = wheel(xc, yc, s)
    parts["Tire"] = (tire, C["tire"])
    parts["Rim"] = (rim, C["rim"])
    parts["Bolts"] = (bolts, C["chrome"])
    return parts


# ---------------------------------------------------------------- ana taşıyıcı
def carrier(track=None):
    track = track or P["TRACK"]
    A = {}
    X_FA, X_RA = P["X_FA"], P["X_RA"]
    z0, z1 = P["BEAM_Z"]
    by = P["BEAM_Y"]

    # 01_CHASSIS_FRAME (S355 H-omurga + ön skid plate) -----------------------
    spine = union([
        box(200, 2450, by - 50, by + 50, z0, z1),
        box(200, 2450, -by - 50, -by + 50, z0, z1),
        box(200, 290, -by, by, z0, z1),
        box(900, 990, -by, by, z0, z1),
        box(1650, 1740, -by, by, z0, z1),
        box(2360, 2450, -by, by, z0, z1),
        box(400, 2250, -290, 290, z0 - 10, z0 + 6),  # düz alt koruma sacı
    ])
    A["Main_Spine_S355"] = (spine, C["chassis"])

    # Açılı ön koruma plakası (skid plate) + lazer kesim soğutma yarıkları
    skid_pts = [(40, 660), (260, 480), (310, 480), (90, 660)]
    skid = side_profile(skid_pts, -310, 310)
    A["Front_Skid_Plate"] = (skid, C["gunmetal"])

    for name, xc in (("Front", X_FA), ("Rear", X_RA)):
        sleeve = box(xc - 65, xc + 65, -340, 340, z0 - 6, z1 + 6)
        holes = union([
            cyl((xc, s * y, z1 + 12), (0, 0, -1), 12, 140)
            for s in (1, -1) for y in (240, 290)
        ])
        A[f"Telescopic_Axle_{name}_Sleeve"] = (sleeve.cut(holes), C["chassis"])

    # 02_DRIVETRAIN_CORNERS ---------------------------------------------------
    for cname, xc in (("F", X_FA), ("R", X_RA)):
        for sname, s in (("L", 1), ("R", -1)):
            for pname, (shape, col) in corner(xc, s, track).items():
                A[f"Corner_{cname}{sname}_{pname}"] = (shape, col)

    # 05_BODYWORK_COVERS (Pahlı arazi kaportası + alt zırhlı gövde + dodikler)
    tub_pts = [
        (100, 700), (240, 620), (260, 720), (620, 720), (760, 520),
        (1780, 520), (1920, 720), (2420, 720), (2540, 800), (2560, 880), (80, 880)
    ]
    lower_tub = side_profile(tub_pts, -480, 480)
    lower_tub = try_chamfer(lower_tub, "|X", 14)
    A["Lower_Armored_Tub"] = (lower_tub, C["gunmetal"])

    hood_pts = [
        (50, 860), (260, 980), (580, P["BODY_TOP"]), (2500, P["BODY_TOP"]),
        (2580, 940), (2560, 850), (2400, 800), (1900, 800), (1760, 840),
        (780, 840), (640, 800), (100, 800)
    ]
    upper_hood = side_profile(hood_pts, -560, 560)
    upper_hood = try_chamfer(upper_hood, "|X and >Z", 26)
    A["Upper_Body_Shell"] = (upper_hood, C["body_green"])

    # Çamurluk dodikleri (ön & arka, sol & sağ)
    f_flare_pts = [(140, 740), (260, 840), (660, 840), (780, 740), (720, 710), (630, 790), (290, 790), (200, 710)]
    r_flare_pts = [(1860, 740), (1980, 840), (2400, 840), (2520, 750), (2460, 720), (2370, 790), (2010, 790), (1920, 710)]
    for sname, s in (("L", 1), ("R", -1)):
        y0, y1 = (500, 640) if s > 0 else (-640, -500)
        A[f"Fender_Flare_F{sname}"] = (side_profile(f_flare_pts, y0, y1), C["gunmetal"])
        A[f"Fender_Flare_R{sname}"] = (side_profile(r_flare_pts, y0, y1), C["gunmetal"])

    # 03_ENERGY_ELECTRONICS: 2x3 LFP batarya çekmecesi + mandallar -----------
    for sname, s in (("L", 1), ("R", -1)):
        for i in range(3):
            xc = 940 + i * 340
            y_in, y_out = (480, 512) if s > 0 else (-512, -480)
            A[f"Battery_Drawer_{sname}{i+1}"] = (box(xc - 150, xc + 150, y_in, y_out, 550, 790), C["chassis"])
            ly0, ly1 = (505, 535) if s > 0 else (-535, -505)
            A[f"Battery_Latch_{sname}{i+1}"] = (box(xc - 20, xc + 20, ly0, ly1, 745, 840), C["lime"])
            hy0, hy1 = (505, 532) if s > 0 else (-532, -505)
            A[f"Battery_Handle_{sname}{i+1}"] = (box(xc - 55, xc + 55, hy0, hy1, 638, 664), C["safety"])
    A["PDU_IP67_Enclosure"] = (box(1000, 1600, -160, 160, 595, 760), C["motor"])

    # Ön tampon + lime köşe koruyucular + kurtarma halkaları + gömülü farlar -
    A["Front_Bumper_Beam"] = (box(0, 105, -480, 480, 670, 790), C["body_green"])
    A["Front_Radar_Port"] = (box(-12, 20, -110, 110, 695, 765), C["glass"])
    for sname, s in (("L", 1), ("R", -1)):
        cy0, cy1 = (440, 600) if s > 0 else (-600, -440)
        A[f"Front_Bumper_Cap_{sname}"] = (box(8, 128, cy0, cy1, 668, 792), C["lime"])
        # Kurtarma halkası (D-shackle)
        A[f"Tow_Shackle_{sname}"] = (box(-50, 10, s * 260 - 25, s * 260 + 25, 680, 750), C["lime"])
        # Gömülü LED DRL far
        hy0, hy1 = (275, 465) if s > 0 else (-465, -275)
        A[f"Headlight_DRL_{sname}"] = (box(38, 72, hy0, hy1, 818, 842), C["led"])
        # Arka LED stop lambası
        ty0, ty1 = (290, 470) if s > 0 else (-470, -290)
        A[f"Taillight_{sname}"] = (box(2565, 2595, ty0, ty1, 875, 910), C["red"])
    A["Rear_Bumper_Beam"] = (box(2515, 2600, -460, 460, 780, 880), C["chassis"])

    # 04_SENSORS_SAFETY: Eğimli A-çerçeve sensör kemeri + LiDAR + 2x RTK -----
    mast = union([
        rod((140, 420, 780), (440, 300, 1320), 26),
        rod((140, -420, 780), (440, -300, 1320), 26),
        rod((620, 420, 1010), (460, 300, 1320), 24),
        rod((620, -420, 1010), (460, -300, 1320), 24),
        box(370, 530, -370, 370, 1295, 1365),
    ])
    A["Sensor_Mast_Arch"] = (mast, C["gunmetal"])
    A["LED_Work_Light_Bar"] = (box(355, 405, -175, 175, 1245, 1295), C["led"])
    A["LiDAR_Unit"] = (
        cyl((450, 0, 1365), (0, 0, 1), 54, 24)
        .union(cyl((450, 0, 1389), (0, 0, 1), 50, 62))
        .union(cyl((450, 0, 1451), (0, 0, 1), 54, P["MAST_TOP"] - 1451)),
        C["glass"],
    )
    for sname, s in (("L", 1), ("R", -1)):
        A[f"RTK_Antenna_{sname}"] = (
            cyl((450, s * 300, 1365), (0, 0, 1), 14, 42)
            .union(cyl((450, s * 300, 1407), (0, 0, 1), 58, 18))
            .union(sphere_dome((450, s * 300, 1422), 54)),
            C["white"],
        )
        A[f"Stereo_Camera_{sname}"] = (box(352, 428, s * 245 - 55, s * 245 + 55, 1245, 1298), C["chassis"])

    # 4 Köşe Acil Stop + 2 Arka Flaşör
    for i, (x, y, z) in enumerate([(240, 490, 990), (240, -490, 990), (2440, 480, 1020), (2440, -480, 1020)]):
        A[f"Estop_{i+1}_Base"] = (box(x - 32, x + 32, y - 32, y + 32, z, z + 34), C["yellow"])
        A[f"Estop_{i+1}_Button"] = (cyl((x, y, z + 34), (0, 0, 1), 24, 26), C["red"])
    for sname, s in (("L", 1), ("R", -1)):
        A[f"Amber_Beacon_{sname}"] = (cyl((2440, s * 340, 1020), (0, 0, 1), 32, 85), C["safety"])

    # 06_MA1_INTERFACES: D (Üst Platform), B (Göbek Altı), R (Arka Askı) -----
    dx0, dx1 = P["DECK_X"]
    dw = P["DECK_W"] / 2.0
    deck = box(dx0, dx1, -dw, dw, P["BODY_TOP"], P["DECK_TOP"])
    slots = union([
        box(dx0 + 50, dx1 - 50, y - 7, y + 7, P["DECK_TOP"] - 8, P["DECK_TOP"] + 1)
        for y in range(-450, 451, 150)
    ])
    A["MA1_D_Top_Deck"] = (deck.cut(slots), C["alu"])
    for i, (x, y) in enumerate([(dx0 + 60, dw - 60), (dx0 + 60, -dw + 60), (dx1 - 60, dw - 60), (dx1 - 60, -dw + 60)]):
        A[f"MA1_D_TwistLock_{i+1}"] = (box(x - 38, x + 38, y - 38, y + 38, P["DECK_TOP"], P["DECK_TOP"] + 28), C["safety"])

    # B – Göbek altı raylar
    for sname, s in (("L", 1), ("R", -1)):
        A[f"MA1_B_Rail_{sname}"] = (box(850, 1750, s * by - 38, s * by + 38, 455, z0), C["chassis"])
        for x in (900, 1700):
            A[f"MA1_B_Pin_{sname}_{x}"] = (cyl((x, s * by - 45, 440), (0, s, 0), 10, 90), C["safety"])

    # R – Arka ISO 730 Kat.1 üç nokta askı
    half = 683.0 / 2.0
    for sname, s in (("L", 1), ("R", -1)):
        A[f"MA1_R_LowerLink_{sname}"] = (rod((2280, s * 240, 560), (2620, s * half, 480), 20), C["chassis"])
        A[f"MA1_R_LiftActuator_{sname}"] = (rod((2360, s * 280, 880), (2520, s * 310, 500), 24), C["gunmetal"])
    A["MA1_R_TopLink"] = (rod((2360, 0, 900), (2620, 0, 860), 18), C["chrome"])
    aframe = union([
        rod((2635, half, 480), (2635, 0, 860), 22),
        rod((2635, -half, 480), (2635, 0, 860), 22),
        rod((2635, -half, 480), (2635, half, 480), 22),
    ])
    A["MA1_R_QuickCoupler_AFrame"] = (aframe, C["safety"])
    return A


# ---------------------------------------------------------------- modüller
def mod_crate_deck():
    """MOD01 – Hasat Kasa Taşıma Platformu (MA-1 D)."""
    A = {}
    dx0, dx1 = P["DECK_X"]
    dw = P["DECK_W"] / 2.0
    z = P["DECK_TOP"] + 25
    A["MOD01_SubFrame"] = (box(dx0 + 20, dx1 - 20, -dw + 20, dw - 20, z, z + 35), C["alu"])

    zt = z + 275
    rails = []
    for x in (dx0 + 40, 1080, 1520, dx1 - 40):
        for y in (-dw + 40, dw - 40):
            rails.append(rod((x, y, z + 35), (x, y, zt), 16))
    for y in (-dw + 40, dw - 40):
        rails.append(rod((dx0 + 40, y, zt), (dx1 - 40, y, zt), 16))
        rails.append(rod((dx0 + 40, y, z + 155), (dx1 - 40, y, z + 155), 12))
    for x in (dx0 + 40, dx1 - 40):
        rails.append(rod((x, -dw + 40, zt), (x, dw - 40, zt), 16))
    A["MOD01_Guard_Rails"] = (union(rails), C["lime"])

    k = 0
    for cx in (690, 1330):
        for cy in (-415, 25):
            c = box(cx, cx + 580, cy, cy + 390, z + 35, z + 275)
            c = c.cut(box(cx + 16, cx + 564, cy + 16, cy + 374, z + 52, z + 280))
            A[f"MOD01_Harvest_Crate_{k+1}"] = (c, C["crate"])
            k += 1
    return A


def mod_mower(stroke=0, cut=60):
    """MOD02 – Göbek Altı 1500 mm Alçak Profil Biçme Tablası (MA-1 B)."""
    A = {}
    zb = cut + stroke
    zt = zb + 140
    # Pahlı düşük profilli tabla gövdesi
    shell = box(900, 1720, -750, 750, zb, zt)
    shell = try_chamfer(shell, "|Z", 110)
    shell = shell.cut(box(908, 1712, -742, 742, zb - 1, zt - 8))
    A["MOD02_Deck_Shell"] = (shell, C["lime"])
    A["MOD02_Rub_Skirt"] = (box(910, 1700, -740, 740, zb - 25, zb + 35), C["chassis"])
    for i, (xx, yy) in enumerate([(1240, -480), (1360, 0), (1240, 480)]):
        A[f"MOD02_Spindle_Motor_{i+1}"] = (cyl((xx, yy, zt), (0, 0, 1), 70, 125), C["gunmetal"])
        A[f"MOD02_Spindle_Cap_{i+1}"] = (cyl((xx, yy, zt + 125), (0, 0, 1), 54, 22), C["safety"])
    for i, (xx, yy) in enumerate([(920, -580), (920, 580), (1680, -580), (1680, 580)]):
        A[f"MOD02_Caster_Wheel_{i+1}"] = (cyl((xx, yy - 22, 65 + stroke), (0, 1, 0), 65, 44), C["tire"])
    for sname, s in (("L", 1), ("R", -1)):
        A[f"MOD02_Lift_Link_F{sname}"] = (rod((1050, s * 220, zt), (960, s * 220, 455), 14), C["chassis"])
        A[f"MOD02_Lift_Link_R{sname}"] = (rod((1550, s * 220, zt), (1640, s * 220, 455), 14), C["chassis"])
    return A


def mod_cultivator(shift=0):
    """MOD03 – Sıra Arası Hassas Çapa (MA-1 R)."""
    A = {}
    y_off = shift
    A["MOD03_Toolbar"] = (box(2710, 2810, -810 + y_off, 810 + y_off, 510, 610), C["lime"])
    A["MOD03_SideShift_Rail"] = (cyl((2700, -700, 620), (0, 1, 0), 16, 1400), C["chrome"])
    A["MOD03_RowCam_Mast"] = (rod((2760, y_off, 610), (2760, y_off, 1020), 16), C["chassis"])
    A["MOD03_RowCam"] = (box(2760, 2840, y_off - 60, y_off + 60, 990, 1045), C["gunmetal"])
    for i, yu in enumerate([-660, -220, 220, 660]):
        y = yu + y_off
        A[f"MOD03_U{i+1}_LinkTop"] = (rod((2810, y, 590), (3080, y, 440), 12), C["gunmetal"])
        A[f"MOD03_U{i+1}_LinkBot"] = (rod((2810, y, 510), (3080, y, 360), 12), C["gunmetal"])
        A[f"MOD03_U{i+1}_GaugeWheel"] = (cyl((3040, y - 28, 110), (0, 1, 0), 110, 56), C["tire"])
        A[f"MOD03_U{i+1}_Tine"] = (rod((3120, y, 420), (3160, y, 50), 11), C["chrome"])
        A[f"MOD03_U{i+1}_Sweep"] = (box(3100, 3190, y - 75, y + 75, 25, 50), C["safety"])
    return A


# ---------------------------------------------------------------- montaj
def to_assy(name, parts):
    a = cq.Assembly(name=name)
    for k, (shape, col) in parts.items():
        a.add(shape, name=k, color=col)
    return a


def bbox(parts):
    import functools
    bbs = [s.val().BoundingBox() for s, _ in parts.values()]
    return functools.reduce(lambda a, b: a.add(b), bbs)
