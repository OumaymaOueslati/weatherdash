// ============================================
// LOCALSTORAGE : données permanentes
// ============================================

// --- Favoris ---
function getFavorites() {
  return JSON.parse(localStorage.getItem('wd_favorites') || '[]');
}

function saveFavorite(city) {
  const favs = getFavorites();
  if (!favs.includes(city)) {
    favs.push(city);
    localStorage.setItem('wd_favorites', JSON.stringify(favs));
  }
}

function removeFavorite(city) {
  const favs = getFavorites().filter(c => c !== city);
  localStorage.setItem('wd_favorites', JSON.stringify(favs));
}

// --- Historique ---
function getHistory() {
  return JSON.parse(localStorage.getItem('wd_history') || '[]');
}

function saveHistory(city) {
  let history = getHistory();
  // Supprimer si déjà présent, puis ajouter en tête
  history = [city, ...history.filter(c => c !== city)];
  // Garder seulement les 5 dernières
  history = history.slice(0, 5);
  localStorage.setItem('wd_history', JSON.stringify(history));
}

// --- Préférence unité (°C ou °F) ---
function getUnit() {
  return localStorage.getItem('wd_unit') || 'C';
}

function saveUnit(unit) {
  localStorage.setItem('wd_unit', unit);
}

// --- Dernière ville recherchée ---
function getLastCity() {
  return localStorage.getItem('wd_last_city') || '';
}

function saveLastCity(city) {
  localStorage.setItem('wd_last_city', city);
}

// ============================================
// SESSIONSTORAGE : cache temporaire de session
// ============================================

function cacheWeather(city, data) {
  const key = 'wd_cache_' + city.toLowerCase().trim();
  sessionStorage.setItem(key, JSON.stringify({
    data: data,
    timestamp: Date.now()
  }));
}

function getCachedWeather(city) {
  const key = 'wd_cache_' + city.toLowerCase().trim();
  const cached = sessionStorage.getItem(key);

  if (!cached) return null;

  const parsed = JSON.parse(cached);
  const DIX_MINUTES = 10 * 60 * 1000;

  if (Date.now() - parsed.timestamp > DIX_MINUTES) {
    sessionStorage.removeItem(key);
    return null;
  }

  return parsed.data;
}

function cacheForecast(city, data) {
  const key = 'wd_forecast_' + city.toLowerCase().trim();
  sessionStorage.setItem(key, JSON.stringify({
    data: data,
    timestamp: Date.now()
  }));
}

function getCachedForecast(city) {
  const key = 'wd_forecast_' + city.toLowerCase().trim();
  const cached = sessionStorage.getItem(key);

  if (!cached) return null;

  const parsed = JSON.parse(cached);
  const DIX_MINUTES = 10 * 60 * 1000;

  if (Date.now() - parsed.timestamp > DIX_MINUTES) {
    sessionStorage.removeItem(key);
    return null;
  }

  return parsed.data;
}