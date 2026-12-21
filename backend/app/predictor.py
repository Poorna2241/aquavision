import io
import json
from pathlib import Path
import numpy as np
import tensorflow as tf
from PIL import Image

BASE_DIR = Path(__file__).resolve().parents[2]
MODEL_PATH = BASE_DIR / "models" / "aquavision_model.keras"
CLASSES_PATH = BASE_DIR / "models" / "class_names.json"
CARE_DB_PATH = BASE_DIR / "data" / "fish_care.json"

CONFIDENCE_THRESHOLD = 0.65


class FishPredictor:
    def __init__(self):
        self.model = tf.keras.models.load_model(MODEL_PATH)
        with open(CLASSES_PATH, "r", encoding="utf-8") as f:
            self.class_names = json.load(f)
        with open(CARE_DB_PATH, "r", encoding="utf-8") as f:
            self.care_db = json.load(f)

    def predict(self, image_bytes: bytes) -> dict:
        img = Image.open(io.BytesIO(image_bytes)).convert("RGB").resize((224, 224))
        arr = np.expand_dims(np.array(img, dtype=np.float32), axis=0)

        preds = self.model.predict(arr, verbose=0)[0]
        top_idx = int(np.argmax(preds))
        confidence = float(preds[top_idx])
        species_key = self.class_names[top_idx]

        if confidence < CONFIDENCE_THRESHOLD:
            return {
                "identified": False,
                "confidence": round(confidence * 100, 2),
                "message": "Low confidence. Please upload a clearer, closer photo of the fish.",
            }

        return {
            "identified": True,
            "species_key": species_key,
            "confidence": round(confidence * 100, 2),
            "care_guide": self.care_db.get(species_key),
        }
