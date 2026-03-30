from flask import Blueprint, request, jsonify
from werkzeug.security import generate_password_hash, check_password_hash
from app.models import db, User

# On crée un "Blueprint" : un regroupement de routes Flask qu'on pourra brancher à l'application mère
auth_bp = Blueprint('auth', __name__)

@auth_bp.route('/register', methods=['POST'])
def register():
    # 1. On récupère les données envoyées (le JSON) qui viendront de React
    data = request.get_json()
    
    # 2. On vérifie que React a bien envoyé un username, un email, et un password
    if not data or not data.get('username') or not data.get('email') or not data.get('password'):
        return jsonify({"error": "Veuillez remplir tous les champs"}), 400
        
    # 3. SQLAlchemy cherche dans la base si l'utilisateur existe déjà
    # L'instruction `.first()` retourne le 1er résultat ou 'None'
    user_exists = User.query.filter_by(username=data['username']).first()
    email_exists = User.query.filter_by(email=data['email']).first()
    
    if user_exists:
        return jsonify({"error": "Ce nom d'utilisateur est déjà pris"}), 400
    if email_exists:
        return jsonify({"error": "Cet email est déjà utilisé"}), 400
        
    # 4. On crypte le mot de passe (ne JAMAIS sauvegarder un mot de passe en clair dans une BDD)
    hashed_password = generate_password_hash(data['password'])
    
    # 5. On crée notre objet Python 'User' avec les données reçues
    new_user = User(
        username=data['username'],
        email=data['email'],
        password_hash=hashed_password
    )
    
    # 6. On l'ajoute à la base de données et on sauvegarde (commit)
    db.session.add(new_user)
    db.session.commit()
    
    # 7. On renvoie un gentil message de succès et les infos du nouvel utilisateur
    return jsonify({
        "status": "success",
        "message": f"Inscription réussie pour {new_user.username} !",
        "user": new_user.to_dict()
    }), 201

@auth_bp.route('/login', methods=['POST'])
def login():
    data =  request.get_json()
    data_email =  data.get('email')
    data_password = data.get('password')

    if not data or not data_email or not data_password :
        return jsonify({"error": "Veuillez remplir tous les champs"}), 400
    
    user = User.query.filter_by(email = data_email).first()

    # On utilise check_password_hash pour comparer le mot de passe en clair avec la version cryptée de la BDD
    if user and check_password_hash(user.password_hash, data_password) :
        print(f"Connexion réussie pour {user.email}")
        return jsonify({
            "message": "Connexion réussie",
            "user": {"email": user.email, "id": user.id}
        }), 200
    else:
        return jsonify({"error": "Email ou mot de passe incorrect"}), 401