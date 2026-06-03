const betsTbody = document.querySelector('#betsTable tbody');
const bankrollKpi = document.getElementById('bankrollKpi');
const pnlKpi = document.getElementById('pnlKpi');
const ddKpi = document.getElementById('ddKpi');
const pauseBtn = document.getElementById('pauseBtn');

function moneyINR(x) {
  return '₹' + x.toLocaleString('en-IN', { maximumFractionDigits: 0 });
}

function renderBets() {
  betsTbody.innerHTML = '';
  Demo.bets.forEach(b => {
    const tr = document.createElement('tr');
    tr.innerHTML = `<td>${b.time}</td><td>${b.league}</td><td>${b.market}</td><td>${b.selection}</td>
      <td>${b.odds.toFixed(2)}</td><td>${moneyINR(b.stake)}</td><td>${b.status}</td>`;
    betsTbody.appendChild(tr);
  });
}

renderBets();

pauseBtn?.addEventListener('click', () => {
  const isPaused = pauseBtn.classList.toggle('active');
  pauseBtn.textContent = isPaused ? 'Resume Trading' : 'Pause Trading';
});

bankrollKpi.textContent = moneyINR(500000);
pnlKpi.textContent = '₹+18,450';
ddKpi.textContent = '-6.4%';
