import os
import numpy as np
from PIL import Image, ImageOps

try:
    import tensorflow as tf
    from tensorflow import keras
except Exception:  # pragma: no cover
    tf = None
    keras = None


class BiteRiskClassifier:
    def __init__(self):
        self.model = None
        self.input_size = (224, 224)
        self.class_names = ['low', 'moderate', 'high']
        model_path = os.getenv('MODEL_PATH', '')
        if keras and model_path and os.path.exists(model_path):
            try:
                self.model = keras.models.load_model(model_path)
            except Exception:
                self.model = None

    def _preprocess(self, image_path: str) -> np.ndarray:
        image = Image.open(image_path).convert('RGB')
        image = ImageOps.exif_transpose(image)
        image = image.resize(self.input_size)
        arr = np.asarray(image).astype('float32') / 255.0
        arr = np.expand_dims(arr, axis=0)
        return arr

    def _heuristic(self, image_path: str) -> str:
        image = Image.open(image_path).convert('RGB').resize(self.input_size)
        np_img = np.asarray(image).astype('float32') / 255.0
        red_channel = np_img[:, :, 0]
        green_channel = np_img[:, :, 1]
        redness = np.mean(np.maximum(red_channel - green_channel, 0))
        if redness > 0.25:
            return 'high'
        if redness > 0.15:
            return 'moderate'
        return 'low'

    def predict_risk(self, image_path: str) -> dict:
        if self.model is not None and keras is not None:
            arr = self._preprocess(image_path)
            probs = self.model.predict(arr)[0]
            idx = int(np.argmax(probs))
            risk = self.class_names[idx]
            confidence = float(probs[idx])
            return {'risk': risk, 'confidence': confidence}
        # Fallback heuristic
        risk = self._heuristic(image_path)
        confidence = 0.75 if risk == 'high' else 0.6 if risk == 'moderate' else 0.55
        return {'risk': risk, 'confidence': confidence}


# Singleton classifier instance
classifier = BiteRiskClassifier()
