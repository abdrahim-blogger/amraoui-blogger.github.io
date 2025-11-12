import { openDB, DBSchema, IDBPDatabase } from 'idb';
import { Reservation } from './types';

const DB_NAME = 'suit-manager-db';
const DB_VERSION = 1;
const RESERVATIONS_STORE = 'reservations';
const SYNC_OUTBOX_STORE = 'sync-outbox';

interface SuitManagerDB extends DBSchema {
  [RESERVATIONS_STORE]: {
    key: string;
    value: Reservation;
    indexes: { weddingDate: string };
  };
  [SYNC_OUTBOX_STORE]: {
    key: string;
    value: Reservation;
  };
}

let dbPromise: Promise<IDBPDatabase<SuitManagerDB>>;

const initDB = () => {
  if (!dbPromise) {
    dbPromise = openDB<SuitManagerDB>(DB_NAME, DB_VERSION, {
      upgrade(db) {
        if (!db.objectStoreNames.contains(RESERVATIONS_STORE)) {
          const store = db.createObjectStore(RESERVATIONS_STORE, { keyPath: 'id' });
          store.createIndex('weddingDate', 'weddingDate');
        }
        if (!db.objectStoreNames.contains(SYNC_OUTBOX_STORE)) {
          db.createObjectStore(SYNC_OUTBOX_STORE, { keyPath: 'id' });
        }
      },
    });
  }
  return dbPromise;
};

export const getAllData = async () => {
    const db = await initDB();
    const reservations = await db.getAll(RESERVATIONS_STORE);
    const pendingReservations = await db.getAll(SYNC_OUTBOX_STORE);
    return { reservations, pendingReservations };
}

export const saveData = async (storeName: typeof RESERVATIONS_STORE | typeof SYNC_OUTBOX_STORE, data: Reservation) => {
    const db = await initDB();
    const { isPending, ...dataToSave } = data;
    await db.put(storeName, dataToSave);
};

export const deleteData = async(id: string) => {
    const db = await initDB();
    const tx = db.transaction([RESERVATIONS_STORE, SYNC_OUTBOX_STORE], 'readwrite');
    await Promise.all([
      tx.objectStore(RESERVATIONS_STORE).delete(id),
      tx.objectStore(SYNC_OUTBOX_STORE).delete(id)
    ]);
    await tx.done;
}