import * as routineService from '../../services/routineService.js';
import * as sessionService from '../../services/sessionService.js';
import { navigate } from '../router.js';

export async function render(container) {
  const routines = await routineService.getRoutines();
  const sessions = await sessionService.getSessions();
  const recentSession = sessions[sessions.length - 1];

  container.innerHTML = `
    <h2 style="margin-top: 0; color: var(--md-sys-color-primary);">Welcome Back</h2>
    
    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 16px; margin-bottom: 24px;">
      <div class="card" style="margin: 0;">
        <h3 style="margin-top: 0;">Quick Start</h3>
        <p style="color: var(--md-sys-color-on-surface-variant);">Ready for your next session?</p>
        <md-filled-button id="start-btn" style="width: 100%;">Start Workout</md-filled-button>
      </div>

      ${recentSession ? `
        <div class="card" style="margin: 0; display: flex; flex-direction: column; justify-content: space-between;">
          <div>
            <h3 style="margin-top: 0;">Last Session</h3>
            <p style="margin: 4px 0;">${recentSession.routineName}</p>
            <p style="color: var(--md-sys-color-on-surface-variant); font-size: 0.9rem;">${new Date(recentSession.timestamp).toLocaleDateString()}</p>
          </div>
          <md-text-button id="view-last-btn" style="align-self: flex-end;">View Summary</md-text-button>
        </div>
      ` : `
        <div class="card" style="margin: 0; display: flex; align-items: center; justify-content: center; text-align: center;">
          <p style="color: var(--md-sys-color-on-surface-variant);">No workouts logged yet. Time to hit the gym!</p>
        </div>
      `}
    </div>

    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px;">
      <h3 style="margin: 0;">Your Routines</h3>
      <md-text-button id="all-routines-btn">Manage All</md-text-button>
    </div>

    <div id="routines-list" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 16px;">
      ${routines.length > 0 ? routines.map(r => `
        <div class="card" style="margin: 0; display: flex; justify-content: space-between; align-items: center;">
          <div>
            <div style="font-weight: 500;">${r.name}</div>
            <div style="font-size: 0.8rem; color: var(--md-sys-color-on-surface-variant);">${r.exercises.length} Exercises</div>
          </div>
          <md-filled-tonal-button class="start-routine-btn" data-id="${r.id}">Start</md-filled-tonal-button>
        </div>
      `).join('') : `
        <div style="grid-column: 1/-1; text-align: center; padding: 32px; color: var(--md-sys-color-on-surface-variant);">
          <md-icon style="font-size: 48px; display: block; margin-bottom: 8px;">fitness_center</md-icon>
          You haven't created any routines yet.
        </div>
      `}
    </div>

    <md-fab class="fab" id="add-routine-fab"><md-icon slot="icon">add</md-icon></md-fab>
  `;

  container.querySelector('#start-btn').addEventListener('click', () => {
    if (routines.length > 0) {
      navigate(`/workout/${routines[0].id}`);
    } else {
      navigate('/planner');
    }
  });

  if (recentSession) {
    container.querySelector('#view-last-btn').addEventListener('click', () => navigate(`/summary/${recentSession.id}`));
  }

  container.querySelectorAll('.start-routine-btn').forEach(btn => {
    btn.addEventListener('click', (e) => navigate(`/workout/${e.target.dataset.id}`));
  });

  container.querySelector('#add-routine-fab').addEventListener('click', () => navigate('/planner'));
}
