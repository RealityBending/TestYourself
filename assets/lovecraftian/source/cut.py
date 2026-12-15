"""The Lovecraftian role cards, cut down for the page.

The originals in this folder are generated pictures (the prompts are in
prompts.md, beside them), three to four megabytes each and git-ignored;
nothing fetches them again, so they live in Dropbox alone. This writes one
JPEG a role into assets/lovecraftian/, named for the role rather than the try
it came out of, all of one size. Run it by hand when a picture is added or
replaced, and commit what it writes. It wants numpy and Pillow.

A picture is a page of charcoal drawing, and the generators do not hand back
one shape: some pages fill the image and some stand inside a white ground with
their torn edges showing, some come 5:7 and some 3:4. So each is cut twice.
First to the paper: the largest box holding none of the ground, found by
walking each side inwards until its outermost line is paper from end to end,
which takes the ragged edge and the rounded corners off with the ground. Then
to 5:7, the Hyborian cards' shape, out of that box: a little off the sides of
a 3:4 page, a little off the top and foot of a narrow one. KEEP says where
that second cut falls for a role whose drawing is not in the middle.

Which try is the card is ROLES, and changing the card is changing the name
there. A role with no picture is reported and passed over.

Last, it writes paper.jpg: a page with nothing drawn on it, for the witness's
notes the level's figure sets beside a drawing (js/figures/lovecraftian.js),
so that the two pages are one stock. It is made from the cards just cut and
is nobody's picture: the paper's colour is read off them wherever they are
bare, a cell of the page at a time, and what is added to it (the mottling,
the grain, the fold every page has across its middle, a few foxed specks, the
darker rim) is drawn here, the same every run. Laying the eight pages' bare
paper over each other was tried first and let the drawings ghost through: a
third of a page is bare on none of them.
"""

import warnings
from pathlib import Path

import numpy as np
from PIL import Image

HERE = Path(__file__).resolve().parent
OUT = HERE.parent

# The role (the name its card is written under) -> the try that is its card.
ROLES = {
    "cultist": "cultist2.jpeg",
    "dreamer": "dreamer3.jpeg",
    "scholar": "scholar2.jpeg",
    "detective": "detective3.jpeg",
    "artist": "artist2.jpeg",
    "sailor": "sailor1.jpeg",
    "teller-of-tales": "teller1.png",
    "warden": "warden1.jpeg",
}

# Where the cut to 5:7 falls, as (across, down): 0 keeps the left or the top,
# 1 the right or the foot, and a role not named here is cut about its middle.
# None is named as the cards stand: write "sailor": (0.75, 0.5) to keep more of
# the right of the Sailor's page, say.
KEEP = {}

WIDTH = 640
HEIGHT = 896  # 5:7

# The ground a page stands on is white, and nothing on the paper is this light
# in all three channels at once but a stroke of chalk.
GROUND = 236
# A line counts as paper while less than this share of it is ground, so that a
# highlight of white chalk at the edge of the box does not push the edge in.
CHALK = 0.003
# The paper should be nearly the whole picture. Less than this share of either
# side means the ground was not white and the edge was not found.
LEAST = 0.85


def paper(image):
    """The largest box of the picture with none of the ground in it."""
    ground = np.asarray(image).min(axis=2) > GROUND
    height, width = ground.shape
    left, top, right, bottom = 0, 0, width, height
    moved = True
    while moved and right - left > 2 and bottom - top > 2:
        moved = False
        if ground[top, left:right].mean() > CHALK:
            top += 1
            moved = True
        if ground[bottom - 1, left:right].mean() > CHALK:
            bottom -= 1
            moved = True
        if ground[top:bottom, left].mean() > CHALK:
            left += 1
            moved = True
        if ground[top:bottom, right - 1].mean() > CHALK:
            right -= 1
            moved = True
    return left, top, right, bottom


def shaped(box, keep):
    """The box cut to the card's shape, the cut falling where `keep` says."""
    left, top, right, bottom = box
    width, height = right - left, bottom - top
    across, down = keep
    if width * HEIGHT > height * WIDTH:
        wanted = round(height * WIDTH / HEIGHT)
        left += round((width - wanted) * across)
        right = left + wanted
    else:
        wanted = round(width * HEIGHT / WIDTH)
        top += round((height - wanted) * down)
        bottom = top + wanted
    return left, top, right, bottom


