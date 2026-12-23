"""Kitaplıktaki kapak görsellerini site için küçültür.

Kaynak (C:\\book\\kitaplik) olduğu gibi bırakılır; yalnızca siteye kopyalanan
kitaplik/*/gorseller dosyaları işlenir. Üretim (uret.js) sonunda çalışır.
"""
from __future__ import annotations

import os
import sys

from PIL import Image

EN_FAZLA_GENISLIK = 640
TEKRAR_SIKISTIRMA_BAYT = 700 * 1024
EN_FAZLA_BAYT = 320 * 1024
JPEG_KALITE = 84

UZANTILAR = {".jpg", ".jpeg", ".png", ".webp"}
# Yalnızca kapak görselleri küçültülür; bölüm içi ekran görüntülerinin
# okunabilirliği bozulmasın.
ISLENECEK_ON_EKLER = ("kapak",)


def isle(yol: str) -> tuple[int, int]:
    boyut_once = os.path.getsize(yol)

    uzanti = os.path.splitext(yol)[1].lower()
    try:
        with Image.open(yol) as im:
            im.load()
            genislik, yukseklik = im.size
            if genislik > EN_FAZLA_GENISLIK:
                oran = EN_FAZLA_GENISLIK / genislik
                yeni = im.resize(
                    (EN_FAZLA_GENISLIK, max(1, round(yukseklik * oran))),
                    Image.LANCZOS,
                )
            elif boyut_once > TEKRAR_SIKISTIRMA_BAYT:
                # Zaten küçük ölçekli ama gereksiz büyük dosya: yalnızca yeniden sıkıştırılır.
                yeni = im.copy()
            else:
                return 0, 0

            if uzanti == ".png":
                yeni.save(yol, "PNG", optimize=True)
            else:
                if yeni.mode in ("RGBA", "LA", "P"):
                    rgba = yeni.convert("RGBA")
                    zemin = Image.new("RGB", rgba.size, (255, 255, 255))
                    zemin.paste(rgba, mask=rgba.split()[-1])
                    yeni = zemin
                elif yeni.mode != "RGB":
                    yeni = yeni.convert("RGB")
                yeni.save(yol, "JPEG", quality=JPEG_KALITE, optimize=True, progressive=True)
    except Exception as hata:  # bozuk dosya üretimi durdurmasın
        print(f"  atlandı: {yol} ({hata})")
        return 0, 0

    boyut_sonra = os.path.getsize(yol)
    if boyut_sonra >= boyut_once:
        return 0, 0
    return 1, boyut_once - boyut_sonra


def main() -> int:
    kok = os.path.join(os.getcwd(), "kitaplik")
    if not os.path.isdir(kok):
        print("kitaplik klasörü yok, görsel daraltma atlandı.")
        return 0

    sayi = 0
    kazanc = 0
    # Hem kitaplik/<kitap>/gorseller hem de kitaplik/en/<kitap>/gorseller
    # klasörleri işlenir.
    for kokdizin, _altlar, _dosyalar in os.walk(kok):
        if os.path.basename(kokdizin) != "gorseller":
            continue
        for ad in sorted(os.listdir(kokdizin)):
            if os.path.splitext(ad)[1].lower() not in UZANTILAR:
                continue
            if not ad.lower().startswith(ISLENECEK_ON_EKLER):
                continue
            s, k = isle(os.path.join(kokdizin, ad))
            sayi += s
            kazanc += k

    if sayi:
        print(f"Görseller daraltıldı: {sayi} dosya, {kazanc / 1048576:.1f} MB kazanç")
    else:
        print("Görseller zaten uygun boyutta.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
