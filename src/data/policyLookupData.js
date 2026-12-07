// Mock policy records for the public "Track Your Policy" lookup tool.
// In a real app this would come from a backend API.
const policyDatabase = [
  {
    id: 'POL-100234',
    holderName: 'Demo Customer',
    type: 'Health Insurance',
    status: 'Active',
    monthlyPremium: 1250,
    monthsPaid: 15,
    sumInsured: 500000,
    claimedAmount: 45000,
    renewalDate: '12 Jan 2027',
  },
  {
    id: 'POL-100587',
    holderName: 'Demo Customer',
    type: 'Car Insurance',
    status: 'Active',
    monthlyPremium: 850,
    monthsPaid: 10,
    sumInsured: 300000,
    claimedAmount: 0,
    renewalDate: '03 Sep 2026',
  },
  {
    id: 'POL-100912',
    holderName: 'Demo Customer',
    type: 'Life Insurance',
    status: 'Active',
    monthlyPremium: 2400,
    monthsPaid: 22,
    sumInsured: 2000000,
    claimedAmount: 0,
    renewalDate: '28 Feb 2027',
  },
  {
    id: 'POL-200145',
    holderName: 'Priya Ramesh',
    type: 'Bike Insurance',
    status: 'Active',
    monthlyPremium: 320,
    monthsPaid: 8,
    sumInsured: 80000,
    claimedAmount: 12000,
    renewalDate: '15 Nov 2026',
  },
  {
    id: 'POL-200378',
    holderName: 'Arun Kannan',
    type: 'Home Insurance',
    status: 'Active',
    monthlyPremium: 900,
    monthsPaid: 6,
    sumInsured: 1500000,
    claimedAmount: 0,
    renewalDate: '01 Dec 2026',
  },
  {
    id: 'POL-200556',
    holderName: 'Meena Suresh',
    type: 'Travel Insurance',
    status: 'Expired',
    monthlyPremium: 500,
    monthsPaid: 3,
    sumInsured: 100000,
    claimedAmount: 100000,
    renewalDate: '20 Mar 2026',
  },
];

export function findPolicy(policyNumber) {
  const normalized = policyNumber.trim().toUpperCase();
  return policyDatabase.find((p) => p.id.toUpperCase() === normalized) || null;
}

export default policyDatabase;
