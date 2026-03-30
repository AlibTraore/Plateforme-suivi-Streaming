# 🎬 CineTrack - Votre Plateforme de Suivi Cinématographique

CineTrack est une application web moderne et intuitive conçue pour les passionnés de cinéma et de séries télévisées. Elle permet de découvrir, suivre et gérer votre collection de films et de séries en un seul endroit.

---

## ✨ Caractéristiques principales

- **🔍 Exploration & Recherche** : Accédez à une vaste base de données de films et séries grâce à notre moteur de recherche performant.
- **🛡️ Authentification sécurisée** : Créez un compte personnel pour sauvegarder vos préférences et votre historique (JWT & Flask-Login).
- **📋 Gestion de Collection** : Marquez vos films comme "À voir", "En cours" ou "Terminés".
- **🎨 Interface Moderne** : Une expérience utilisateur fluide avec un design responsive et sombre ("Dark mode").
- **⚡ Performance** : Interface ultra-rapide construite avec React et Vite.

---

## 🛠️ Technologies utilisées

### **Frontend**
- **React (v19)** : Bibliothèque pour l'interface utilisateur.
- **Vite** : Outil de construction rapide pour le développement moderne.
- **React Router** : Gestion de la navigation.
- **Axios** : Appels API simplifiés.
- **Vanilla CSS** : Design élégant et animations fluides.

### **Backend**
- **Flask** : Micro-framework Python pour l'API.
- **SQLAlchemy & SQLite** : Gestion de la base de données relationnelle.
- **JWT Extended** : Sécurisation des sessions utilisateurs.
- **CORS** : Gestion sécurisée des requêtes cross-origin.

---

## 🚀 Installation & Lancement

### **1. Prérequis**
- Node.js (v18 ou supérieur)
- Python (v3.10 ou supérieur)

### **2. Cloner le repository**
```bash
git clone https://github.com/votre-username/cinetrack.git
cd cinetrack
```

### **3. Configuration du Backend**
```bash
cd backend
# Créer un environnement virtuel
python -m venv venv
# Activer l'environnement (Windows)
.\venv\Scripts\activate
# Installer les dépendances
pip install -r requirements.txt
# Lancer l'API
python run.py
```

### **4. Configuration du Frontend**
```bash
cd mon-projet
# Installer les dépendances
npm install
# Lancer le serveur de développement
npm run dev
```

---

## 📸 Aperçu

La plateforme propose :
- Une **Hero Section** dynamique pour un impact visuel immédiat.
- Des **Cartes de films** interactives avec des effets de survol.
- Une **Barre de recherche** intelligente pour une navigation aisée.

---

## 📄 Licence
Ce projet est sous licence MIT. Libre à vous de l'utiliser et de le modifier !

---
*Réalisé avec ❤️ par l'équipe CineTrack.*
