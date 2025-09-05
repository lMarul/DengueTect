from datetime import datetime
from flask_sqlalchemy import SQLAlchemy
from passlib.hash import bcrypt
from app import db


class User(db.Model):
    __tablename__ = 'users'

    id = db.Column(db.Integer, primary_key=True)
    username = db.Column(db.String(80), unique=True, nullable=False)
    email = db.Column(db.String(120), unique=True, nullable=False)
    password_hash = db.Column(db.String(255), nullable=False)

    age = db.Column(db.Integer, nullable=True)
    location = db.Column(db.String(255), nullable=True)
    health_conditions = db.Column(db.Text, nullable=True)

    bites = db.relationship('BiteHistory', backref='user', lazy=True)
    symptoms = db.relationship('SymptomLog', backref='user', lazy=True)

    def set_password(self, password: str) -> None:
        self.password_hash = bcrypt.hash(password)

    def check_password(self, password: str) -> bool:
        return bcrypt.verify(password, self.password_hash)

    def as_dict(self):
        return {
            'id': self.id,
            'username': self.username,
            'email': self.email,
            'age': self.age,
            'location': self.location,
            'health_conditions': self.health_conditions,
        }


class BiteHistory(db.Model):
    __tablename__ = 'bite_history'

    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey('users.id'), nullable=False)
    image_path = db.Column(db.String(255), nullable=False)
    risk_result = db.Column(db.String(50), nullable=False)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

    def as_dict(self):
        return {
            'id': self.id,
            'user_id': self.user_id,
            'image_path': self.image_path,
            'risk_result': self.risk_result,
            'created_at': self.created_at.isoformat(),
        }


class SymptomLog(db.Model):
    __tablename__ = 'symptom_logs'

    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey('users.id'), nullable=False)
    symptoms_selected = db.Column(db.Text, nullable=False)
    risk_level = db.Column(db.String(50), nullable=False)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

    def as_dict(self):
        return {
            'id': self.id,
            'user_id': self.user_id,
            'symptoms_selected': self.symptoms_selected,
            'risk_level': self.risk_level,
            'created_at': self.created_at.isoformat(),
        }
