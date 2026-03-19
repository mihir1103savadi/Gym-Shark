import * as db from './db.js';

export async function saveSession(session) {
  session.timestamp = Date.now();
  if (session.id) {
    return db.put('sessions', session);
  } else {
    return db.add('sessions', session);
  }
}

export async function getSessions() {
  return db.getAll('sessions');
}

export async function getSession(id) {
  return db.get('sessions', parseInt(id));
}

export async function exportAll() {
  const routines = await db.getAll('routines');
  const sessions = await db.getAll('sessions');
  const preferences = await db.getAll('preferences');
  return JSON.stringify({ routines, sessions, preferences }, null, 2);
}

export async function importJSON(jsonStr) {
  const data = JSON.parse(jsonStr);
  if (data.routines) {
    for (const r of data.routines) await db.put('routines', r);
  }
  if (data.sessions) {
    for (const s of data.sessions) await db.put('sessions', s);
  }
  if (data.preferences) {
    for (const p of data.preferences) await db.put('preferences', p);
  }
}
