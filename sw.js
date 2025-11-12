const CACHE_NAME = 'suit-manager-v7'; // Increment version
const urlsToCache = [
  '/',
  '/index.html',
  '/index.tsx',
  '/metadata.json',
  '/types.ts',
  '/App.tsx',
  '/db.ts',
  '/components/Modal.tsx',
  '/components/ReservationList.tsx',
  '/components/ReservationItem.tsx',
  '/components/ReservationForm.tsx',
  '/components/ConfirmationModal.tsx',
  '/components/InventoryManagementModal.tsx',
  '/components/FinancialDashboard.tsx',
  '/components/ReportsModal.tsx',
  '/components/FinancialsModal.tsx',
  '/components/SettingsModal.tsx',
  '/components/ReservationFilters.tsx',
  '/components/RemindersModal.tsx',
  '/components/ConnectionStatus.tsx',
  '/components/OverdueModal.tsx',
  '/components/icons/PlusIcon.tsx',
  '/components/icons/PencilIcon.tsx',
  '/components/icons/TrashIcon.tsx',
  '/components/icons/SortIcon.tsx',
  '/components/icons/SearchIcon.tsx',
  '/components/icons/ExclamationIcon.tsx',
  '/components/icons/GearIcon.tsx',
  '/components/icons/CalendarDayIcon.tsx',
  '/components/icons/CalendarMonthIcon.tsx',
  '/components/icons/CalendarYearIcon.tsx',
  '/components/icons/ChartBarIcon.tsx',
  '/components/icons/BellIcon.tsx',
  '/components/icons/WalletIcon.tsx',
  '/components/icons/TrendingUpIcon.tsx',
  '/components/icons/TrendingDownIcon.tsx',
  '/components/icons/ScaleIcon.tsx',
  '/components/icons/SlidersIcon.tsx',
  '/components/icons/FilterIcon.tsx',
  '/components/icons/XIcon.tsx',
  '/components/icons/ChevronDownIcon.tsx',
  '/components/icons/PhoneIcon.tsx',
  '/components/icons/CloudOffIcon.tsx',
  '/components/icons/ReturnIcon.tsx',
  '/components/icons/CheckCircleIcon.tsx',
  '/components/icons/ExclamationCircleIcon.tsx',
  '/icon-192.svg',
  '/icon-512.svg',
  'https://cdn.tailwindcss.com',
  'https://cdn.jsdelivr.net/npm/idb@8/build/index.js'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => {
        console.log('Opened cache and caching initial assets');
        return cache.addAll(urlsToCache);
      })
  );
});

self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request)
      .then((response) => {
        if (response) {
          return response;
        }
        const fetchRequest = event.request.clone();
        return fetch(fetchRequest).then(
          (response) => {
            if (!response || response.status !== 200) {
              return response;
            }
            const responseToCache = response.clone();
            caches.open(CACHE_NAME)
              .then((cache) => {
                if (event.request.url.startsWith('chrome-extension://')) {
                    return;
                }
                cache.put(event.request, responseToCache);
              });
            return response;
          }
        );
      })
    );
});

self.addEventListener('activate', (event) => {
  const cacheWhitelist = [CACHE_NAME];
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheWhitelist.indexOf(cacheName) === -1) {
            console.log('Deleting old cache:', cacheName);
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
});

// Background Sync Logic
importScripts('https://cdn.jsdelivr.net/npm/idb@7/build/umd.js');

const DB_NAME = 'suit-manager-db';
const RESERVATIONS_STORE = 'reservations';
const SYNC_OUTBOX_STORE = 'sync-outbox';

self.addEventListener('sync', (event) => {
  if (event.tag === 'sync-reservations') {
    console.log('Service Worker: Syncing reservations');
    event.waitUntil(syncReservations());
  }
});

async function syncReservations() {
  try {
    const db = await idb.openDB(DB_NAME);
    const pendingReservations = await db.getAll(SYNC_OUTBOX_STORE);
    
    if (!pendingReservations || pendingReservations.length === 0) {
      console.log('Service Worker: No pending reservations to sync.');
      return;
    }
    
    const tx = db.transaction([RESERVATIONS_STORE, SYNC_OUTBOX_STORE], 'readwrite');
    const reservationsStore = tx.objectStore(RESERVATIONS_STORE);
    const outboxStore = tx.objectStore(SYNC_OUTBOX_STORE);

    await Promise.all([
      ...pendingReservations.map(res => reservationsStore.put(res)),
      outboxStore.clear()
    ]);
    
    await tx.done;

    console.log('Service Worker: Sync successful!', pendingReservations.length, 'reservations synced.');

    // Notify open clients that sync is complete
    const clients = await self.clients.matchAll({ includeUncontrolled: true, type: 'window' });
    clients.forEach(client => client.postMessage({ type: 'SYNC_COMPLETE' }));

  } catch (error) {
    console.error('Service Worker: Sync failed', error);
    // Let the browser retry the sync later.
  }
}