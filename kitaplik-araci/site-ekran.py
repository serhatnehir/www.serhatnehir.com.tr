# -*- coding: utf-8 -*-
"""Mağaza görselleri için yerel site ekran görüntüsü aracı.
Kullanım: python kitaplik-araci/site-ekran.py [http://127.0.0.1:8791]
Playwright (Chromium) varsa bölümlere kaydırarak 1080x1920 PNG üretir;
yoksa Chrome/Edge headless ile ana sayfa görüntüsü alır.
"""
import os
import subprocess
import sys
import time
import urllib.request

KOK = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CIKTI = os.path.join(KOK, "store-assets", "google-play")
TABANLAR = [
    ("ekran-01-ana-sayfa.png", "/index.html", None),
    ("ekran-02-kitaplar.png", "/index.html", "#kitaplarim"),
    ("ekran-03-makale.png", "/makalelerim/yapay_zeka_hukuku.html", None),
    ("ekran-04-hakkinda.png", "/index.html", "#hakkimda"),
    ("ekran-05-projeler.png", "/index.html", "#projelerim"),
]
TARAYICILAR = [
    r"C:\Program Files\Google\Chrome\Application\chrome.exe",
    r"C:\Program Files (x86)\Google\Chrome\Application\chrome.exe",
    r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe",
    r"C:\Program Files\Microsoft\Edge\Application\msedge.exe",
]


def hazir_mi(url):
    try:
        urllib.request.urlopen(url, timeout=5).read(2048)
        return True
    except Exception:
        return False


def playwright_ile(taban):
    from playwright.sync_api import sync_playwright

    with sync_playwright() as p:
        tarayici = p.chromium.launch()
        sayfa = tarayici.new_page(viewport={"width": 540, "height": 960}, device_scale_factor=2)
        for ad, yol, secici in TABANLAR:
            sayfa.goto(taban + yol, wait_until="networkidle", timeout=60000)
            if secici:
                sayfa.evaluate(
                    """(sel) => { const e = document.querySelector(sel);
                       if (e) window.scrollTo(0, e.getBoundingClientRect().top + window.scrollY - 70); }""",
                    secici,
                )
                sayfa.wait_for_timeout(900)
            sayfa.screenshot(path=os.path.join(CIKTI, ad))
            print("OK  " + ad)
        tarayici.close()


def headless_ile(taban):
    tarayici = None
    for p in TARAYICILAR:
        if os.path.exists(p):
            tarayici = p
            break
    if not tarayici:
        raise SystemExit("Chrome, Edge veya Playwright bulunamadı.")
    for ad, yol, _ in TABANLAR:
        hedef = os.path.join(CIKTI, ad)
        cmd = [
            tarayici, "--headless=new", "--disable-gpu", "--no-sandbox",
            "--hide-scrollbars", "--force-device-scale-factor=2",
            "--window-size=540,960", "--virtual-time-budget=7000",
            "--screenshot=" + hedef, taban + yol,
        ]
        subprocess.run(cmd, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, timeout=90)
        zaman = time.time() + 20
        while not os.path.exists(hedef) and time.time() < zaman:
            time.sleep(0.5)
        print(("OK  " if os.path.exists(hedef) else "HATA") + " " + ad)


def main():
    taban = sys.argv[1] if len(sys.argv) > 1 else "http://127.0.0.1:8791"
    if not hazir_mi(taban + "/index.html"):
        raise SystemExit("Yerel sunucu yanıt vermiyor: " + taban)
    os.makedirs(CIKTI, exist_ok=True)
    try:
        playwright_ile(taban)
    except Exception as hata:
        print("Playwright kullanılamadı (" + str(hata)[:120] + "); headless Chrome deneniyor...")
        headless_ile(taban)


if __name__ == "__main__":
    main()
