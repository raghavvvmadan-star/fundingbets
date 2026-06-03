const applicantsTbody = document.querySelector('#applicantsTable tbody');
const allocationsTbody = document.querySelector('#allocationsTable tbody');

function renderApplicants() {
  applicantsTbody.innerHTML = '';
  Demo.applicants.forEach(a => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${a.name}</td>
      <td>${a.bets}</td>
      <td>${a.clv.toFixed(1)}%</td>
      <td>${a.roi.toFixed(1)}%</td>
      <td>${a.status}</td>
      <td><button class="btn primary btn-approve">Approve</button></td>`;
    applicantsTbody.appendChild(tr);
  });
}

function renderAllocations() {
  allocationsTbody.innerHTML = '';
  Demo.allocations.forEach(al => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${al.bettor}</td>
      <td>₹${al.bankroll.toLocaleString('en-IN')}</td>
      <td>${al.limits}</td>
      <td>${al.state}</td>`;
    allocationsTbody.appendChild(tr);
  });
}

renderApplicants();
renderAllocations();

applicantsTbody.addEventListener('click', (e) => {
  if (e.target.classList.contains('btn-approve')) {
    const row = e.target.closest('tr');
    const name = row.children[0].textContent;
    // Simple demo action: move to allocations with default bankroll
    Demo.allocations.push({
      bettor: name,
      bankroll: 250000,
      limits: "0.35%/bet, 6% daily loss",
      state: "Active"
    });
    renderAllocations();
    e.target.disabled = true;
    e.target.textContent = 'Approved';
  }
});
