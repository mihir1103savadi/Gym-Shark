let timerId = null;
let targetTime = null;

self.onmessage = (e) => {
  const { action, seconds } = e.data;

  if (action === 'start') {
    if (timerId) clearInterval(timerId);
    targetTime = Date.now() + (seconds * 1000);
    
    timerId = setInterval(() => {
      const now = Date.now();
      const remaining = Math.max(0, Math.ceil((targetTime - now) / 1000));
      
      self.postMessage({ action: 'tick', remaining });
      
      if (remaining <= 0) {
        clearInterval(timerId);
        timerId = null;
        self.postMessage({ action: 'finished' });
      }
    }, 250); // High frequency check to ensure accuracy even with slight throttling
  } else if (action === 'pause') {
    if (timerId) {
      clearInterval(timerId);
      timerId = null;
    }
  } else if (action === 'reset') {
    if (timerId) {
      clearInterval(timerId);
      timerId = null;
    }
    targetTime = null;
  }
};
