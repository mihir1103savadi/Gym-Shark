export async function render(container, onSave, initialData = null) {
  const catalogResponse = await fetch('/catalog.json');
  const catalog = await catalogResponse.json();

  const dialog = document.createElement('md-dialog');
  dialog.innerHTML = `
    <div slot="headline">${initialData ? 'Edit Exercise' : 'Add Exercise'}</div>
    <form slot="content" id="exercise-form" method="dialog" style="display: flex; flex-direction: column; gap: 16px; padding: 8px 0; min-width: 300px;">
      <md-outlined-text-field id="ex-name" label="Exercise Name" list="exercise-catalog" value="${initialData?.name || ''}" required></md-outlined-text-field>
      <datalist id="exercise-catalog">
        ${catalog.map(ex => `<option value="${ex.name}"></option>`).join('')}
      </datalist>
      <div style="display: flex; gap: 16px;">
        <md-outlined-text-field id="ex-sets" label="Sets" type="number" min="1" value="${initialData?.sets || 3}" required style="flex: 1;"></md-outlined-text-field>
        <md-outlined-text-field id="ex-rest" label="Rest (sec)" type="number" min="1" value="${initialData?.restSec || 120}" required style="flex: 1;"></md-outlined-text-field>
      </div>
    </form>
    <div slot="actions">
      <md-text-button form="exercise-form" value="cancel">Cancel</md-text-button>
      <md-filled-button form="exercise-form" value="save" id="save-btn">Save</md-filled-button>
    </div>
  `;

  document.body.appendChild(dialog);
  dialog.show();

  dialog.addEventListener('close', () => {
    if (dialog.returnValue === 'save') {
      const name = dialog.querySelector('#ex-name').value;
      const sets = parseInt(dialog.querySelector('#ex-sets').value);
      const restSec = parseInt(dialog.querySelector('#ex-rest').value);
      
      if (!name || sets < 1 || restSec < 1) return; // Simple validation
      
      onSave({ name, sets, restSec });
    }
    dialog.remove();
  });
}
