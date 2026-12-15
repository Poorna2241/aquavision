import json
import numpy as np
import tensorflow as tf
from sklearn.metrics import classification_report, confusion_matrix

IMG_SIZE = (224, 224)
BATCH_SIZE = 32

model = tf.keras.models.load_model("models/aquavision_model.keras")
with open("models/class_names.json", "r") as f:
    class_names = json.load(f)

val_ds = tf.keras.utils.image_dataset_from_directory(
    "data/processed/val",
    image_size=IMG_SIZE,
    batch_size=BATCH_SIZE,
    shuffle=False
)

y_true = np.concatenate([y.numpy() for _, y in val_ds], axis=0)
y_pred_probs = model.predict(val_ds)
y_pred = np.argmax(y_pred_probs, axis=1)

print("=== Classification Report ===")
print(classification_report(y_true, y_pred, target_names=class_names))

print("=== Confusion Matrix ===")
print(confusion_matrix(y_true, y_pred))