"""Slider görsellerini kodla üretir.

Dış kaynak kullanmadan, sitenin lacivert-mavi paletine uyan soyut teknoloji
görselleri oluşturur. Sol taraf başlık yazısı için boş bırakılır.
"""
from __future__ import annotations

import math
import os

from PIL import Image, ImageDraw, ImageFilter

G = 1920
Y = 1080
CIKTI = os.path.join("images", "slider")

LACIVERT = (11, 18, 32)
MAVI = (30, 58, 138)
ACIK_MAVI = (96, 165, 250)
MOR = (99, 102, 241)
CAM = (226, 236, 255)


def radyal(yaricap, merkez, renk, a=255):
    kat = Image.new("RGBA", (G, Y), (0, 0, 0, 0))
    d = ImageDraw.Draw(kat)
    x, y = merkez
    for i in range(24, 0, -1):
        r = yaricap * i / 24
        alfa = int(a * (1 - i / 24) ** 1.4)
        d.ellipse([x - r, y - r * 0.75, x + r, y + r * 0.75], fill=renk + (alfa,))
    return kat.filter(ImageFilter.GaussianBlur(60))


def taban():
    im = Image.new("RGBA", (G, Y), LACIVERT + (255,))
    d = ImageDraw.Draw(im)
    for y in range(Y):
        t = y / Y
        r = int(LACIVERT[0] + (MAVI[0] - LACIVERT[0]) * t * 0.85)
        g = int(LACIVERT[1] + (MAVI[1] - LACIVERT[1]) * t * 0.85)
        b = int(LACIVERT[2] + (MAVI[2] - LACIVERT[2]) * t * 0.95)
        d.line([(0, y), (G, y)], fill=(r, g, b, 255))

    im = Image.alpha_composite(im, radyal(1000, (1520, 300), (37, 99, 235), 120))
    im = Image.alpha_composite(im, radyal(760, (1180, 880), MOR, 95))
    im = Image.alpha_composite(im, radyal(520, (1740, 820), (56, 189, 248), 70))
    return im


def izgara(im, adim=80, alfa=13):
    kat = Image.new("RGBA", (G, Y), (0, 0, 0, 0))
    d = ImageDraw.Draw(kat)
    for x in range(0, G, adim):
        d.line([(x, 0), (x, Y)], fill=(148, 180, 255, alfa))
    for y in range(0, Y, adim):
        d.line([(0, y), (G, y)], fill=(148, 180, 255, alfa))
    # Sol tarafta ızgarayı söndür (başlık okunurluğu).
    maske = Image.new("L", (G, Y), 255)
    ImageDraw.Draw(maske).rectangle([0, 0, 620, Y], fill=35)
    kat.putalpha(Image.composite(kat.getchannel("A"), Image.new("L", (G, Y), 0), maske))
    return Image.alpha_composite(im, kat)


def katman(im, ciz):
    """Yarı saydam şekilleri doğru harmanlar (alfa korunur)."""
    kat = Image.new("RGBA", (G, Y), (0, 0, 0, 0))
    ciz(ImageDraw.Draw(kat))
    return Image.alpha_composite(im, kat)


def parlak(im, ciz, renk=ACIK_MAVI, alfa=80, blur=18):
    kat = Image.new("RGBA", (G, Y), (0, 0, 0, 0))
    ciz(ImageDraw.Draw(kat), renk + (alfa,))
    return Image.alpha_composite(im, kat.filter(ImageFilter.GaussianBlur(blur)))


