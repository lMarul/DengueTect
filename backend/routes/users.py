from flask import Blueprint, request, jsonify
from app import db
from models import User

users_bp = Blueprint('users', __name__)


@users_bp.get('/<int:user_id>')
def get_user(user_id: int):
    user = User.query.get_or_404(user_id)
    return jsonify({'user': user.as_dict()})


@users_bp.put('/<int:user_id>')
def update_user(user_id: int):
    user = User.query.get_or_404(user_id)
    data = request.get_json() or {}

    user.age = data.get('age', user.age)
    user.location = data.get('location', user.location)
    user.health_conditions = data.get('health_conditions', user.health_conditions)

    db.session.commit()
    return jsonify({'user': user.as_dict()})


@users_bp.get('/')
def list_users():
    users = User.query.all()
    return jsonify({'users': [u.as_dict() for u in users]})
