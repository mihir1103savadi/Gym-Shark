import * as timerService from '../../services/timerService.js';
import * as notificationService from '../../services/notificationService.js';
import { show as showSnackbar } from './snackbar.js';

export function render(container, seconds, onFinished) {
  // Clear container first to ensure we don't duplicate
  container.innerHTML = '';
  
  const card = document.createElement('div');
  card.className = 'card';
  card.style.textAlign = 'center';
  card.innerHTML = `
    <h3>Rest Time</h3>
    <div style="font-size: 64px; font-weight: bold; margin: 16px 0; color: var(--md-sys-color-primary);" id="timer-display">${seconds}</div>
    <div style="display: flex; justify-content: center; gap: 16px;">
      <md-filled-button id="pause-btn">Pause</md-filled-button>
      <md-outlined-button id="skip-btn">Skip</md-outlined-button>
    </div>
  `;

  container.appendChild(card);

  const display = card.querySelector('#timer-display');
  const pauseBtn = card.querySelector('#pause-btn');
  const skipBtn = card.querySelector('#skip-btn');

  const updateDisplay = (remaining) => {
    display.innerText = remaining;
  };

  const finish = () => {
    notificationService.show('Rest Over!', { 
      body: 'Get back to work!', 
      vibrate: [200, 100, 200]
    });
    showSnackbar('Rest over – tap to continue');
    if (onFinished) onFinished();
  };

  timerService.start(seconds, updateDisplay, finish);

  pauseBtn.addEventListener('click', () => {
    if (timerService.isRunning()) {
      timerService.pause();
      pauseBtn.innerText = 'Resume';
    } else {
      timerService.resume();
      pauseBtn.innerText = 'Pause';
    }
  });

  skipBtn.addEventListener('click', () => {
    timerService.reset();
    finish();
  });
}