def dugum_agi(im, noktalar, baglar, renk=ACIK_MAVI, alfa=150):
    def ciz(d):
        for a, b in baglar:
            d.line([noktalar[a], noktalar[b]], fill=renk + (alfa // 4,), width=2)
        for x, y in noktalar:
            d.ellipse([x - 15, y - 15, x + 15, y + 15], outline=renk + (alfa // 5,), width=2)
            d.ellipse([x - 5, y - 5, x + 5, y + 5], fill=renk + (alfa,))
    return katman(im, ciz)


def cam_panel(d, x, y, w, h, alfa=26, kenar=120, yuvarlak=18):
    d.rounded_rectangle([x, y, x + w, y + h], yuvarlak,
                        fill=(255, 255, 255, alfa),
                        outline=(168, 200, 255, kenar), width=2)


# ---------------------------- Sahneler ----------------------------
def sahne_web(im):
    im = dugum_agi(im, [(1120, 250), (1330, 160), (1520, 300), (1700, 200),
                        (1260, 430), (1500, 520), (1720, 430), (1600, 660)],
                   [(0, 1), (1, 2), (2, 3), (0, 4), (4, 5), (5, 6), (4, 7), (5, 7), (2, 5), (1, 4)])

    def paneller(d):
        cam_panel(d, 1170, 330, 600, 400, 22, 90)
        cam_panel(d, 1240, 400, 610, 410, 30, 130)

    im = parlak(im, lambda d, r: cam_panel(d, 1240, 400, 610, 410, 0, 0), ACIK_MAVI, 55, 24)
    im = katman(im, paneller)

    renkler = [ACIK_MAVI, MOR, (56, 189, 248), (147, 197, 253)]

    def satirlar(d):
        for i in range(6):
            w = 300 if i % 3 else 180
            d.rounded_rectangle([1275, 445 + i * 54, 1275 + w, 445 + i * 54 + 14], 7,
                                fill=renkler[i % 4] + (130,))
        # Pencerenin üst noktaları
        for i in range(3):
            d.ellipse([1265 + i * 22, 415, 1277 + i * 22, 427], fill=(200, 220, 255, 120))

    return katman(im, satirlar)


def sahne_veritabani(im):
    im = dugum_agi(im, [(1150, 220), (1290, 330), (1460, 240), (1650, 340),
                        (1180, 470), (1400, 520), (1620, 500)],
                   [(0, 1), (1, 2), (2, 3), (0, 4), (4, 5), (5, 6), (3, 6), (1, 5)])

    def silindir(d, cx, cy, rx, ry, h, alfa, kenar):
        d.ellipse([cx - rx, cy - ry, cx + rx, cy + ry], outline=kenar,
                  fill=(120, 170, 255, alfa // 2), width=3)
        d.rectangle([cx - rx, cy, cx + rx, cy + h], fill=(120, 170, 255, alfa // 2))
        d.line([(cx - rx, cy), (cx - rx, cy + h)], fill=kenar, width=3)
        d.line([(cx + rx, cy), (cx + rx, cy + h)], fill=kenar, width=3)
        d.arc([cx - rx, cy + h - ry, cx + rx, cy + h + ry], 0, 180, fill=kenar, width=3)

    def ciz(d, renk):
        for i in range(3):
            silindir(d, 1370, 340 + i * 160, 215, 54, 112, 60, renk)

    im = parlak(im, lambda d, r: silindir(d, 1370, 340, 215, 54, 112, 0, r), ACIK_MAVI, 55, 26)
    return katman(im, lambda d: [silindir(d, 1370, 340 + i * 160, 215, 54, 112, 70,
                                          (150, 200, 255, 190)) for i in range(3)])


def sahne_yazilim(im):
    im = dugum_agi(im, [(1160, 300), (1320, 220), (1500, 330), (1690, 250),
                        (1250, 520), (1470, 560), (1670, 470)],
                   [(0, 1), (1, 2), (2, 3), (0, 4), (4, 5), (5, 6), (3, 6), (2, 5)])

    def parantez(d, renk):
        d.line([(1240, 330), (1170, 520), (1240, 710)], fill=renk, width=22, joint="curve")
        d.line([(1560, 330), (1630, 520), (1560, 710)], fill=renk, width=22, joint="curve")
        for x, y, w, h in [(1300, 380, 140, 90), (1320, 500, 170, 90), (1300, 620, 120, 80)]:
            d.rounded_rectangle([x, y, x + w, y + h], 14, fill=renk)

    im = parlak(im, lambda d, r: parantez(d, r), MOR, 55, 28)
    im = katman(im, lambda d: parantez(d, (180, 200, 255, 150)))

    def bloklar(d):
        for i, (x, y, w, h) in enumerate([(1310, 392, 120, 66), (1330, 512, 150, 66), (1310, 632, 100, 56)]):
            d.rounded_rectangle([x, y, x + w, y + h], 12,
                                fill=((MOR if i % 2 else ACIK_MAVI) + (120,)))

    return katman(im, bloklar)


def sahne_rpa(im):
    im = dugum_agi(im, [(1120, 260), (1280, 200), (1450, 300), (1620, 220),
                        (1200, 470), (1400, 520), (1600, 450)],
                   [(0, 1), (1, 2), (2, 3), (0, 4), (4, 5), (5, 6), (3, 6)])

    eklemler = [(1180, 790), (1330, 620), (1500, 700), (1660, 560)]

    def kol(d, renk):
        d.line(eklemler, fill=renk, width=24, joint="curve")
        for x, y in eklemler:
            d.ellipse([x - 32, y - 32, x + 32, y + 32], outline=renk, width=10,
                      fill=(120, 170, 255, 40))

    im = parlak(im, lambda d, r: kol(d, r), ACIK_MAVI, 50, 26)
    im = katman(im, lambda d: kol(d, (185, 210, 255, 160)))

    def disli(d):
        cx, cy, r = 1700, 830, 68
        for k in range(12):
            a = k * math.pi / 6
            d.line([(cx + r * math.cos(a), cy + r * math.sin(a)),
                    (cx + (r + 24) * math.cos(a), cy + (r + 24) * math.sin(a))],
                   fill=(185, 210, 255, 160), width=12)
        d.ellipse([cx - r, cy - r, cx + r, cy + r], outline=(185, 210, 255, 170), width=9)

    return katman(im, disli)


def sahne_excel(im):
    im = dugum_agi(im, [(1180, 240), (1360, 190), (1560, 270), (1720, 210)],
                   [(0, 1), (1, 2), (2, 3)])

    def tablo(d):
        x0, y0 = 1130, 430
        for i in range(7):
            d.line([(x0, y0 + i * 62), (x0 + 660, y0 + i * 62)], fill=(160, 195, 255, 55), width=2)
        for i in range(9):
            d.line([(x0 + i * 82, y0), (x0 + i * 82, y0 + 6 * 62)], fill=(160, 195, 255, 55), width=2)
        d.rounded_rectangle([x0, y0, x0 + 660, y0 + 372], 12, outline=(168, 200, 255, 110), width=2)

    im = katman(im, tablo)

    def grafik(d):
        for i, h in enumerate([90, 150, 120, 210, 170, 240]):
            x = 1170 + i * 96
            d.rounded_rectangle([x, 800 - h, x + 60, 800], 8, fill=ACIK_MAVI + (140,))
        # Halka
        d.arc([1590, 545, 1810, 765], 20, 300, fill=MOR + (180,), width=26)
        d.arc([1590, 545, 1810, 765], 300, 360, fill=(56, 189, 248, 190), width=26)

    return katman(im, grafik)


SAHNELER = {
    "web": sahne_web,
    "veritabani": sahne_veritabani,
    "yazilim": sahne_yazilim,
    "rpa": sahne_rpa,
    "excel": sahne_excel,
}


def vinyet(im):
    maske = Image.new("L", (G, Y), 0)
    ImageDraw.Draw(maske).ellipse([-G * 0.25, -Y * 0.35, G * 1.15, Y * 1.25], fill=255)
    maske = maske.filter(ImageFilter.GaussianBlur(180))
    koyu = Image.new("RGBA", (G, Y), (5, 8, 18, 255))
    return Image.composite(im, koyu, maske)


def main():
    os.makedirs(CIKTI, exist_ok=True)
    for ad, sahne in SAHNELER.items():
        im = izgara(taban())
        im = sahne(im)
        im = vinyet(im).convert("RGB")
        yol = os.path.join(CIKTI, "slider-" + ad + ".jpg")
        im.save(yol, "JPEG", quality=88, optimize=True, progressive=True)
        print(ad, im.size, round(os.path.getsize(yol) / 1024), "KB")


if __name__ == "__main__":
    main()
