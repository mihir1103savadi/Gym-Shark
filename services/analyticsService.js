import * as db from './db.js';

export async function getAnalyticsData(routineId) {
  const sessions = await db.getAll('sessions');
  const filteredSessions = sessions
    .filter(s => s.routineId === parseInt(routineId))
    .sort((a, b) => a.timestamp - b.timestamp);
  
  // Basic volume calculation
  const labels = filteredSessions.map(s => new Date(s.timestamp).toLocaleDateString());
  const volumes = filteredSessions.map(s => {
    return s.exercises.reduce((total, ex) => {
      return total + ex.sets.reduce((setTotal, set) => setTotal + (set.weight * set.reps), 0);
    }, 0);
  });

  return { labels, volumes };
}
