import os
from datetime import datetime
from flask import Blueprint, request, jsonify
from werkzeug.utils import secure_filename
from app import db
from models import BiteHistory
from ml.model import classifier

bites_bp = Blueprint('bites', __name__)

UPLOAD_DIR = os.path.join(os.path.dirname(__file__), '..', 'uploads')
UPLOAD_DIR = os.path.abspath(UPLOAD_DIR)
os.makedirs(UPLOAD_DIR, exist_ok=True)

ALLOWED_EXTENSIONS = {'png', 'jpg', 'jpeg'}


def _allowed(filename: str) -> bool:
    return '.' in filename and filename.rsplit('.', 1)[1].lower() in ALLOWED_EXTENSIONS


@bites_bp.post('/analyze')
def analyze_bite():
    user_id = request.form.get('user_id', type=int)
    file = request.files.get('image')

    if file is None or file.filename == '':
        return jsonify({'error': 'No image uploaded'}), 400

    if not _allowed(file.filename):
        return jsonify({'error': 'Invalid file type'}), 400

    filename = f"{datetime.utcnow().strftime('%Y%m%d%H%M%S%f')}_{secure_filename(file.filename)}"
    save_path = os.path.join(UPLOAD_DIR, filename)
    file.save(save_path)

    result = classifier.predict_risk(save_path)
    risk = result['risk']

    if user_id:
        record = BiteHistory(user_id=user_id, image_path=filename, risk_result=risk)
        db.session.add(record)
        db.session.commit()

    return jsonify({
        'risk': risk,
        'confidence': result['confidence'],
        'imagePath': filename
    })


@bites_bp.get('/history/<int:user_id>')
def history(user_id: int):
    items = BiteHistory.query.filter_by(user_id=user_id).order_by(BiteHistory.created_at.desc()).all()
    return jsonify({'history': [i.as_dict() for i in items]})
