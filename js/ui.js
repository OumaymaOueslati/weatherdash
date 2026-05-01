// ============================================
// Emoji selon la météo
// ============================================
function getWeatherEmoji(description) {
  const desc = description.toLowerCase();
  if (desc.includes('soleil') || desc.includes('ensoleillé') || desc.includes('clair')) return '☀️';
  if (desc.includes('peu nuageux')) return '🌤️';
  if (desc.includes('partiellement nuageux')) return '⛅';
  if (desc.includes('nuageux') || desc.includes('couvert')) return '☁️';
  if (desc.includes('brouillard') || desc.includes('brume')) return '🌫️';
  if (desc.includes('pluie légère') || desc.includes('bruine')) return '🌦️';
  if (desc.includes('pluie') || desc.includes('averse')) return '🌧️';
  if (desc.includes('orage')) return '⛈️';
  if (desc.includes('neige')) return '❄️';
  if (desc.includes('grêle')) return '🌨️';
  if (desc.includes('vent') || desc.includes('tempête')) return '🌪️';
  return '🌈';
}

// ============================================
// Fonctions utilitaires d'affichage
// ============================================
function afficherErreur(message) {
  const errorDiv = document.getElementById('error-msg');
  errorDiv.textContent = '❌ ' + message;
  errorDiv.classList.remove('hidden');
}

function cacherErreur() {
  document.getElementById('error-msg').classList.add('hidden');
}

function afficherLoader() {
  document.getElementById('loader').classList.remove('hidden');
}

function cacherLoader() {
  document.getElementById('loader').classList.add('hidden');
}

// ============================================
// Afficher la météo actuelle
// ============================================
function afficherMeteoActuelle(data, unite) {
  document.getElementById('current-weather').classList.remove('hidden');

  const description = data.weather[0].description;
  const emoji = getWeatherEmoji(description);

  document.getElementById('city-name').textContent = '📍 ' + data.name + ', ' + data.sys.country;
  document.getElementById('weather-desc').textContent = description;
  document.getElementById('weather-emoji').textContent = emoji;
  document.getElementById('humidity').textContent = data.main.humidity + ' %';
  document.getElementById('wind').textContent = Math.round(data.wind.speed * 3.6) + ' km/h';

  afficherTemperature(data.main.temp, data.main.feels_like, unite);
}

function afficherTemperature(tempC, ressentiC, unite) {
  const tempEl = document.getElementById('temp');
  const ressentiEl = document.getElementById('feels-like');
  const bouton = document.getElementById('unit-toggle');

  if (unite === 'C') {
    tempEl.textContent = Math.round(tempC) + ' °C';
    ressentiEl.textContent = Math.round(ressentiC) + ' °C';
    bouton.textContent = '🌡 Passer en °F';
  } else {
    const tempF = (tempC * 9/5) + 32;
    const ressentiF = (ressentiC * 9/5) + 32;
    tempEl.textContent = Math.round(tempF) + ' °F';
    ressentiEl.textContent = Math.round(ressentiF) + ' °F';
    bouton.textContent = '🌡 Passer en °C';
  }
}

// ============================================
// Afficher les prévisions sur 5 jours
// ============================================
function afficherPrevisions(forecastData, unite) {
  const section = document.getElementById('forecast-section');
  const container = document.getElementById('forecast-container');

  section.classList.remove('hidden');
  container.innerHTML = '';

  const prevParJour = forecastData.list.filter(item => {
    return item.dt_txt.includes('12:00:00');
  });

  prevParJour.forEach(item => {
    const date = new Date(item.dt * 1000);
    const options = { weekday: 'short', day: 'numeric', month: 'short' };
    const dateStr = date.toLocaleDateString('fr-FR', options);

    const emoji = getWeatherEmoji(item.weather[0].description);

    let tempStr;
    if (unite === 'C') {
      tempStr = Math.round(item.main.temp) + ' °C';
    } else {
      const tempF = (item.main.temp * 9/5) + 32;
      tempStr = Math.round(tempF) + ' °F';
    }

    const carte = document.createElement('div');
    carte.classList.add('forecast-card');
    carte.innerHTML = `
      <p class="forecast-date">${dateStr}</p>
      <p class="forecast-emoji">${emoji}</p>
      <p class="forecast-temp">${tempStr}</p>
      <p class="forecast-desc">${item.weather[0].description}</p>
    `;

    container.appendChild(carte);
  });
}

// ============================================
// Afficher l'historique
// ============================================
function afficherHistorique() {
  const liste = document.getElementById('history-list');
  const history = getHistory();
  liste.innerHTML = '';

  if (history.length === 0) {
    liste.innerHTML = '<li style="color:#bbb;font-size:0.85rem;padding:0.5rem 0">Aucune recherche récente 🔍</li>';
    return;
  }

  history.forEach(city => {
    const li = document.createElement('li');
    li.innerHTML = `
      <button class="list-city-btn" onclick="searchCity('${city}')">🕐 ${city}</button>
    `;
    liste.appendChild(li);
  });
}

// ============================================
// Afficher les favoris
// ============================================
function afficherFavoris() {
  const liste = document.getElementById('favorites-list');
  const favs = getFavorites();
  liste.innerHTML = '';

  if (favs.length === 0) {
    liste.innerHTML = '<li style="color:#bbb;font-size:0.85rem;padding:0.5rem 0">Aucun favori ajouté ⭐</li>';
    return;
  }

  favs.forEach(city => {
    const li = document.createElement('li');
    li.innerHTML = `
      <button class="list-city-btn" onclick="searchCity('${city}')">⭐ ${city}</button>
      <button class="remove-btn" onclick="retirerFavori('${city}')">✕</button>
    `;
    liste.appendChild(li);
  });
}