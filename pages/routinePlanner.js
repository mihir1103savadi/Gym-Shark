import * as routineService from '../../services/routineService.js';
import { render as renderExerciseForm } from '../components/exerciseForm.js';
import { render as renderExerciseCard } from '../components/exerciseCard.js';
import { navigate } from '../router.js';

export async function render(container, routineId = null) {
  let routine = routineId ? await routineService.getRoutine(routineId) : { name: '', exercises: [] };

  const updateUI = () => {
    container.innerHTML = `
      <h2>${routineId ? 'Edit Routine' : 'New Routine'}</h2>
      <md-outlined-text-field id="routine-name" label="Routine Name" value="${routine.name}" required></md-outlined-text-field>
      
      <h3>Exercises</h3>
      <div id="exercise-list"></div>

      <div style="margin-top: 24px;">
        <md-filled-button id="save-routine-btn" style="width: 100%;">Save Routine</md-filled-button>
      </div>

      <md-fab class="fab" id="add-ex-fab"><md-icon slot="icon">add</md-icon></md-fab>
    `;

    const list = container.querySelector('#exercise-list');
    routine.exercises.forEach((ex, index) => {
      const card = renderExerciseCard(ex, 
        (exercise) => { // Edit
          renderExerciseForm(container, (updated) => {
            routine.exercises[index] = updated;
            updateUI();
          }, exercise);
        },
        () => { // Delete
          routine.exercises.splice(index, 1);
          updateUI();
        }
      );
      list.appendChild(card);
    });

    container.querySelector('#routine-name').addEventListener('input', (e) => {
      routine.name = e.target.value;
    });

    container.querySelector('#add-ex-fab').addEventListener('click', () => {
      renderExerciseForm(container, (newEx) => {
        routine.exercises.push(newEx);
        updateUI();
      });
    });

    container.querySelector('#save-routine-btn').addEventListener('click', async () => {
      if (!routine.name) return alert('Please enter a routine name');
      await routineService.saveRoutine(routine);
      navigate('/');
    });
  };

  updateUI();
}
