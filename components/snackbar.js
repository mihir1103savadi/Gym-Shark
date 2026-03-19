export function show(message) {
  const container = document.getElementById('snackbar-container');
  const snackbar = document.createElement('div');
  snackbar.style.cssText = `
    position: fixed;
    bottom: 80px;
    left: 50%;
    transform: translateX(-50%);
    background: #333;
    color: #fff;
    padding: 12px 24px;
    border-radius: 4px;
    z-index: 1000;
    box-shadow: 0 4px 10px rgba(0,0,0,0.5);
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 16px;
    min-width: 300px;
  `;
  snackbar.innerHTML = `
    <span>${message}</span>
    <md-text-button style="--md-text-button-label-text-color: var(--md-sys-color-primary);">OK</md-text-button>
  `;
  
  container.appendChild(snackbar);
  
  snackbar.querySelector('md-text-button').onclick = () => snackbar.remove();
  
  setTimeout(() => {
    if (snackbar.parentElement) snackbar.remove();
  }, 5000);
}
