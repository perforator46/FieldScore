let places = getPlaces();
let user = getUser();
let map, markers = [];

// ИНИЦИАЛИЗАЦИЯ 
document.addEventListener('DOMContentLoaded', () => {
  renderCards();
  initMap();
  updateHeaderXP();
  renderProfile();

  ['searchInput','sportFilter','typeFilter','priceFilter','lightFilter','sortFilter']
    .forEach(id => document.getElementById(id).addEventListener('input', renderCards));
});

//  КАРТОЧКИ 
function renderCards() {
  const search = document.getElementById('searchInput').value.toLowerCase();
  const sport  = document.getElementById('sportFilter').value;
  const type   = document.getElementById('typeFilter').value;
  const price  = document.getElementById('priceFilter').value;
  const light  = document.getElementById('lightFilter').value;
  const sort   = document.getElementById('sortFilter').value;

  let list = places.filter(p => {
    if (search && !(p.name.toLowerCase().includes(search) || p.address.toLowerCase().includes(search))) return false;
    if (sport && p.sport !== sport) return false;
    if (type && p.type !== type) return false;
    if (price === 'free' && p.price !== 0) return false;
    if (price === 'paid' && p.price === 0) return false;
    if (light === 'yes' && !p.lighting) return false;
    if (light === 'no' && p.lighting) return false;
    return true;
  });

  if (sort === 'rating') list.sort((a,b) => b.rating - a.rating);
  if (sort === 'reviews') list.sort((a,b) => b.reviews - a.reviews);
  if (sort === 'name') list.sort((a,b) => a.name.localeCompare(b.name));

  document.getElementById('resultsCount').textContent = list.length;

  const grid = document.getElementById('cardsGrid');
  grid.innerHTML = list.map(p => {
    const isFav = user.favorites.includes(p.id);
    return `
      <div class="card" onclick="openPlace(${p.id})">
        <div class="card-img" style="background-image:url('${p.photo}')">
          <span class="card-status status-${p.status}">
            ${p.status === 'open' ? '● Открыто' : '● Ремонт'}
          </span>
        </div>
        <div class="card-body">
          <h3 class="card-title">${p.name}</h3>
          <p class="card-meta">📍 ${p.address}</p>
          <p class="card-meta">🏅 ${p.sport} · ${p.type}</p>
          <div class="card-rating">
            <span class="stars">${'★'.repeat(Math.round(p.rating))}${'☆'.repeat(5-Math.round(p.rating))}</span>
            ${p.rating} <span style="color:var(--muted);font-weight:400">(${p.reviews})</span>
          </div>
          <div class="card-footer">
            <span class="price ${p.price===0?'free':''}">
              ${p.price === 0 ? 'Бесплатно' : p.price + ' ₽/час'}
            </span>
            <button class="fav-btn" onclick="event.stopPropagation();toggleFav(${p.id})">
              ${isFav ? '❤️' : '🤍'}
            </button>
          </div>
        </div>
      </div>`;
  }).join('');
}


function toggleFav(id) {
  const i = user.favorites.indexOf(id);
  if (i >= 0) user.favorites.splice(i, 1);
  else user.favorites.push(id);
  saveUser(user);
  renderCards();
  renderProfile();
}


