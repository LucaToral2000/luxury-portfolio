"""Technical Emblems para Services (lucatoral.com). Geometría generada para que las cuatro compartan sistema:
lienzo 1200×750, huella ~360 px de alto centrada ópticamente, trazo fijo en píxeles de pantalla (non-scaling-stroke):
primario 1.25 px #E8E0D5, secundario 1 px #77716A (construcción, discontinuo), acento 1.25 px #B39A77 (uno por emblema)."""
import math
from pathlib import Path

W, H = 1200, 750
CX, CY = 600, 375
P, S, A = "#E8E0D5", "#77716A", "#B39A77"
OUT = Path(__file__).resolve().parent.parent / "assets" / "images" / "services"
OUT.mkdir(exist_ok=True)


def f(v):
    return f"{v:.2f}".rstrip("0").rstrip(".")


def pt(x, y):
    return f"{f(x)} {f(y)}"


def line(x1, y1, x2, y2, c=P, w=1.25, dash=None, op=None):
    d = f' stroke-dasharray="{dash}"' if dash else ""
    o = f' stroke-opacity="{op}"' if op else ""
    return f'<line x1="{f(x1)}" y1="{f(y1)}" x2="{f(x2)}" y2="{f(y2)}" stroke="{c}" stroke-width="{w}"{d}{o}/>'


def path(d, c=P, w=1.25, dash=None, fill="none", op=None):
    da = f' stroke-dasharray="{dash}"' if dash else ""
    o = f' stroke-opacity="{op}"' if op else ""
    return f'<path d="{d}" stroke="{c}" stroke-width="{w}" fill="{fill}"{da}{o}/>'


def circle(cx, cy, r, c=P, w=1.25, dash=None, fill="none"):
    da = f' stroke-dasharray="{dash}"' if dash else ""
    return f'<circle cx="{f(cx)}" cy="{f(cy)}" r="{f(r)}" stroke="{c}" stroke-width="{w}" fill="{fill}"{da}/>'


def ellipse(cx, cy, rx, ry, c=P, w=1.25, dash=None):
    da = f' stroke-dasharray="{dash}"' if dash else ""
    return f'<ellipse cx="{f(cx)}" cy="{f(cy)}" rx="{f(rx)}" ry="{f(ry)}" stroke="{c}" stroke-width="{w}" fill="none"{da}/>'


def arc_pts(cx, cy, rx, ry, a0, a1, n=64):
    return [(cx + rx * math.cos(math.radians(a0 + (a1 - a0) * i / n)), cy + ry * math.sin(math.radians(a0 + (a1 - a0) * i / n))) for i in range(n + 1)]


def poly(pts, close=False):
    d = "M" + " L".join(pt(x, y) for x, y in pts)
    return d + (" Z" if close else "")


def node(x, y, c=A, r=4):
    """Punto de construcción: círculo pequeño sin relleno."""
    return f'<circle cx="{f(x)}" cy="{f(y)}" r="{r}" stroke="{c}" stroke-width="1.25" fill="#1B1B1B"/>'


def dot(x, y, c=A, r=3):
    return f'<circle cx="{f(x)}" cy="{f(y)}" r="{r}" fill="{c}"/>'


DASH = "6 7"
CENTER = "22 6 3 6"  # línea de eje (trazo-punto)


def svg(name, title, body):
    s = (
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" fill="none" stroke-linecap="round" '
        f'stroke-linejoin="round" role="img" aria-label="{title}">\n'
        f"<title>{title}</title>\n"
        '<g vector-effect="non-scaling-stroke">\n' + "\n".join(body) + "\n</g>\n</svg>\n"
    )
    # non-scaling-stroke se aplica por elemento
    s = s.replace("/>", ' vector-effect="non-scaling-stroke"/>').replace(
        '<g vector-effect="non-scaling-stroke" vector-effect="non-scaling-stroke">', "<g>"
    )
    (OUT / name).write_text(s)


