import os
import random
import shutil
from PIL import Image
import imagehash

RAW_DIR = "data/raw"
OUT_DIR = "data/processed"
SPLIT_RATIO = 0.8
SEED = 42
HASH_THRESHOLD = 5  # Max Hamming distance to treat two images as duplicates


def clean_and_split():
    if not os.path.isdir(RAW_DIR):
        raise FileNotFoundError(f"Raw dataset directory not found: {RAW_DIR}")

    if os.path.exists(OUT_DIR):
        shutil.rmtree(OUT_DIR)

    random.seed(SEED)

    for species in sorted(os.listdir(RAW_DIR)):
        sp_path = os.path.join(RAW_DIR, species)
        if not os.path.isdir(sp_path):
            continue

        # 1. Remove corrupted files & standardize to RGB JPEG
        valid_files = []
        removed_corrupt = 0
        for fname in os.listdir(sp_path):
            fpath = os.path.join(sp_path, fname)
            if not os.path.isfile(fpath):
                continue
            try:
                with Image.open(fpath) as img:
                    img = img.convert("RGB")
                    clean_name = os.path.splitext(fname)[0] + ".jpg"
                    clean_path = os.path.join(sp_path, clean_name)
                    img.save(clean_path, "JPEG", quality=95)
                    if clean_path != fpath:
                        os.remove(fpath)
                    valid_files.append(clean_name)
            except Exception:
                os.remove(fpath)
                removed_corrupt += 1

        # 2. Remove near-duplicate images using perceptual hashing (PHash)
        seen_hashes = []
        unique_files = []
        removed_dups = 0
        for fname in sorted(valid_files):
            fpath = os.path.join(sp_path, fname)
            with Image.open(fpath) as img:
                h = imagehash.phash(img)
            if any(h - existing <= HASH_THRESHOLD for existing in seen_hashes):
                removed_dups += 1
            else:
                seen_hashes.append(h)
                unique_files.append(fname)

        # 3. Shuffle & split 80/20 into train and val
        random.shuffle(unique_files)
        split_idx = int(len(unique_files) * SPLIT_RATIO)
        splits = {
            "train": unique_files[:split_idx],
            "val": unique_files[split_idx:],
        }

        for split_name, files in splits.items():
            dest_dir = os.path.join(OUT_DIR, split_name, species)
            os.makedirs(dest_dir, exist_ok=True)
            for f in files:
                shutil.copy2(os.path.join(sp_path, f), os.path.join(dest_dir, f))

        print(
            f"{species}: {len(splits['train'])} train | {len(splits['val'])} val "
            f"(removed {removed_corrupt} corrupt, {removed_dups} duplicates)"
        )


if __name__ == "__main__":
    clean_and_split()