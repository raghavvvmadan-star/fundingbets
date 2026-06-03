// Simulated demo data shared by pages
window.Demo = {
  applicants: [
    { name: "A. Kumar", bets: 1320, clv: 0.8, roi: 2.9, status: "Review" },
    { name: "S. Iyer", bets: 540, clv: 0.4, roi: 1.1, status: "Review" },
    { name: "R. Verma", bets: 2140, clv: 1.4, roi: 3.6, status: "Preferred" }
  ],
  allocations: [
    { bettor: "R. Verma", bankroll: 750000, limits: "0.5%/bet, 8% daily loss", state: "Active" },
    { bettor: "A. Kumar", bankroll: 300000, limits: "0.35%/bet, 6% daily loss", state: "Scaled" }
  ],
  bets: [
    { time: "12:05", league: "NBA", market: "Player Pts O/U", selection: "Over 24.5", odds: 1.91, stake: 2200, status: "Settled W" },
    { time: "12:12", league: "NBA", market: "Assists O/U", selection: "Under 6.5", odds: 1.95, stake: 2000, status: "Open" },
    { time: "12:30", league: "EPL", market: "Shots O/U", selection: "Over 2.5", odds: 2.05, stake: 1800, status: "Settled L" },
    { time: "12:44", league: "IPL", market: "Runs O/U", selection: "Under 28.5", odds: 1.88, stake: 2500, status: "Open" }
  ]
};
