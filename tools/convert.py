"""Optimise les images LUBUM NOËL : redimensionnement + conversion WebP."""
from PIL import Image
import os

RAW = "/home/user/lubum-noel/raw"
OUT = "/home/user/lubum-noel/app/public/images"
os.makedirs(OUT, exist_ok=True)

# nom -> (largeur max, qualité webp)
SPECS = {
    "hero": (1920, 80),
    "amour": (880, 78),
    "parents": (880, 78),
    "amis": (880, 78),
    "collegues": (880, 78),
    "carte-noel": (912, 82),
    "enveloppe": (900, 80),
}

for name, (max_w, quality) in SPECS.items():
    src = os.path.join(RAW, f"{name}.png")
    img = Image.open(src).convert("RGB")
    if img.width > max_w:
        ratio = max_w / img.width
        img = img.resize((max_w, int(img.height * ratio)), Image.LANCZOS)
    dst = os.path.join(OUT, f"{name}.webp")
    img.save(dst, "WEBP", quality=quality, method=6)
    print(f"{name}.webp : {img.size[0]}x{img.size[1]} - {os.path.getsize(dst)//1024} Ko")
