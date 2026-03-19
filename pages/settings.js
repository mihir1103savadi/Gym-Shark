import * as sessionService from '../../services/sessionService.js';
import { getState, dispatch } from '../../store.js';

export function render(container) {
  const state = getState();

  container.innerHTML = `
    <h2>Settings</h2>
    
    <div class="card">
      <h3>Preferences</h3>
      <md-outlined-text-field id="default-rest" label="Default Rest (sec)" type="number" value="${state.preferences.defaultRestSec}"></md-outlined-text-field>
    </div>

    <div class="card">
      <h3>Data Management</h3>
      <div style="display: flex; flex-direction: column; gap: 16px;">
        <md-filled-button id="export-btn">Export JSON</md-filled-button>
        <md-outlined-button id="import-btn">Import JSON</md-outlined-button>
        <input type="file" id="import-file" style="display: none;" accept=".json">
      </div>
    </div>

    <p style="text-align: center; color: var(--md-sys-color-on-surface-variant); margin-top: 32px;">Gym-Buddy v1.0.0</p>
  `;

  container.querySelector('#default-rest').addEventListener('change', (e) => {
    dispatch({ type: 'SET_PREFERENCES', payload: { defaultRestSec: parseInt(e.target.value) } });
  });

  container.querySelector('#export-btn').addEventListener('click', async () => {
    const json = await sessionService.exportAll();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `gym-buddy-data-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
  });

  const importFile = container.querySelector('#import-file');
  container.querySelector('#import-btn').addEventListener('click', () => importFile.click());

  importFile.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async (event) => {
      await sessionService.importJSON(event.target.result);
      alert('Data imported successfully!');
      location.reload();
    };
    reader.readAsText(file);
  });
}
