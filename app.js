import { initRouter } from '../router.js';
import { render as renderHeader } from './components/header.js';
import { render as renderFooter } from './components/footer.js';
import * as db from '../services/db.js';
import * as notificationService from '../services/notificationService.js';

async function init() {
  // Initialize DB
  await db.initDB();

  // Register Service Worker
  if ('serviceWorker' in navigator) {
    try {
      await navigator.serviceWorker.register('/service-worker.js');
      console.log('SW registered');
    } catch (e) {
      console.log('SW registration failed', e);
    }
  }

  // Request Notification permission
  notificationService.requestPermission();

  // Render Layout
  renderHeader(document.getElementById('header-container'));
  renderFooter(document.getElementById('footer-container'));

  // Start Router
  initRouter();
}

window.addEventListener('DOMContentLoaded', init);
