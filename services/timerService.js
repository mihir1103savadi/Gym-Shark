let worker = null;
let currentRemaining = 0;
let onTickCallback = null;
let onFinishCallback = null;
let isPaused = false;

function initWorker() {
  if (worker) return;
  worker = new Worker(new URL('./timer-worker.js', import.meta.url));
  
  worker.onmessage = (e) => {
    const { action, remaining } = e.data;
    if (action === 'tick') {
      currentRemaining = remaining;
      if (onTickCallback) onTickCallback(remaining);
    } else if (action === 'finished') {
      isPaused = false;
      if (onFinishCallback) onFinishCallback();
    }
  };
}

export function start(seconds, onTick, onFinish) {
  initWorker();
  currentRemaining = seconds;
  onTickCallback = onTick;
  onFinishCallback = onFinish;
  isPaused = false;
  
  worker.postMessage({ action: 'start', seconds });
}

export function pause() {
  if (!worker) return;
  isPaused = true;
  worker.postMessage({ action: 'pause' });
}

export function resume() {
  if (!worker || !isPaused) return;
  isPaused = false;
  worker.postMessage({ action: 'start', seconds: currentRemaining });
}

export function reset() {
  if (!worker) return;
  isPaused = false;
  worker.postMessage({ action: 'reset' });
  currentRemaining = 0;
}

export function isRunning() {
  return worker !== null && !isPaused && currentRemaining > 0;
}

export function getRemaining() {
  return currentRemaining;
}
