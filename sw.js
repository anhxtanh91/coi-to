const CACHE_NAME = 'coi-to-v1';
const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './apple-touch-icon.png',
  './icon-192.png',
  './icon-512.png',
  './music.mp3',
  './intro.mp4',
  './outro.mp4',
  './sprites/an_bo.webp',
  './sprites/an_bo_s.webp',
  './sprites/an_cho.webp',
  './sprites/an_cho_s.webp',
  './sprites/an_ga.webp',
  './sprites/an_trau.webp',
  './sprites/an_trau_s.webp',
  './sprites/an_vit.webp',
  './sprites/bike_0.webp',
  './sprites/bike_1.webp',
  './sprites/bike_2.webp',
  './sprites/car_black.webp',
  './sprites/car_black_f.webp',
  './sprites/car_blue.webp',
  './sprites/car_blue_f.webp',
  './sprites/car_darkgreen.webp',
  './sprites/car_darkgreen_f.webp',
  './sprites/car_orange.webp',
  './sprites/car_orange_f.webp',
  './sprites/car_red.webp',
  './sprites/car_red_f.webp',
  './sprites/car_silver.webp',
  './sprites/car_silver_f.webp',
  './sprites/car_white.webp',
  './sprites/car_white_f.webp',
  './sprites/cargo.webp',
  './sprites/cargo_b.webp',
  './sprites/cargo_b_f.webp',
  './sprites/cargo_f.webp',
  './sprites/citybus.webp',
  './sprites/citybus_f.webp',
  './sprites/coach.webp',
  './sprites/coach_f.webp',
  './sprites/container.webp',
  './sprites/container_b.webp',
  './sprites/container_b_f.webp',
  './sprites/container_f.webp',
  './sprites/container_o.webp',
  './sprites/container_o_f.webp',
  './sprites/ganh.webp',
  './sprites/ganh_f.webp',
  './sprites/lon.webp',
  './sprites/lon_f.webp',
  './sprites/moto_0.webp',
  './sprites/moto_0_f.webp',
  './sprites/moto_1.webp',
  './sprites/moto_1_f.webp',
  './sprites/moto_2.webp',
  './sprites/moto_2_f.webp',
  './sprites/moto_3.webp',
  './sprites/moto_3_f.webp',
  './sprites/moto_4.webp',
  './sprites/moto_4_f.webp',
  './sprites/moto_5.webp',
  './sprites/moto_5_f.webp',
  './sprites/moto_player.webp',
  './sprites/motobox_0.webp',
  './sprites/motobox_0_f.webp',
  './sprites/motobox_1.webp',
  './sprites/motobox_1_f.webp',
  './sprites/ped_0.webp',
  './sprites/ped_1.webp',
  './sprites/ped_2.webp',
  './sprites/ped_3.webp',
  './sprites/pickup.webp',
  './sprites/pickup_f.webp',
  './sprites/police.webp',
  './sprites/st_0.webp',
  './sprites/st_1.webp',
  './sprites/st_2.webp',
  './sprites/st_3.webp',
  './sprites/tanker.webp',
  './sprites/tanker_f.webp',
  './sprites/taxi.webp',
  './sprites/taxi_f.webp',
  './sprites/tractor.webp',
  './sprites/tractor_f.webp',
  './sprites/xichlo.webp'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => Promise.allSettled(ASSETS.map(url => cache.add(url))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  // Pass byte-range requests (audio/video seeking) directly to network with cache fallback.
  if (req.headers.has('range')) {
    event.respondWith(fetch(req).catch(() => caches.match(req.url)));
    return;
  }
  event.respondWith(
    caches.match(req).then(cached => {
      if (cached) return cached;
      return fetch(req).then(res => {
        if (res && res.ok && res.type === 'basic') {
          const copy = res.clone();
          caches.open(CACHE_NAME).then(c => c.put(req, copy)).catch(() => {});
        }
        return res;
      });
    })
  );
});
