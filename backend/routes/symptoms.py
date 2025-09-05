from flask import Blueprint, request, jsonify
from app import db
from models import SymptomLog

symptoms_bp = Blueprint('symptoms', __name__)

SYMPTOM_WEIGHTS = {
    'high_fever': 3,
    'severe_headache': 2,
    'pain_behind_eyes': 2,
    'muscle_pain': 2,
    'joint_pain': 2,
    'nausea_vomiting': 2,
    'skin_rash': 2,
    'fatigue': 1,
}


def _assess(symptoms: list) -> str:
    score = sum(SYMPTOM_WEIGHTS.get(s, 0) for s in symptoms)
    if score >= 8:
        return 'high'
    if score >= 4:
        return 'moderate'
    return 'low'


@symptoms_bp.post('/submit')
def submit_symptoms():
    data = request.get_json() or {}
    user_id = data.get('user_id')
    symptoms = data.get('symptoms', [])

    risk_level = _assess(symptoms)

    log = SymptomLog(user_id=user_id, symptoms_selected=','.join(symptoms), risk_level=risk_level)
    db.session.add(log)
    db.session.commit()

    return jsonify({'log': log.as_dict()})


@symptoms_bp.get('/history/<int:user_id>')
def symptom_history(user_id: int):
    logs = SymptomLog.query.filter_by(user_id=user_id).order_by(SymptomLog.created_at.desc()).all()
    return jsonify({'logs': [l.as_dict() for l in logs]})
