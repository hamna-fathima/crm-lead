export const initialDashboardData = {
  stats: {
    totalLeads: 1250,
    activeDeals: 136,
    closedDeals: 136,
    monthlyRevenue: 45000,
  },

  conversion: [
    { label: "Contact", value: 70 },
    { label: "Qualified Lead", value: 55 },
    { label: "Proposal Sent", value: 40 },
    { label: "Negotiation", value: 30 },
    { label: "Closed Won", value: 20 },
    { label: "Closed Lost", value: 10 },
  ],

  sales: {
    monthly: [
      4020, 1800, 300, 700, 8500, 5300,
      450, 7100, 1200, 600, 7050, 9100,
    ],
    yearly: [5200, 6100, 7200, 6800, 7500],
  },

  team: [
    { name: "Ethan Harper", active: 25, closed: 10, revenue: 12000, trend: "+3.4%" },
    { name: "Olivia Bennett", active: 30, closed: 15, revenue: 15000, trend: "-0.1%" },
    { name: "Liam Carter", active: 22, closed: 12, revenue: 10000, trend: "+3.4%" },
    { name: "Sophia Evans", active: 28, closed: 14, revenue: 14000, trend: "-0.1%" },
  ],
};