for role, source in ROLES.items():
    path = HERE / source
    if not path.exists():
        print("missing", source, "- no card for the", role)
        continue
    image = Image.open(path).convert("RGB")
    box = paper(image)
    if (box[2] - box[0]) < LEAST * image.width or (box[3] - box[1]) < LEAST * image.height:
        print("!!", source, "- the paper was not found", box, "of", image.size, "- cut about the middle of the picture")
        box = (0, 0, image.width, image.height)
    cut = shaped(box, KEEP.get(role, (0.5, 0.5)))
    card = image.crop(cut).resize((WIDTH, HEIGHT), Image.LANCZOS)
    target = OUT / (role + ".jpg")
    card.save(target, quality=84, optimize=True, progressive=True)
    off = (cut[0], cut[1], image.width - cut[2], image.height - cut[3])
    print("%-20s %-16s %s off left, top, right, foot: %s  %d KB" % (target.name, source, image.size, off, target.stat().st_size // 1024))


# ---------------------------------------------------------------------------
# The blank page.

# Paper is warm and light, charcoal grey and chalk white: a pixel is bare paper
# where its red stands this far over its blue and it is this light, no lighter.
WARM, LIGHT, CHALKY = 48, 182, 240
# The page is read in cells this many pixels a side, and a cell is believed
# once this many bare pixels have been found in it over the eight cards.
CELL, ENOUGH = 32, 300
# Of a cell's bare pixels, the one this far up from the darkest: over the
# middle, since a smudge of charcoal greys the paper it lies on.
SHARE = 60


def spread(small, size):
    """A small picture of numbers drawn up to the page, smoothly."""
    return np.asarray(Image.fromarray(small.astype(np.float32)).resize(size, Image.BICUBIC), dtype=np.float32)


def blank():
    cards = [OUT / (role + ".jpg") for role in ROLES if (OUT / (role + ".jpg")).exists()]
    if not cards:
        print("no cards, so no paper.jpg")
        return
    stack = np.stack([np.asarray(Image.open(card).convert("RGB"), dtype=np.float32) for card in cards])
    red, blue = stack[..., 0], stack[..., 2]
    bare = ((red - blue) > WARM) & (red > LIGHT) & (red < CHALKY)
    # Each card's paper is brought to the tone of them all, or a cell read
    # mostly off the darkest page would be a patch.
    tones = np.array([np.median(card[mask], axis=0) for card, mask in zip(stack, bare)])
    stack = stack * (np.median(tones, axis=0) / tones)[:, None, None, :]

    rows, cols = HEIGHT // CELL, WIDTH // CELL
    grid = np.full((rows, cols, 3), np.nan, dtype=np.float32)
    for row in range(rows):
        for col in range(cols):
            box = (slice(None), slice(row * CELL, (row + 1) * CELL), slice(col * CELL, (col + 1) * CELL))
            if bare[box].sum() >= ENOUGH:
                grid[row, col] = np.percentile(stack[box][bare[box]], SHARE, axis=0)
    read = int(np.isfinite(grid[..., 0]).sum())
    # A cell no card leaves bare takes the mean of the read cells round it,
    # from the outside in.
    while np.isnan(grid).any():
        edged = np.pad(grid, ((1, 1), (1, 1), (0, 0)), constant_values=np.nan)
        near = np.stack([edged[1 + down : 1 + down + rows, 1 + across : 1 + across + cols] for down in (-1, 0, 1) for across in (-1, 0, 1)])
        # A cell with no read cell beside it yet stays empty this time round,
        # which numpy would warn of.
        with warnings.catch_warnings():
            warnings.simplefilter("ignore", category=RuntimeWarning)
            grid = np.where(np.isnan(grid), np.nanmean(near, axis=0), grid)
    page = np.stack([spread(grid[..., channel], (WIDTH, HEIGHT)) for channel in range(3)], axis=-1)

    # What the paper has besides its colour, in one shade: lighter and darker.
    draw = np.random.default_rng(7)
    shade = spread(draw.normal(0, 1, (HEIGHT // 14, WIDTH // 14)), (WIDTH, HEIGHT)) * 1.7
    shade += spread(draw.normal(0, 1, (HEIGHT // 60 + 2, WIDTH // 60 + 2)), (WIDTH, HEIGHT)) * 1.5
    shade += draw.normal(0, 1.8, (HEIGHT, WIDTH))
    # The fold across the middle, a dark line with the light catching under
    # it, wandering a pixel or two as a crease does.
    down, across = np.mgrid[0:HEIGHT, 0:WIDTH].astype(np.float32)
    crease = HEIGHT / 2 + 1.5 * np.sin(across / 53.0) + 0.8 * np.sin(across / 11.0)
    shade -= 13 * np.exp(-((down - crease) ** 2) / 1.6)
    shade += 7 * np.exp(-((down - crease - 2.2) ** 2) / 2.4)
    # Foxing: a few small brown specks, soft at their edges.
    for _ in range(26):
        y, x, wide = draw.uniform(0, HEIGHT), draw.uniform(0, WIDTH), draw.uniform(1.2, 4.5)
        shade -= draw.uniform(5, 16) * np.exp(-((down - y) ** 2 + (across - x) ** 2) / (2 * wide * wide))
    # The rim, handled and browned.
    rim = np.minimum(np.minimum(down, HEIGHT - 1 - down), np.minimum(across, WIDTH - 1 - across))
    shade -= 16 * np.exp(-rim / 5.0)

    page = page + shade[..., None] * np.array([1.0, 0.95, 0.85], dtype=np.float32)
    target = OUT / "paper.jpg"
    Image.fromarray(np.clip(page, 0, 255).astype(np.uint8)).save(target, quality=84, optimize=True, progressive=True)
    print("%-20s the bare paper of %d cards, %d of %d cells read  %d KB" % (target.name, len(cards), read, rows * cols, target.stat().st_size // 1024))


blank()
