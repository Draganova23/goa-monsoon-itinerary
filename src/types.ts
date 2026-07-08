export interface RoutePlan {
  id: string;
  title: string;
  shortLabel?: string;
  hasLiveWeather?: boolean;
  startDate?: string; // ISO date the plan departs (drives the countdown tile)
  endDate?: string;
  dayRoutes?: RoutePlan[];
  description: string;
  mapsUrl: string;
  highlights: string[];
  duration?: string;
  distance?: string;
  estBudget?: string;
  budgetBreakdown?: { label: string; amount: string; note?: string }[];
  weatherForecast?: { date: string; iconType: string; temp: string; condition: string; rainChance: string }[];
}