# ---------------------------------------------------------------- 01 Diseño: alzado de anillo + talla + construcción
def design():
    b = []
    ox, oy = CX, CY + 24  # centro del aro
    R, r = 132, 110
    Rc = 178  # circunferencia de construcción
    b.append(line(ox, oy - 250, ox, oy + 200, S, 1, CENTER))
    b.append(line(ox - 215, oy, ox + 215, oy, S, 1, CENTER))
    b.append(circle(ox, oy, Rc, S, 1, DASH))
    # aro: abierto arriba donde entra el engaste
    b.append(path(poly(arc_pts(ox, oy, R, R, -90 + 24, 270 - 24))))
    b.append(path(poly(arc_pts(ox, oy, r, r, -90 + 30, 270 - 30))))
    # talla brillante de perfil
    gw, tw = 80, 45
    gy = oy - R - 42  # rondís
    ty = gy - 29      # mesa
    cul = gy + 62     # culet (entra en el hueco del aro)
    b.append(path(poly([(ox - tw, ty), (ox + tw, ty), (ox + gw, gy), (ox, cul), (ox - gw, gy)], True)))
    b.append(line(ox - gw, gy, ox + gw, gy))
    fac = [f"M{pt(ox - tw, ty)} L{pt(ox - 34, gy)} L{pt(ox, ty)} L{pt(ox + 34, gy)} L{pt(ox + tw, ty)}",
           f"M{pt(ox - 34, gy)} L{pt(ox, cul)} L{pt(ox + 34, gy)}"]
    b.append(path(" ".join(fac), P, 1, op=0.55))
    # garras rectas: del extremo del aro al rondís
    for sgn in (-1, 1):
        a0 = math.radians(-90 + sgn * 24)
        sx, sy = ox + R * math.cos(a0), oy + R * math.sin(a0)
        b.append(line(sx, sy, ox + sgn * (gw - 6), gy - 8))
        a1 = math.radians(-90 + sgn * 30)
        ix, iy = ox + r * math.cos(a1), oy + r * math.sin(a1)
        b.append(line(ix, iy, ox + sgn * 22, cul - 22))
    # acento: tramo de la circunferencia de construcción que fija la altura del engaste, con sus nodos
    b.append(path(poly(arc_pts(ox, oy, Rc, Rc, -148, -32)), A))
    for ang in (-148, -32):
        b.append(node(ox + Rc * math.cos(math.radians(ang)), oy + Rc * math.sin(math.radians(ang))))
    b.append(line(ox, oy, ox + Rc * math.cos(math.radians(-32)), oy + Rc * math.sin(math.radians(-32)), A, 1, op=0.7))
    b.append(dot(ox, oy, A, 3))
    svg("service-design.svg", "Design and collection development", b)


# ---------------------------------------------------------------- 02 CAD: aro en proyección con sección rayada
def cad():
    b = []
    cx, cy = CX, CY + 10
    Ro, Ri, k, h = 206, 168, 0.32, 112
    top, bot = cy - h / 2, cy + h / 2
    b.append(line(cx, top - Ro * k - 70, cx, bot + Ro * k + 40, S, 1, CENTER))
    b.append(line(cx - Ro - 56, top, cx + Ro + 56, top, S, 1, CENTER))
    b.append(path(poly(arc_pts(cx, bot, Ro, Ro * k, 180, 360)), S, 1, DASH))
    b.append(path(poly(arc_pts(cx, bot, Ri, Ri * k, 0, 180)), S, 1, DASH))
    b.append(ellipse(cx, top, Ro, Ro * k))
    b.append(ellipse(cx, top, Ri, Ri * k))
    b.append(path(poly(arc_pts(cx, bot, Ro, Ro * k, 0, 180))))
    b.append(line(cx - Ro, top, cx - Ro, bot))
    b.append(line(cx + Ro, top, cx + Ro, bot))
    b.append(path(poly(arc_pts(cx, top + 30, Ri, Ri * k, 200, 340)), P, 1, op=0.5))
    xi, xo = cx + Ri, cx + Ro
    d = f"M{pt(xi, top)} L{pt(xi, bot)} L{pt(xo - 8, bot)} C{pt(xo + 12, bot - 30)} {pt(xo + 12, top + 30)} {pt(xo - 8, top)} Z"
    hatch = " ".join(f"M{pt(xi - 20, top + i * 12)} L{pt(xi + 60, top + i * 12 - 80)}" for i in range(0, 18))
    b.append(f'<clipPath id="sec"><path d="{d}"/></clipPath>')
    b.append(f'<g clip-path="url(#sec)">{path(hatch, A, 1, op=0.65)}</g>')
    b.append(path(d, A))
    yd = bot + Ro * k + 34
    b.append(line(cx - Ro, bot + 10, cx - Ro, yd + 12, S, 1))
    b.append(line(cx + Ro, bot + 10, cx + Ro, yd + 12, S, 1))
    b.append(line(cx - Ro, yd, cx + Ro, yd, S, 1))
    for x in (cx - Ro, cx + Ro):
        b.append(line(x - 8, yd + 8, x + 8, yd - 8, S, 1))
    svg("service-production-cad.svg", "Production CAD", b)


