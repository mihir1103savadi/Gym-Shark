import { openDB } from 'https://cdn.jsdelivr.net/npm/idb@7/+esm';

const DB_NAME = 'gym-buddy-db';
const DB_VERSION = 1;

export async function initDB() {
  return openDB(DB_NAME, DB_VERSION, {
    upgrade(db) {
      if (!db.objectStoreNames.contains('routines')) {
        db.createObjectStore('routines', { keyPath: 'id', autoIncrement: true });
      }
      if (!db.objectStoreNames.contains('sessions')) {
        db.createObjectStore('sessions', { keyPath: 'id', autoIncrement: true });
      }
      if (!db.objectStoreNames.contains('preferences')) {
        db.createObjectStore('preferences', { keyPath: 'key' });
      }
      if (!db.objectStoreNames.contains('catalog')) {
        db.createObjectStore('catalog', { keyPath: 'id' });
      }
    },
  });
}

export async function add(storeName, data) {
  const db = await initDB();
  return db.add(storeName, data);
}

export async function put(storeName, data) {
  const db = await initDB();
  return db.put(storeName, data);
}

export async function get(storeName, key) {
  const db = await initDB();
  return db.get(storeName, key);
}

export async function getAll(storeName) {
  const db = await initDB();
  return db.getAll(storeName);
}

export async function del(storeName, key) {
  const db = await initDB();
  return db.delete(storeName, key);
}
