const API = 'http://localhost:8000';

async function fetchJSON(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error('Request failed: ' + res.status);
  return res.json();
}

function playerCard(p) {
  return `<div class="card">
    <h3>${p.name}</h3>
    <p>Sport: ${p.sport}</p>
    <p>Team: ${p.team || '-'}</p>
    <p>Position: ${p.position || '-'}</p>
  </div>`;
}

function matchCard(m) {
  const d = new Date(m.date).toLocaleString();
  return `<div class="card">
    <h3>${m.sport} vs ${m.opponent || '-'}</h3>
    <p>${d}</p>
    <p>Player: ${m.player?.name || '-'}</p>
    <p>KPIs: goals ${m.kpis.goals}, assists ${m.kpis.assists}, passes ${m.kpis.passes}, tackles ${m.kpis.tackles}</p>
  </div>`;
}

let chart;
async function load() {
  const players = await fetchJSON(API + '/api/players');
  document.getElementById('players').innerHTML = players.map(playerCard).join('');

  const sel = document.getElementById('playerSelect');
  sel.innerHTML = players.map(p => `<option value="${p._id}">${p.name} (${p.sport})</option>`).join('');
  sel.addEventListener('change', () => updateStats(sel.value));
  if (players[0]) updateStats(players[0]._id);

  const matches = await fetchJSON(API + '/api/matches');
  document.getElementById('matches').innerHTML = matches.map(matchCard).join('');
}

async function updateStats(playerId) {
  const stats = await fetchJSON(API + '/api/players/' + playerId + '/stats');

  const ctx = document.getElementById('kpiChart').getContext('2d');
  const data = {
    labels: ['Goals', 'Assists', 'Passes', 'Tackles', 'Avg Speed', 'Avg Accuracy', 'Avg Stamina'],
    datasets: [{ label: 'KPIs', data: [
      stats.goals, stats.assists, stats.passes, stats.tackles, stats.avgSpeed, stats.avgAccuracy, stats.avgStamina
    ] }]
  };

  if (chart) chart.destroy();
  chart = new Chart(ctx, { type: 'bar', data });
}

load().catch(e => console.error(e));