# ---------------------------------------------------------------- 03 Prototipado: capas (digital) → pieza sólida (física)
def proto():
    b = []
    cx = CX
    Rx, k, Hh, n = 186, 0.28, 248, 12
    base = CY + 112
    plat = base + Rx * k + 14
    b.append(line(cx, base - Hh - 44, cx, plat + 30, S, 1, CENTER))
    b.append(line(cx - Rx - 64, plat, cx + Rx + 64, plat, S, 1))
    ticks = " ".join(f"M{pt(cx + i * 24, plat)} L{pt(cx + i * 24 - 11, plat + 12)}" for i in range(-9, 10))
    b.append(path(ticks, S, 1))
    # mitad izquierda: capas (secciones a alturas iguales, como un laminado)
    for i in range(n + 1):
        t = i / n
        y = base - Hh * t
        rx = Rx * math.sqrt(max(0.0, 1 - t ** 2))
        if rx < 8:
            continue
        front = arc_pts(cx, y, rx, rx * k, 90, 180, 32)
        back = arc_pts(cx, y, rx, rx * k, 180, 270, 32)
        b.append(path(poly(back), P, 1, op=0.3))
        b.append(path(poly(front), P, 1 if i % 2 else 1.25, op=0.55 if i % 2 else None))
    # mitad derecha: la pieza sólida (solo su silueta y la base)
    b.append(path(poly(arc_pts(cx, base, Rx, Rx * k, 0, 90, 32))))
    # silueta completa del perfil
    prof = [(cx + Rx * math.cos(math.radians(a)), base - Hh * math.sin(math.radians(a))) for a in range(0, 181, 3)]
    b.append(path(poly(prof)))
    # acento: el plano de corte entre digital y físico
    b.append(line(cx, base - Hh, cx, base + Rx * k, A))
    b.append(node(cx, base - Hh))
    b.append(node(cx, base + Rx * k))
    svg("service-prototyping.svg", "Prototyping and metal samples", b)


# ---------------------------------------------------------------- 04 Visuales: talla brillante en planta + rayo de luz
def visuals():
    b = []
    cx, cy, R = CX, CY, 168
    T, Sr = 0.53 * R, 0.76 * R

    def P_(r, a):
        return (cx + r * math.cos(math.radians(a)), cy + r * math.sin(math.radians(a)))

    tv = [P_(T, 22.5 + 45 * k) for k in range(8)]
    st = [P_(Sr, 45 + 45 * k) for k in range(8)]
    gd = [P_(R, 22.5 + 45 * k) for k in range(8)]
    b.append(circle(cx, cy, R + 40, S, 1, DASH))
    b.append(line(cx, cy - R - 70, cx, cy + R + 70, S, 1, CENTER))
    b.append(circle(cx, cy, R))
    b.append(path(poly(tv, True)))
    facets = []
    for k in range(8):
        a, bb, s_ = tv[k], tv[(k + 1) % 8], st[k]
        facets.append(f"M{pt(*a)} L{pt(*s_)} L{pt(*bb)}")
        facets.append(f"M{pt(*s_)} L{pt(*gd[k])} M{pt(*s_)} L{pt(*gd[(k + 1) % 8])}")
        facets.append(f"M{pt(*tv[k])} L{pt(*gd[k])}")
        facets.append(f"M{pt(*s_)} L{pt(*P_(R, 45 + 45 * k))}")
    b.append(path(" ".join(facets), P, 1, op=0.6))
    e = P_(R + 150, 215)
    h1 = P_(T * 0.9, 205)
    h2 = P_(Sr * 0.9, 330)
    o = P_(R + 150, 318)
    b.append(path(poly([e, h1, h2, o]), A))
    b.append(node(*h1))
    b.append(node(*h2))
    svg("service-visuals.svg", "Visuals for launch", b)


# ---------------------------------------------------------------- 05 AI tools: anillo + red de nodos + destello
def ai():
    b = []
    cx, cy, R = CX, CY + 10, 150
    b.append(circle(cx, cy, R + 42, S, 1, DASH))
    b.append(line(cx - R - 80, cy, cx + R + 80, cy, S, 1, CENTER))
    b.append(circle(cx, cy, R))
    b.append(circle(cx, cy, R - 34))
    # red de nodos dentro del anillo (las conexiones de una red neuronal)
    pts = [(cx - 72, cy - 40), (cx - 72, cy + 40), (cx, cy - 66), (cx, cy), (cx, cy + 66), (cx + 72, cy - 40), (cx + 72, cy + 40)]
    edges = [(0, 2), (0, 3), (1, 3), (1, 4), (2, 5), (3, 5), (3, 6), (4, 6), (0, 1), (5, 6)]
    b.append(path(" ".join(f"M{pt(*pts[i])} L{pt(*pts[j])}" for i, j in edges), P, 1, op=0.6))
    for x, y in pts:
        b.append(node(x, y, P, 5))
    # destello de cuatro puntas, fuera del anillo
    sx, sy, r1, r2 = cx + R + 70, cy - R - 20, 46, 9
    star = []
    for k in range(8):
        rr = r1 if k % 2 == 0 else r2
        a = math.radians(-90 + 45 * k)
        star.append((sx + rr * math.cos(a), sy + rr * math.sin(a)))
    b.append(path(poly(star, True), A))
    b.append(line(sx - 52, sy + 52, cx + R * 0.72, cy - R * 0.72, A, 1, DASH))
    svg("service-ai.svg", "AI tools", b)


design(); cad(); proto(); visuals(); ai()
print("ok")
