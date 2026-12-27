"""Builds the web images from the originals in public/images. Needs Pillow.

  python scripts/make-images.py

Writes compact WebP versions for the pages and 1200x630 share covers for the blog.
To add a guide cover, add a line to COVERS.
"""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont, ImageFilter

IMG = Path(__file__).resolve().parent.parent / "public" / "images"
GAMES = {
    "juwa777.png": "juwa-777", "juwa2.png": "juwa-2-0", "gamevault.jpg.jpeg": "game-vault-999",
    "firekirn.png": "fire-kirin", "orionstars.jpg.jpeg": "orion-stars", "milkyway.jpg.jpeg": "milky-way-777",
    "sweeps.png": "las-vegas-sweeps", "cashfrenzy.png": "cash-frenzy",
}
COVERS = {
    "home": ("juwa777.png", "Juwa & Game Vault", "One account for fish games and slots"),
    "juwa-777": ("juwa777.png", "Juwa 777", "Login, online play and download"),
    "juwa-2-0": ("juwa2.png", "Juwa 2.0", "Online login, sign up and download"),
    "game-vault-999": ("gamevault.jpg.jpeg", "Game Vault 999", "Online login, download and games"),
    "fire-kirin": ("firekirn.png", "Fire Kirin", "Online login and fish games"),
    "orion-stars": ("orionstars.jpg.jpeg", "Orion Stars", "Online login, slots and fish games"),
    "milky-way-777": ("milkyway.jpg.jpeg", "Milky Way 777", "Online casino login and games"),
    "las-vegas-sweeps": ("sweeps.png", "Vegas Sweeps 777", "Login, download and slots"),
    "cash-frenzy": ("cashfrenzy.png", "Cash Frenzy", "Free coins and real money facts"),
    "juwa-777-vs-juwa-2": ("juwa2.png", "Juwa 777 vs 2.0", "What is the difference?"),
    "fish-table-games": ("firekirn.png", "Fish Table Games", "How to play online, with tips"),
    "juwa-new-year-bonus": ("juwa777.png", "Juwa New Year Bonus", "2027 offers, rules & cashout limits"),
}


def webp(src: Path, dest: Path, width: int, quality: int = 80) -> None:
    im = Image.open(src)
    im = im.convert("RGBA" if im.mode in ("RGBA", "LA", "P") else "RGB")
    if im.width > width:
        im = im.resize((width, round(im.height * width / im.width)), Image.LANCZOS)
    im.save(dest, "WEBP", quality=quality, method=6)


def font(size: int, bold: bool = True) -> ImageFont.FreeTypeFont:
    for name in ("segoeuib.ttf", "DejaVuSans-Bold.ttf") if bold else ("segoeui.ttf", "DejaVuSans.ttf"):
        try:
            return ImageFont.truetype(name, size)
        except OSError:
            continue
    raise SystemExit("No usable font found")


def fit(draw, text, width, size, bold=True):
    while draw.textlength(text, font=font(size, bold)) > width:
        size -= 2
    return font(size, bold)


def cover(slug: str, art: str, title: str, line: str) -> None:
    W, H = 1200, 630
    bg = Image.new("RGB", (W, H), "#090210")
    glow = Image.new("RGB", (W, H), "#090210")
    ImageDraw.Draw(glow).ellipse((620, 20, 1240, 640), fill="#4c1d95")
    bg = Image.blend(bg, glow.filter(ImageFilter.GaussianBlur(120)), 0.9)
    im = Image.open(IMG / "games" / art).convert("RGBA")
    side = min(im.size)
    im = im.crop(((im.width - side) // 2, (im.height - side) // 2, (im.width + side) // 2, (im.height + side) // 2))
    im = im.resize((430, 430), Image.LANCZOS)
    mask = Image.new("L", im.size, 0)
    ImageDraw.Draw(mask).rounded_rectangle((0, 0, 430, 430), 36, fill=255)
    tile = Image.new("RGB", im.size, "#140924")
    tile.paste(im, (0, 0), im)
    bg.paste(tile, (700, 100), mask)
    d = ImageDraw.Draw(bg)
    d.text((70, 90), "WINLY777", font=font(38), fill="#f59e0b")
    d.text((70, 330), title, font=fit(d, title, 580, 84), fill="#ffffff", anchor="ls")
    d.text((70, 400), line, font=fit(d, line, 580, 36, False), fill="#d1d5db", anchor="ls")
    d.text((70, 530), "winly777.com", font=font(28, False), fill="#fbbf24", anchor="ls")
    bg.save(IMG / "blog" / f"{slug}.jpg", quality=84, optimize=True, progressive=True)


if __name__ == "__main__":
    (IMG / "blog").mkdir(exist_ok=True)
    for src, name in GAMES.items():
        webp(IMG / "games" / src, IMG / "games" / f"{name}.webp", 640)
    for src in (IMG / "howitwork").glob("*.png"):
        webp(src, src.with_suffix(".webp"), 1280, 78)
    webp(IMG / "app-homepage.png", IMG / "app-homepage.webp", 640)
    webp(IMG / "winly-logo.png", IMG / "winly-logo.webp", 160, 86)
    for slug, args in COVERS.items():
        cover(slug, *args)
