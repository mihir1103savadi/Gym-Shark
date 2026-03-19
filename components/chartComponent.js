export function render(container, config) {
  const canvas = document.createElement('canvas');
  container.appendChild(canvas);
  new Chart(canvas, config);
}
