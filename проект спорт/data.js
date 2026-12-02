const SEED_PLACES = [
  {
    id: 1, name: "Парк «Central Park» — футбольное поле",
    sport: "Футбол", type: "Открытая площадка", address: "г. Ставрополь, пр. Карла Маркса, 1",
    district: "Ленинский", lat: 45.0435, lng: 41.9689, price: 0, surface: "Искусственный газон",
    lighting: true, rating: 4.7, status: "open", photo: "https://images.unsplash.com/photo-1459865264687-595d652de67e?w=600",
    equipment: { surface: 5, gates: 4, rings: 0, nets: 4, lighting: 5, inventory: 4 },
    reviews: 128, lastCheck: "2024-11-02"
  },
  {
    id: 2, name: "Спорткомплекс «Восток» — волейбол",
    sport: "Волейбол", type: "Зал", address: "г. Ставрополь, ул. Ленина, 245",
    district: "Октябрьский", lat: 45.0350, lng: 41.9800, price: 250, surface: "Паркет",
    lighting: true, rating: 4.5, status: "open", photo: "https://images.unsplash.com/photo-1612872087720-bb876e2e67d1?w=600",
    equipment: { surface: 5, gates: 0, rings: 0, nets: 5, lighting: 5, inventory: 4 },
    reviews: 84, lastCheck: "2024-10-28"
  },
  {
    id: 3, name: "Школа №1 — баскетбольная площадка",
    sport: "Баскетбол", type: "Открытая площадка", address: "г. Ставрополь, ул. Мира, 12",
    district: "Ленинский", lat: 45.0500, lng: 41.9600, price: 0, surface: "Асфальт",
    lighting: false, rating: 3.8, status: "repair", photo: "https://images.unsplash.com/photo-1546519638-68e109498ffc?w=600",
    equipment: { surface: 3, gates: 0, rings: 3, nets: 2, lighting: 0, inventory: 2 },
    reviews: 42, lastCheck: "2024-09-15"
  },
  {
    id: 4, name: "Дворовая площадка «Юбилейный»",
    sport: "Футбол", type: "Дворовая", address: "г. Ставрополь, ул. Юбилейная, 40",
    district: "Промышленный", lat: 45.0280, lng: 41.9500, price: 0, surface: "Резиновое покрытие",
    lighting: true, rating: 4.1, status: "open", photo: "https://images.unsplash.com/photo-1526232761682-d26e03ac148e?w=600",
    equipment: { surface: 4, gates: 3, rings: 0, nets: 3, lighting: 4, inventory: 3 },
    reviews: 33, lastCheck: "2024-11-10"
  },
  {
    id: 5, name: "Стадион «Динамо» — мультиспорт",
    sport: "Мультиспорт", type: "Стадион", address: "г. Ставрополь, ул. Дзержинского, 88",
    district: "Ленинский", lat: 45.0390, lng: 41.9720, price: 150, surface: "Искусственный газон",
    lighting: true, rating: 4.9, status: "open", photo: "https://images.unsplash.com/photo-1489944440615-453fc2b6a9a9?w=600",
    equipment: { surface: 5, gates: 5, rings: 4, nets: 5, lighting: 5, inventory: 5 },
    reviews: 210, lastCheck: "2024-11-12"
  },
  {
    id: 6, name: "Парк «Таманский лес» — воркаут",
    sport: "Воркаут", type: "Открытая площадка", address: "г. Ставрополь, Таманский лес",
    district: "Октябрьский", lat: 45.0600, lng: 41.9900, price: 0, surface: "Резиновое покрытие",
    lighting: true, rating: 4.6, status: "open", photo: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600",
    equipment: { surface: 5, gates: 0, rings: 5, nets: 0, lighting: 5, inventory: 4 },
    reviews: 96, lastCheck: "2024-11-08"
  },
  {
    id: 7, name: "Спортзал «Олимп» — единоборства",
    sport: "Единоборства", type: "Зал", address: "г. Ставрополь, ул. 50 лет ВЛКСМ, 12",
    district: "Промышленный", lat: 45.0200, lng: 41.9400, price: 300, surface: "Татами",
    lighting: true, rating: 4.4, status: "open", photo: "https://images.unsplash.com/photo-1555597673-b21d5c935865?w=600",
    equipment: { surface: 5, gates: 0, rings: 0, nets: 0, lighting: 5, inventory: 4 },
    reviews: 61, lastCheck: "2024-10-30"
  },
  {
    id: 8, name: "Школа №24 — футбольное мини-поле",
    sport: "Футбол", type: "Открытая площадка", address: "г. Ставрополь, ул. Серова, 15",
    district: "Ленинский", lat: 45.0460, lng: 41.9650, price: 0, surface: "Искусственный газон",
    lighting: false, rating: 3.9, status: "open", photo: "https://images.unsplash.com/photo-1518604666860-9ed391f76460?w=600",
    equipment: { surface: 4, gates: 3, rings: 0, nets: 2, lighting: 0, inventory: 2 },
    reviews: 28, lastCheck: "2024-09-20"
  },
  {
    id: 9, name: "Сквер «Александровский» — волейбол",
    sport: "Волейбол", type: "Открытая площадка", address: "г. Ставрополь, сквер Александровский",
    district: "Октябрьский", lat: 45.0440, lng: 41.9740, price: 0, surface: "Песок",
    lighting: true, rating: 4.2, status: "open", photo: "https://images.unsplash.com/photo-1612872087720-bb876e2e67d1?w=600",
    equipment: { surface: 4, gates: 0, rings: 0, nets: 4, lighting: 4, inventory: 3 },
    reviews: 54, lastCheck: "2024-11-01"
  },
  {
    id: 10, name: "ФОК «Западный» — бассейн",
    sport: "Плавание", type: "Зал", address: "г. Ставрополь, ул. Западный обход, 3",
    district: "Промышленный", lat: 45.0150, lng: 41.9300, price: 400, surface: "Плитка",
    lighting: true, rating: 4.8, status: "open", photo: "https://images.unsplash.com/photo-1600965962361-9035dbfd1c50?w=600",
    equipment: { surface: 5, gates: 0, rings: 0, nets: 0, lighting: 5, inventory: 5 },
    reviews: 145, lastCheck: "2024-11-11"
  },
  {
    id: 11, name: "Дворовая площадка «Колос»",
    sport: "Баскетбол", type: "Дворовая", address: "г. Ставрополь, ул. Колос, 7",
    district: "Ленинский", lat: 45.0550, lng: 41.9550, price: 0, surface: "Асфальт",
    lighting: false, rating: 3.2, status: "repair", photo: "https://images.unsplash.com/photo-1546519638-68e109498ffc?w=600",
    equipment: { surface: 2, gates: 0, rings: 2, nets: 1, lighting: 0, inventory: 1 },
    reviews: 19, lastCheck: "2024-08-10"
  },
  {
    id: 12, name: "Парк Победы — футбол/волейбол",
    sport: "Мультиспорт", type: "Открытая площадка", address: "г. Ставрополь, Парк Победы",
    district: "Октябрьский", lat: 45.0480, lng: 41.9850, price: 0, surface: "Искусственный газон",
    lighting: true, rating: 4.5, status: "open", photo: "https://images.unsplash.com/photo-1526232761682-d26e03ac148e?w=600",
    equipment: { surface: 5, gates: 4, rings: 3, nets: 4, lighting: 5, inventory: 4 },
    reviews: 102, lastCheck: "2024-11-09"
  },
  {
    id: 13, name: "Школа №12 — баскетбол",
    sport: "Баскетбол", type: "Открытая площадка", address: "г. Ставрополь, ул. Школьная, 4",
    district: "Промышленный", lat: 45.0250, lng: 41.9450, price: 0, surface: "Резиновое покрытие",
    lighting: true, rating: 4.0, status: "open", photo: "https://images.unsplash.com/photo-1519861531473-9200262188bf?w=600",
    equipment: { surface: 4, gates: 0, rings: 4, nets: 3, lighting: 4, inventory: 3 },
    reviews: 37, lastCheck: "2024-10-20"
  },
  {
    id: 14, name: "Спорткомплекс «Юность» — теннис",
    sport: "Теннис", type: "Зал", address: "г. Ставрополь, ул. Юности, 10",
    district: "Ленинский", lat: 45.0520, lng: 41.9700, price: 500, surface: "Хард",
    lighting: true, rating: 4.6, status: "open", photo: "https://images.unsplash.com/photo-1622279457486-62dcc4a431d6?w=600",
    equipment: { surface: 5, gates: 0, rings: 0, nets: 5, lighting: 5, inventory: 5 },
    reviews: 73, lastCheck: "2024-11-05"
  },
  {
    id: 15, name: "Дворовая площадка «Северная»",
    sport: "Футбол", type: "Дворовая", address: "г. Ставрополь, ул. Северная, 22",
    district: "Октябрьский", lat: 45.0650, lng: 41.9750, price: 0, surface: "Асфальт",
    lighting: false, rating: 3.0, status: "repair", photo: "https://images.unsplash.com/photo-1459865264687-595d652de67e?w=600",
    equipment: { surface: 2, gates: 2, rings: 0, nets: 1, lighting: 0, inventory: 1 },
    reviews: 12, lastCheck: "2024-07-15"
  },
  {
    id: 16, name: "Парк «21 век» — воркаут",
    sport: "Воркаут", type: "Открытая площадка", address: "г. Ставрополь, парк «21 век»",
    district: "Промышленный", lat: 45.0180, lng: 41.9250, price: 0, surface: "Резиновое покрытие",
    lighting: true, rating: 4.3, status: "open", photo: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600",
    equipment: { surface: 4, gates: 0, rings: 4, nets: 0, lighting: 4, inventory: 3 },
    reviews: 45, lastCheck: "2024-10-25"
  },
  {
    id: 17, name: "Школа №8 — волейбол",
    sport: "Волейбол", type: "Открытая площадка", address: "г. Ставрополь, ул. 8 Марта, 3",
    district: "Ленинский", lat: 45.0420, lng: 41.9580, price: 0, surface: "Асфальт",
    lighting: true, rating: 3.7, status: "open", photo: "https://images.unsplash.com/photo-1612872087720-bb876e2e67d1?w=600",
    equipment: { surface: 3, gates: 0, rings: 0, nets: 3, lighting: 4, inventory: 2 },
    reviews: 31, lastCheck: "2024-10-01"
  },
  {
    id: 18, name: "Спортзал «Атлет» — тренажёрный",
    sport: "Тренажёрный зал", type: "Зал", address: "г. Ставрополь, ул. Атлетическая, 5",
    district: "Октябрьский", lat: 45.0470, lng: 41.9790, price: 350, surface: "Резиновое покрытие",
    lighting: true, rating: 4.7, status: "open", photo: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600",
    equipment: { surface: 5, gates: 0, rings: 0, nets: 0, lighting: 5, inventory: 5 },
    reviews: 118, lastCheck: "2024-11-07"
  },
  {
    id: 19, name: "Дворовая площадка «Молодёжная»",
    sport: "Мультиспорт", type: "Дворовая", address: "г. Ставрополь, ул. Молодёжная, 18",
    district: "Промышленный", lat: 45.0230, lng: 41.9380, price: 0, surface: "Резиновое покрытие",
    lighting: true, rating: 3.9, status: "open", photo: "https://images.unsplash.com/photo-1526232761682-d26e03ac148e?w=600",
    equipment: { surface: 4, gates: 3, rings: 3, nets: 3, lighting: 4, inventory: 2 },
    reviews: 26, lastCheck: "2024-10-15"
  },
  {
    id: 20, name: "Стадион «Труд» — лёгкая атлетика",
    sport: "Лёгкая атлетика", type: "Стадион", address: "г. Ставрополь, ул. Трудовая, 1",
    district: "Ленинский", lat: 45.0380, lng: 41.9620, price: 100, surface: "Резиновое покрытие",
    lighting: true, rating: 4.8, status: "open", photo: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=600",
    equipment: { surface: 5, gates: 0, rings: 0, nets: 0, lighting: 5, inventory: 4 },
    reviews: 89, lastCheck: "2024-11-06"
  }
];


function initDB() {
  if (!localStorage.getItem('fieldscore_places')) {
    localStorage.setItem('fieldscore_places', JSON.stringify(SEED_PLACES));
  }
  if (!localStorage.getItem('fieldscore_user')) {
    localStorage.setItem('fieldscore_user', JSON.stringify({
      name: "Гость", xp: 0, level: "Новичок", checkins: 0, reviews: 0, favorites: []
    }));
  }
}
initDB();

function getPlaces() { return JSON.parse(localStorage.getItem('fieldscore_places')); }
function savePlaces(arr) { localStorage.setItem('fieldscore_places', JSON.stringify(arr)); }
function getUser() { return JSON.parse(localStorage.getItem('fieldscore_user')); }
function saveUser(u) { localStorage.setItem('fieldscore_user', JSON.stringify(u)); }