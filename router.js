import { render as renderHome } from './Gym-Shark/pages/homeDashboard.js';
import { render as renderPlanner } from './Gym-Shark/pages/routinePlanner.js';
import { render as renderWorkout } from './Gym-Shark/pages/workoutSession.js';
import { render as renderSummary } from './Gym-Shark/pages/sessionSummary.js';
import { render as renderAnalytics } from './Gym-Shark/pages/analyticsDashboard.js';
import { render as renderSettings } from './Gym-Shark/pages/settings.js';

const app = document.getElementById('app');

export function initRouter() {
  page('/', () => renderHome(app));
  page('/planner', () => renderPlanner(app));
  page('/planner/:id', (ctx) => renderPlanner(app, ctx.params.id));
  page('/workout/:id', (ctx) => renderWorkout(app, ctx.params.id));
  page('/summary/:id', (ctx) => renderSummary(app, ctx.params.id));
  page('/analytics', () => renderAnalytics(app));
  page('/settings', () => renderSettings(app));
  
  page.start();
}

export function navigate(path) {
  page(path);
}
