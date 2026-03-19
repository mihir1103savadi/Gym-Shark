import * as db from './db.js';

export async function saveRoutine(routine) {
  if (routine.id) {
    return db.put('routines', routine);
  } else {
    return db.add('routines', routine);
  }
}

export async function getRoutines() {
  return db.getAll('routines');
}

export async function getRoutine(id) {
  return db.get('routines', parseInt(id));
}

export async function deleteRoutine(id) {
  return db.del('routines', parseInt(id));
}
