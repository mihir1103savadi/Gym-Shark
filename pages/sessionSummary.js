import * as sessionService from '../../services/sessionService.js';
import { navigate } from '../router.js';

export async function render(container, sessionId) {
  const session = await sessionService.getSession(sessionId);

  container.innerHTML = `
    <h2>Workout Summary</h2>
    <p>${new Date(session.timestamp).toLocaleString()}</p>
    <h3>${session.routineName}</h3>

    <div id="summary-content">
      ${session.exercises.map(ex => `
        <div class="card">
          <h4>${ex.name}</h4>
          <table style="width: 100%; text-align: left; border-collapse: collapse;">
            <thead>
              <tr style="border-bottom: 1px solid var(--md-sys-color-outline);">
                <th>Set</th>
                <th>Weight</th>
                <th>Reps</th>
              </tr>
            </thead>
            <tbody>
              ${ex.sets.map((set, i) => `
                <tr>
                  <td>${i + 1}</td>
                  <td>${set.weight} kg</td>
                  <td>${set.reps}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      `).join('')}
    </div>

    <md-filled-button id="done-btn" style="width: 100%; margin-top: 24px;">Back to Dashboard</md-filled-button>
  `;

  container.querySelector('#done-btn').addEventListener('click', () => navigate('/'));
}
