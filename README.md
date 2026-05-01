# 🌈 WeatherDash

Une application météo interactive développée en HTML, CSS et JavaScript vanilla.

---

## 📁 Structure du projet
weatherdash/
├── index.html        → Structure de la page
├── style.css         → Design et mise en forme
├── js/
│   ├── app.js        → Logique principale et événements
│   ├── api.js        → Requêtes Fetch vers OpenWeatherMap
│   ├── ui.js         → Manipulation du DOM
│   └── storage.js    → localStorage et sessionStorage
└── README.md         → Documentation
---

## ✨ Fonctionnalités

- 🔍 Recherche météo par nom de ville
- 📍 Météo par géolocalisation GPS
- 📅 Prévisions sur 5 jours
- ⭐ Système de favoris persistant
- 🕐 Historique des 5 dernières recherches
- 🌡 Toggle °C / °F sauvegardé
- 🎨 Fond dynamique selon la météo
- ⚡ Cache des résultats (10 minutes)
- 💾 Rechargement automatique de la dernière ville

---

## 🛠 Technologies utilisées

### 1. Manipulation du DOM
**Fichier : `js/ui.js`**  
Création dynamique des cartes de prévisions, mise à jour
des températures, affichage/masquage des sections selon
l'état de l'application.

### 2. Fetch / AJAX
**Fichier : `js/api.js`**  
Requêtes asynchrones vers l'API OpenWeatherMap pour
récupérer la météo actuelle et les prévisions 5 jours.
Gestion complète des erreurs (ville introuvable, clé
invalide, pas de réseau).

### 3. localStorage
**Fichier : `js/storage.js`**  
- Sauvegarde des villes favorites
- Historique des 5 dernières recherches  
- Préférence °C ou °F
- Dernière ville consultée (rechargée au démarrage)

### 4. sessionStorage
**Fichier : `js/storage.js`**  
Cache des résultats API pendant 10 minutes pour éviter
les requêtes inutiles. Vidé automatiquement à la
fermeture du navigateur.

---

## 🚀 Installation et lancement

1. Cloner ou télécharger le projet
2. Obtenir une clé API gratuite sur [openweathermap.org](https://openweathermap.org)
3. Remplacer la clé dans `js/api.js` :
```javascript
   const API_KEY = 'VOTRE_CLE_API';
```
4. Ouvrir `index.html` avec Live Server (VS Code)

---

## 🌍 API utilisée

**OpenWeatherMap** — gratuite jusqu'à 1000 appels/jour  
- Météo actuelle : `/data/2.5/weather`
- Prévisions 5 jours : `/data/2.5/forecast`
- Paramètres : `units=metric&lang=fr`

---

## 👩‍💻 Développé dans le cadre du cours

**Module : Technologies FrontEnd (JavaScript)**  
Compétences couvertes : DOM, Fetch/AJAX, localStorage, sessionStorage