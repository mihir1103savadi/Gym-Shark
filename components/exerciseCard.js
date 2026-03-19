export function render(exercise, onEdit, onDelete) {
  const div = document.createElement('div');
  div.className = 'card';
  div.innerHTML = `
    <div style="display: flex; justify-content: space-between; align-items: center;">
      <div>
        <h3 style="margin: 0;">${exercise.name}</h3>
        <p style="margin: 4px 0; color: var(--md-sys-color-on-surface-variant);">${exercise.sets} sets • ${exercise.restSec}s rest</p>
      </div>
      <div style="display: flex; gap: 8px;">
        <md-icon-button id="edit-btn"><md-icon>edit</md-icon></md-icon-button>
        <md-icon-button id="delete-btn"><md-icon>delete</md-icon></md-icon-button>
      </div>
    </div>
  `;

  div.querySelector('#edit-btn').addEventListener('click', () => onEdit(exercise));
  div.querySelector('#delete-btn').addEventListener('click', () => onDelete(exercise));

  return div;
}
