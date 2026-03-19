import { navigate } from '../../router.js';

export function render(container) {
  container.innerHTML = `
    <div style="padding: 12px 16px; display: flex; align-items: center; justify-content: space-between;">
      <div style="display: flex; align-items: center; gap: 12px; cursor: pointer;" id="logo-btn">
        <md-icon style="color: var(--md-sys-color-primary); font-size: 32px;">fitness_center</md-icon>
        <h1 style="margin: 0; font-size: 22px; font-weight: 500; letter-spacing: -0.5px;">GymBuddy</h1>
      </div>
      <md-icon-button id="settings-btn"><md-icon>settings</md-icon></md-icon-button>
    </div>
  `;

  container.querySelector('#logo-btn').addEventListener('click', () => navigate('/'));
  container.querySelector('#settings-btn').addEventListener('click', () => navigate('/settings'));
}