function openPlace(id) {
  const p = places.find(x => x.id === id);
  if (!p) return;
  const eq = p.equipment;
  document.getElementById('modalBody').innerHTML = `
    <img src="${p.photo}" class="modal-img" alt="${p.name}" />
    <h2>${p.name}</h2>
    <p style="color:var(--muted)">📍 ${p.address}</p>
    <p style="color:var(--muted)">🏅 ${p.sport} · ${p.type} · ${p.surface}</p>
    <div class="card-rating" style="margin-top:12px">
      <span class="stars">${'★'.repeat(Math.round(p.rating))}${'☆'.repeat(5-Math.round(p.rating))}</span>
      <b>${p.rating}</b> <span style="color:var(--muted)">(${p.reviews} отзывов)</span>
    </div>
    <h3 style="margin:16px 0 8px;color:var(--navy)">Оценка оборудования</h3>
    <div class="equip-grid">
      <div class="equip-item">Покрытие<b>${eq.surface}/5</b></div>
      <div class="equip-item">Ворота<b>${eq.gates}/5</b></div>
      <div class="equip-item">Кольца<b>${eq.rings}/5</b></div>
      <div class="equip-item">Сетки<b>${eq.nets}/5</b></div>
      <div class="equip-item">Освещение<b>${eq.lighting}/5</b></div>
      <div class="equip-item">Инвентарь<b>${eq.inventory}/5</b></div>
    </div>
    <p style="font-size:0.85rem;color:var(--muted)">Последняя проверка: ${p.lastCheck}</p>
    <div class="modal-actions">
      <button class="btn-small btn-green" onclick="checkin(${p.id})">✅ Чекин (+15 XP)</button>
      <button class="btn-small btn-navy" onclick="openRoute(${p.id})">🗺️ Маршрут</button>
      <button class="btn-small btn-light" onclick="addReview(${p.id})">✍️ Отзыв (+50 XP)</button>
      <button class="btn-small btn-light" onclick="alert('Спасибо! Ошибка отправлена на модерацию.')">⚠️ Сообщить об ошибке</button>
    </div>`;
  document.getElementById('modal').classList.add('active');
}

function closeModal() {
  document.getElementById('modal').classList.remove('active');
}

// ГЕЙМИФИКАЦИЯ
function addXP(amount) {
  user.xp += amount;
  if (user.xp >= 2500) user.level = 'Городская легенда';
  else if (user.xp >= 800) user.level = 'Локальный эксперт';
  else if (user.xp >= 200) user.level = 'Игрок';
  else user.level = 'Новичок';
  saveUser(user);
  updateHeaderXP();
  renderProfile();
}

function checkin(id) {
  user.checkins++;
  addXP(15);
  alert('✅ Чекин выполнен! +15 XP');
}

function addReview(id) {
  user.reviews++;
  addXP(50);
  const p = places.find(x => x.id === id);
  p.reviews++;
  savePlaces(places);
  renderCards();
  alert('✍️ Отзыв добавлен! +50 XP');
}

function updateHeaderXP() {
  document.getElementById('headerXp').textContent = user.xp;
}

// ПРОФИЛЬ 
function renderProfile() {
  document.getElementById('userXp').textContent = user.xp;
  document.getElementById('userLevel').textContent = user.level;
  document.getElementById('userCheckins').textContent = user.checkins;
  document.getElementById('userReviews').textContent = user.reviews;
  document.getElementById('userFavs').textContent = user.favorites.length;

  const pct = Math.min(100, (user.xp % 200) / 2);
  document.getElementById('xpFill').style.width = pct + '%';

  document.getElementById('ach1').classList.toggle('unlocked', user.checkins >= 1);
  document.getElementById('ach2').classList.toggle('unlocked', user.checkins >= 3);
  document.getElementById('ach3').classList.toggle('unlocked', user.reviews >= 5);
  document.getElementById('ach4').classList.toggle('unlocked', user.xp >= 800);
}
// КАРТА 
function initMap() {
  map = L.map('leafletMap').setView([45.044, 41.970], 13);
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '© OpenStreetMap', maxZoom: 18
  }).addTo(map);

  places.forEach(p => {
    const color = p.status === 'open' ? '#2ECC71' : '#e67e22';
    const icon = L.divIcon({
      html: `<div style="background:${color};width:22px;height:22px;border-radius:50%;border:3px solid white;box-shadow:0 2px 6px rgba(0,0,0,0.4)"></div>`,
      iconSize: [22,22], iconAnchor: [11,11], className: ''
    });
    L.marker([p.lat, p.lng], { icon })
      .addTo(map)
      .bindPopup(`<b>${p.name}</b><br>${p.address}<br>⭐ ${p.rating} · ${p.sport}`);
  });
}

//  МАРШРУТ 
function openRoute(id) {
  const p = places.find(x => x.id === id);
  const url = `https://yandex.ru/maps/?rtext=~${p.lat},${p.lng}&rtt=auto`;
  window.open(url, '_blank');
}


document.getElementById('modal').addEventListener('click', e => {
  if (e.target.id === 'modal') closeModal();
});