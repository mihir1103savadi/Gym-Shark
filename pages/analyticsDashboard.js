import * as analyticsService from '../../services/analyticsService.js';
import * as routineService from '../../services/routineService.js';
import { render as renderChart } from '../components/chartComponent.js';

export async function render(container) {
  const routines = await routineService.getRoutines();
  
  container.innerHTML = `
    <h2 style="margin-top: 0;">Performance Analytics</h2>
    
    <div class="card" style="margin-bottom: 24px;">
      <md-outlined-select id="routine-select" label="Select Routine to Analyze" style="width: 100%;">
        ${routines.map(r => `<md-select-option value="${r.id}"><div slot="headline">${r.name}</div></md-select-option>`).join('')}
      </md-outlined-select>
    </div>

    <div id="analytics-content">
      <div id="chart-container" class="card" style="display: none; min-height: 300px; padding: 24px;">
        <h3 style="margin-top: 0; margin-bottom: 16px;">Volume Over Time</h3>
        <div class="canvas-wrapper" style="position: relative; height: 300px; width: 100%;"></div>
      </div>

      <div id="kpi-container" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 16px; margin-top: 16px;">
        <!-- KPI Cards will go here -->
      </div>
      
      <p id="placeholder-text" style="text-align: center; color: var(--md-sys-color-on-surface-variant); margin-top: 48px;">
        <md-icon style="font-size: 48px; display: block; margin-bottom: 8px;">insights</md-icon>
        Select a routine to view your progress data
      </p>
    </div>
  `;

  const select = container.querySelector('#routine-select');
  const chartCard = container.querySelector('#chart-container');
  const canvasWrapper = container.querySelector('.canvas-wrapper');
  const kpiContainer = container.querySelector('#kpi-container');
  const placeholder = container.querySelector('#placeholder-text');

  select.addEventListener('change', async () => {
    const data = await analyticsService.getAnalyticsData(select.value);
    
    if (data.labels.length === 0) {
      chartCard.style.display = 'none';
      kpiContainer.innerHTML = '';
      placeholder.style.display = 'block';
      placeholder.innerHTML = 'No session data found for this routine.';
      return;
    }

    placeholder.style.display = 'none';
    chartCard.style.display = 'block';
    kpiContainer.innerHTML = '';
    canvasWrapper.innerHTML = ''; // Clear previous chart

    // Calculate KPIs
    const totalVolume = data.volumes.reduce((a, b) => a + b, 0);
    const avgVolume = Math.round(totalVolume / data.volumes.length);
    const lastVolume = data.volumes[data.volumes.length - 1];
    const prevVolume = data.volumes[data.volumes.length - 2] || lastVolume;
    const improvement = prevVolume === 0 ? 0 : Math.round(((lastVolume - prevVolume) / prevVolume) * 100);

    const kpis = [
      { label: 'Avg Volume', value: `${avgVolume} kg`, icon: 'fitness_center' },
      { label: 'Last Session', value: `${lastVolume} kg`, icon: 'history' },
      { label: 'Trend', value: `${improvement >= 0 ? '+' : ''}${improvement}%`, icon: improvement >= 0 ? 'trending_up' : 'trending_down', color: improvement >= 0 ? '#4caf50' : '#f44336' }
    ];

    kpis.forEach(kpi => {
      const card = document.createElement('div');
      card.className = 'card';
      card.style.textAlign = 'center';
      card.style.margin = '0';
      card.innerHTML = `
        <md-icon style="font-size: 32px; color: ${kpi.color || 'var(--md-sys-color-primary)'}">${kpi.icon}</md-icon>
        <div style="font-size: 0.9rem; color: var(--md-sys-color-on-surface-variant); margin-top: 8px;">${kpi.label}</div>
        <div style="font-size: 1.5rem; font-weight: bold; margin-top: 4px;">${kpi.value}</div>
      `;
      kpiContainer.appendChild(card);
    });

    renderChart(canvasWrapper, {
      type: 'line',
      data: {
        labels: data.labels,
        datasets: [{
          label: 'Volume (kg)',
          data: data.volumes,
          borderColor: '#d0bcff',
          backgroundColor: 'rgba(208, 188, 255, 0.2)',
          fill: true,
          tension: 0.4,
          pointRadius: 6,
          pointHoverRadius: 8
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false }
        },
        scales: {
          y: {
            beginAtZero: true,
            grid: { color: 'rgba(255, 255, 255, 0.1)' },
            ticks: { color: '#cac4d0' }
          },
          x: {
            grid: { display: false },
            ticks: { color: '#cac4d0' }
          }
        }
      }
    });
  });
}
