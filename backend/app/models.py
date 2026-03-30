from flask_sqlalchemy import SQLAlchemy
from datetime import datetime

# L'objet `db` pilotera toutes nos opérations de base de données
db = SQLAlchemy()

class User(db.Model):
    __tablename__ = 'users'

    id = db.Column(db.Integer, primary_key=True)
    username = db.Column(db.String(50), unique=True, nullable=False)
    email = db.Column(db.String(120), unique=True, nullable=False)
    password_hash = db.Column(db.String(255), nullable=False)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

    def to_dict(self):
        """Fonction pratique pour transformer l'user en dictionnaire plus tard"""
        return {
            "id": self.id,
            "username": self.username,
            "email": self.email
        }
