export const pricingPlans = {
  EAM: {
    annualPrice: 18250,
    assets: 50,
    allowances: [
      { quantity: 10, label: "users" },
      { quantity: "3 GB", label: "of storage" },
      { quantity: 1, label: "site" },
    ],
    addOns: [
      { label: "Each additional asset", price: 365 },
      { label: "Each additional site", price: 1825 },
      { label: "Each additional 1 GB of storage", price: 1825 },
    ],
  },
  FSM: {
    annualPrice: 18250,
    assets: 50,
    allowances: [
      { quantity: 10, label: "Users" },
      { quantity: 3, label: "Customers" },
      { quantity: 5, label: "Sites" },
      { quantity: "3 GB", label: "of storage" },
    ],
    addOns: [
      { label: "Each additional asset", price: 365 },
      { label: "Each additional 1 GB of storage", price: 1825 },
    ],
  },
};
export const rupees = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", trailingZeroDisplay: "stripIfInteger" });
export const daysInYear = 365;

type AnnualAssetPlan = { annualPrice: number; assets: number };

export function dailyAssetRate(plan: AnnualAssetPlan) {
  return plan.annualPrice / (plan.assets * daysInYear);
}

export function dailyAssetPrice(plan: AnnualAssetPlan) {
  const price = dailyAssetRate(plan);
  return price < 1 ? `${(price * 100).toLocaleString("en-IN", { maximumFractionDigits: 2 })} paise` : rupees.format(price);
}
