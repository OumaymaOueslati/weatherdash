// ============================================
// CONFIGURATION
// ============================================
const API_KEY = 'e34dda57abd0b15198c9858bb2891842';
const BASE_URL = 'https://api.openweathermap.org/data/2.5';

// ============================================
// Récupérer la météo actuelle d'une ville
// ============================================
async function fetchWeather(city) {
  const url = `${BASE_URL}/weather?q=${city}&appid=${API_KEY}&units=metric&lang=fr`;

  const reponse = await fetch(url);

  if (!reponse.ok) {
    if (reponse.status === 404) {
      throw new Error('Ville introuvable. Vérifie l\'orthographe.');
    } else if (reponse.status === 401) {
      throw new Error('Clé API invalide. Vérifie ta clé dans api.js.');
    } else {
      throw new Error('Erreur lors de la récupération des données.');
    }
  }

  const donnees = await reponse.json();
  return donnees;
}

// ============================================
// Récupérer les prévisions sur 5 jours
// ============================================
async function fetchForecast(city) {
  const url = `${BASE_URL}/forecast?q=${city}&appid=${API_KEY}&units=metric&lang=fr`;

  const reponse = await fetch(url);

  if (!reponse.ok) {
    throw new Error('Impossible de récupérer les prévisions.');
  }

  const donnees = await reponse.json();
  return donnees;
}

// ============================================
// Récupérer la météo par coordonnées GPS
// ============================================
async function fetchWeatherByCoords(lat, lon) {
  const url = `${BASE_URL}/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric&lang=fr`;

  const reponse = await fetch(url);

  if (!reponse.ok) {
    throw new Error('Impossible de récupérer la météo de ta position.');
  }

  return reponse.json();
}

async function fetchForecastByCoords(lat, lon) {
  const url = `${BASE_URL}/forecast?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric&lang=fr`;

  const reponse = await fetch(url);

  if (!reponse.ok) {
    throw new Error('Impossible de récupérer les prévisions.');
  }

  return reponse.json();
}