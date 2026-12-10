import os, random, shutil
from PIL import Image

RAW_DIR = "data/raw"
OUT_DIR = "data/processed"
SPLIT_RATIO = 0.8

random.seed(42)

for species in sorted(os.listdir(RAW_DIR)):
    src_folder = os.path.join(RAW_DIR, species)
    if not os.path.isdir(src_folder):
        continue

    clean_images = []
    for fname in os.listdir(src_folder):
        fpath = os.path.join(src_folder, fname)
        try:
            with Image.open(fpath) as img:
                img = img.convert("RGB")
                new_name = os.path.splitext(fname)[0] + ".jpg"
                new_path = os.path.join(src_folder, new_name)
                img.save(new_path, "JPEG", quality=95)
                if new_path != fpath:
                    os.remove(fpath)
                clean_images.append(new_name)
        except Exception:
            os.remove(fpath)  # Delete corrupted files

    random.shuffle(clean_images)
    cut = int(len(clean_images) * SPLIT_RATIO)
    splits = {"train": clean_images[:cut], "val": clean_images[cut:]}

    for split, files in splits.items():
        dest = os.path.join(OUT_DIR, split, species)
        os.makedirs(dest, exist_ok=True)
        for f in files:
            shutil.copy2(os.path.join(src_folder, f), os.path.join(dest, f))

    print(f"{species}: {len(splits['train'])} train | {len(splits['val'])} val")