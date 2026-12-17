"""Génère l'image Open Graph (1200x630) et l'icône du site."""
from PIL import Image, ImageDraw, ImageEnhance

RAW = "/home/user/lubum-noel/raw"
OUT = "/home/user/lubum-noel/app/public/images"

# OG : cadrage 1200x630 à partir du héro, légèrement assombri
hero = Image.open(f"{RAW}/hero.png").convert("RGB")
target = 1200 / 630
w, h = hero.size
if w / h > target:
    nw = int(h * target)
    hero = hero.crop(((w - nw) // 2, 0, (w - nw) // 2 + nw, h))
else:
    nh = int(w / target)
    hero = hero.crop((0, (h - nh) // 2, w, (h - nh) // 2 + nh))
hero = hero.resize((1200, 630), Image.LANCZOS)
hero = ImageEnhance.Brightness(hero).enhance(0.92)
hero.save(f"{OUT}/og-image.jpg", "JPEG", quality=84, optimize=True)
import os
print("og-image.jpg", os.path.getsize(f"{OUT}/og-image.jpg") // 1024, "Ko")

# Icône : cercle rouge profond, anneau doré
taille = 180
icon = Image.new("RGBA", (taille, taille), (0, 0, 0, 0))
d = ImageDraw.Draw(icon)
d.ellipse([4, 4, taille - 4, taille - 4], fill=(110, 19, 24, 255))
d.ellipse([14, 14, taille - 14, taille - 14], outline=(217, 168, 63, 255), width=6)
d.ellipse([62, 62, taille - 62, taille - 62], fill=(217, 168, 63, 255))
icon.save("/home/user/lubum-noel/app/app/icon.png")
print("icon.png OK")
