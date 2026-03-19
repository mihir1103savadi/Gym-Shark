import * as routineService from '../../services/routineService.js';
import * as sessionService from '../../services/sessionService.js';
import { render as renderTimer } from '../components/restTimer.js';
import { navigate } from '../../router.js';

export async function render(container, routineId) {
  const routine = await routineService.getRoutine(routineId);
  if (!routine) {
    navigate('/');
    return;
  }

  let currentExerciseIndex = 0;
  let currentSet = 1;
  const session = {
    routineId: routine.id,
    routineName: routine.name,
    exercises: routine.exercises.map(ex => ({ name: ex.name, sets: [] }))
  };

  container.innerHTML = `
    <div id="workout-header" style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px;">
      <h2 id="ex-name" style="margin: 0; color: var(--md-sys-color-primary);"></h2>
      <span id="ex-progress"></span>
    </div>
    
    <div id="set-info" style="font-size: 1.2rem; margin-bottom: 16px; font-weight: 500;"></div>

    <div id="main-action-area"></div>

    <div style="margin-top: 32px; display: flex; flex-direction: column; gap: 8px;">
      <md-text-button id="finish-early-btn">Finish Workout Early</md-text-button>
    </div>
  `;

  const exNameEl = container.querySelector('#ex-name');
  const exProgressEl = container.querySelector('#ex-progress');
  const setInfoEl = container.querySelector('#set-info');
  const actionArea = container.querySelector('#main-action-area');
  const finishBtn = container.querySelector('#finish-early-btn');

  const showLogCard = () => {
    const exercise = routine.exercises[currentExerciseIndex];
    exNameEl.innerText = exercise.name;
    exProgressEl.innerText = `${currentExerciseIndex + 1}/${routine.exercises.length}`;
    setInfoEl.innerText = `Set ${currentSet} of ${exercise.sets}`;
    
    actionArea.innerHTML = `
      <div class="card" id="log-set-card">
        <div style="display: flex; gap: 16px; margin-bottom: 16px;">
          <md-outlined-text-field id="weight" label="Weight (kg)" type="number" value="0" style="flex: 1;"></md-outlined-text-field>
          <md-outlined-text-field id="reps" label="Reps" type="number" value="10" style="flex: 1;"></md-outlined-text-field>
        </div>
        <md-filled-button id="log-set-btn" style="width: 100%;">Log Set</md-filled-button>
      </div>
    `;

    actionArea.querySelector('#log-set-btn').addEventListener('click', () => {
      const weight = parseFloat(actionArea.querySelector('#weight').value) || 0;
      const reps = parseInt(actionArea.querySelector('#reps').value) || 0;
      
      session.exercises[currentExerciseIndex].sets.push({ weight, reps });

      if (currentSet < exercise.sets) {
        currentSet++;
        showTimer(exercise.restSec);
      } else {
        currentSet = 1;
        currentExerciseIndex++;
        if (currentExerciseIndex < routine.exercises.length) {
          showTimer(exercise.restSec);
        } else {
          finishWorkout();
        }
      }
    });
  };

  const showTimer = (restSec) => {
    setInfoEl.innerText = 'Resting...';
    renderTimer(actionArea, restSec, () => {
      showLogCard();
    });
  };

  const finishWorkout = async () => {
    const id = await sessionService.saveSession(session);
    navigate(`/summary/${id}`);
  };

  finishBtn.addEventListener('click', () => {
    if (confirm('Finish workout now?')) finishWorkout();
  });

  showLogCard();
}
