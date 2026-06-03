// Simple CSV parse and CLV/ROI simulation
const fileInput = document.getElementById('fileInput');
const simulateBtn = document.getElementById('simulateBtn');
const kpiCLV = document.getElementById('kpiCLV');
const kpiROI = document.getElementById('kpiROI');
const kpiBets = document.getElementById('kpiBets');
const riskGrade = document.getElementById('riskGrade');

function parseCSV(text) {
  const rows = text.trim().split('\n').map(r => r.split(','));
  const headers = rows.shift().map(h => h.trim());
  return rows.map(r => Object.fromEntries(r.map((c, i) => [headers[i], c.trim()])));
}

function calcMetrics(bets) {
  let n = 0, clvSum = 0, pnl = 0, stakeTotal = 0;
  let dd = 0, peak = 0, equity = 0;

  for (const b of bets) {
    const oOpen = parseFloat(b.odds_open);
    const oClose = parseFloat(b.odds_close);
    const stake = parseFloat(b.stake);
    const outcome = (b.outcome || '').toUpperCase();

    if (isFinite(oOpen) && isFinite(oClose) && isFinite(stake)) {
      // CLV approx: (implied_close - implied_open) / implied_open
      const impliedOpen = 1 / oOpen;
      const impliedClose = 1 / oClose;
      const clv = (impliedClose - impliedOpen) / impliedOpen;
      clvSum += clv;
      n += 1;

      // P&L: W/L/P
      if (outcome === 'W') pnl += stake * (oOpen - 1);
      else if (outcome === 'L') pnl -= stake;

      stakeTotal += stake;
      equity += pnl;
      if (equity > peak) peak = equity;
      const drawdown = (peak - equity);
      if (drawdown > dd) dd = drawdown;
    }
  }
  const avgCLV = n ? (clvSum / n) * 100 : 0;
  const roi = stakeTotal ? (pnl / stakeTotal) * 100 : 0;
  const risk = dd > 0.2 * (stakeTotal / (n || 1)) ? 'High' : dd > 0.1 ? 'Medium' : 'Low';

  return { avgCLV, roi, n, risk };
}

simulateBtn?.addEventListener('click', async () => {
  if (!fileInput.files[0]) {
    const demoCSV = `timestamp,league,market,selection,odds_open,odds_close,stake,outcome
2025-11-01,NBA,Player Pts O/U,Over 22.5,1.95,1.87,1000,W
2025-11-01,EPL,Shots O/U,Under 2.5,2.05,1.98,800,L
2025-11-02,IPL,Runs O/U,Over 28.5,1.90,1.84,1200,W`;
    const bets = parseCSV(demoCSV);
    const m = calcMetrics(bets);
    kpiCLV.textContent = m.avgCLV.toFixed(2) + '%';
    kpiROI.textContent = m.roi.toFixed(2) + '%';
    kpiBets.textContent = m.n;
    riskGrade.textContent = m.risk;
    return;
  }
  const text = await fileInput.files[0].text();
  const bets = parseCSV(text);
  const m = calcMetrics(bets);
  kpiCLV.textContent = m.avgCLV.toFixed(2) + '%';
  kpiROI.textContent = m.roi.toFixed(2) + '%';
  kpiBets.textContent = m.n;
  riskGrade.textContent = m.risk;
});
