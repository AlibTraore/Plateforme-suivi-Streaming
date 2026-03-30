from flask import Flask, jsonify
from flask_cors import CORS
from config import Config
from app.models import db

def create_app(): 
    app = Flask(__name__)
    CORS(app)
    
    # Configuration de l'application
    app.config.from_object(Config)
    
    # Connexion à la base de données
    db.init_app(app)

    # Création automatique du fichier cinetrack.db et des tables (comme Users)
    with app.app_context():
        db.create_all()

    # --- ENREGISTREMENT DES ROUTES (BLUEPRINTS) ---
    from app.routes.auth import auth_bp
    # Toutes les urls du fichier auth.py commenceront désormais par '/api/auth'
    app.register_blueprint(auth_bp, url_prefix='/api/auth')

    @app.route('/api/ping', methods=['GET'])
    def ping():
        return jsonify({"status": "success", "message": "Le backend CineTrack est en ligne ! 🎬"})

    return app
