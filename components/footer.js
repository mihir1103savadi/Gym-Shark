import { navigate } from '../../router.js';

export function render(container) {
  container.innerHTML = `
    <footer style="position: fixed; bottom: 0; left: 0; right: 0; z-index: 200;">
      <div style="max-width: 800px; margin: 0 auto; background-color: var(--md-sys-color-surface); border-top: 1px solid var(--md-sys-color-outline); display: flex; justify-content: space-around; padding: 12px 0; border-radius: 24px 24px 0 0; box-shadow: 0 -4px 10px rgba(0,0,0,0.3);">
        <md-icon-button id="nav-home" title="Home"><md-icon>home</md-icon></md-icon-button>
        <md-icon-button id="nav-planner" title="Planner"><md-icon>edit_calendar</md-icon></md-icon-button>
        <md-icon-button id="nav-analytics" title="Analytics"><md-icon>bar_chart</md-icon></md-icon-button>
      </div>
    </footer>
  `;

  container.querySelector('#nav-home').addEventListener('click', () => navigate('/'));
  container.querySelector('#nav-planner').addEventListener('click', () => navigate('/planner'));
  container.querySelector('#nav-analytics').addEventListener('click', () => navigate('/analytics'));
}
