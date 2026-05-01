// Données actuelles
let donneesActuelles = null;
let previsionActuelle = null;

// ============================================
// Changer le fond selon la météo
// ============================================
function changerFond(description) {
  const desc = description.toLowerCase();
  let gradient;

  if (desc.includes('soleil') || desc.includes('ensoleillé') || desc.includes('clair')) {
    gradient = 'linear-gradient(135deg, #f7971e, #ffd200, #f7971e)';
  } else if (desc.includes('peu nuageux')) {
    gradient = 'linear-gradient(135deg, #74b9ff, #a29bfe, #fd79a8)';
  } else if (desc.includes('nuageux') || desc.includes('couvert') || desc.includes('partiellement')) {
    gradient = 'linear-gradient(135deg, #667eea, #764ba2, #f093fb)';
  } else if (desc.includes('pluie') || desc.includes('averse') || desc.includes('bruine')) {
    gradient = 'linear-gradient(135deg, #4facfe, #00f2fe, #43e97b)';
  } else if (desc.includes('orage')) {
    gradient = 'linear-gradient(135deg, #373b44, #4286f4, #373b44)';
  } else if (desc.includes('neige')) {
    gradient = 'linear-gradient(135deg, #e0eafc, #cfdef3, #a8edea)';
  } else if (desc.includes('brouillard') || desc.includes('brume')) {
    gradient = 'linear-gradient(135deg, #bdc3c7, #2c3e50, #bdc3c7)';
  } else {
    gradient = 'linear-gradient(135deg, #667eea, #764ba2, #f093fb)';
  }

  document.body.style.background = gradient;
  document.body.style.transition = 'background 1s ease';
}

// ============================================
// Fonction principale : rechercher une ville
// ============================================
async function searchCity(city) {
  if (!city || city.trim() === '') {
    afficherErreur('Merci d\'entrer un nom de ville.');
    return;
  }

  city = city.trim();
  cacherErreur();
  afficherLoader();

  try {
    const unite = getUnit();

    // 1. Vérifier le cache sessionStorage
    let weatherData = getCachedWeather(city);
    let forecastData = getCachedForecast(city);

    if (weatherData && forecastData) {
      console.log('✅ Données depuis le cache !');
    } else {
      console.log('🌐 Appel API en cours...');
      weatherData = await fetchWeather(city);
      forecastData = await fetchForecast(city);

      cacheWeather(city, weatherData);
      cacheForecast(city, forecastData);
    }

    // 2. Sauvegarder dans localStorage
    saveHistory(city);
    saveLastCity(city);

    // 3. Mémoriser pour le toggle
    donneesActuelles = weatherData;
    previsionActuelle = forecastData;

    // 4. Changer le fond selon météo
    changerFond(weatherData.weather[0].description);

    // 5. Afficher tout
    afficherMeteoActuelle(weatherData, unite);
    afficherPrevisions(forecastData, unite);
    afficherHistorique();
    afficherFavoris();

  } catch (erreur) {
    afficherErreur(erreur.message);
    document.getElementById('current-weather').classList.add('hidden');
    document.getElementById('forecast-section').classList.add('hidden');
  } finally {
    cacherLoader();
  }
}

// ============================================
// Géolocalisation
// ============================================
function chercherMaPosition() {
  if (!navigator.geolocation) {
    afficherErreur('Géolocalisation non supportée.');
    return;
  }

  afficherLoader();
  cacherErreur();

  navigator.geolocation.getCurrentPosition(
    async (position) => {
      try {
        const { latitude, longitude } = position.coords;
        const unite = getUnit();

        const weatherData = await fetchWeatherByCoords(latitude, longitude);
        const forecastData = await fetchForecastByCoords(latitude, longitude);

        donneesActuelles = weatherData;
        previsionActuelle = forecastData;

        saveHistory(weatherData.name);
        saveLastCity(weatherData.name);

        changerFond(weatherData.weather[0].description);

        afficherMeteoActuelle(weatherData, unite);
        afficherPrevisions(forecastData, unite);
        afficherHistorique();
        afficherFavoris();

      } catch (erreur) {
        afficherErreur(erreur.message);
      } finally {
        cacherLoader();
      }
    },
    () => {
      cacherLoader();
      afficherErreur('Impossible d\'accéder à ta position.');
    }
  );
}

// ============================================
// Favoris
// ============================================
function toggleFavori() {
  if (!donneesActuelles) return;
  const city = donneesActuelles.name;
  saveFavorite(city);
  afficherFavoris();
  document.getElementById('fav-btn').textContent = '✅ Ajouté aux favoris !';
  setTimeout(() => {
    document.getElementById('fav-btn').textContent = '⭐ Ajouter aux favoris';
  }, 2000);
}

function retirerFavori(city) {
  removeFavorite(city);
  afficherFavoris();
}

// ============================================
// Toggle °C / °F
// ============================================
function toggleUnite() {
  const unite = getUnit();
  const nouvelleUnite = unite === 'C' ? 'F' : 'C';
  saveUnit(nouvelleUnite);

  if (donneesActuelles) {
    afficherTemperature(
      donneesActuelles.main.temp,
      donneesActuelles.main.feels_like,
      nouvelleUnite
    );
  }
  if (previsionActuelle) {
    afficherPrevisions(previsionActuelle, nouvelleUnite);
  }
}

// ============================================
// Démarrage
// ============================================
document.addEventListener('DOMContentLoaded', () => {

  document.getElementById('search-btn').addEventListener('click', () => {
    const city = document.getElementById('city-input').value;
    searchCity(city);
  });

  document.getElementById('city-input').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
      const city = document.getElementById('city-input').value;
      searchCity(city);
    }
  });

  document.getElementById('location-btn').addEventListener('click', chercherMaPosition);
  document.getElementById('fav-btn').addEventListener('click', toggleFavori);
  document.getElementById('unit-toggle').addEventListener('click', toggleUnite);

  afficherHistorique();
  afficherFavoris();

  // Recharger dernière ville
  const lastCity = getLastCity();
  if (lastCity) {
    document.getElementById('city-input').value = lastCity;
    searchCity(lastCity);
  }
});