export interface DayForecast {
  date: string;
  iconType: string;
  temp: string;
  condition: string;
  rainChance: string;
}

export interface WeatherResult {
  days: DayForecast[];
  source: 'live' | 'cached';
}

// Madgaon, Goa
const LATITUDE = 15.27;
const LONGITUDE = 73.96;
const TRIP_START = '2026-07-15';
const TRIP_END = '2026-07-20';
const CACHE_KEY = 'goa-weather-cache';

const API_URL =
  `https://api.open-meteo.com/v1/forecast?latitude=${LATITUDE}&longitude=${LONGITUDE}` +
  `&daily=weather_code,temperature_2m_max,precipitation_probability_max` +
  `&timezone=Asia%2FKolkata&start_date=${TRIP_START}&end_date=${TRIP_END}`;

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function formatDate(iso: string): string {
  const [, month, day] = iso.split('-').map(Number);
  return `${day} ${MONTHS[month - 1]}`;
}

// WMO weather interpretation codes → app icon types
function mapWmoCode(code: number): {iconType: string; condition: string} {
  if (code >= 95) return {iconType: 'CloudLightning', condition: 'Thunderstorms'};
  if (code === 65 || code === 82) return {iconType: 'CloudRain', condition: 'Heavy Rain'};
  if (code === 63 || code === 81) return {iconType: 'CloudRain', condition: 'Rain Showers'};
  if (code === 61 || code === 80 || (code >= 51 && code <= 57))
    return {iconType: 'CloudDrizzle', condition: 'Light Rain'};
  return {iconType: 'Cloud', condition: 'Cloudy'};
}

interface OpenMeteoDaily {
  time: string[];
  weather_code: number[];
  temperature_2m_max: number[];
  precipitation_probability_max: (number | null)[];
}

function toForecast(daily: OpenMeteoDaily): DayForecast[] {
  return daily.time.map((iso, i) => {
    const {iconType, condition} = mapWmoCode(daily.weather_code[i]);
    return {
      date: formatDate(iso),
      iconType,
      condition,
      temp: `${Math.round(daily.temperature_2m_max[i])}°`,
      rainChance: `${daily.precipitation_probability_max[i] ?? 0}%`,
    };
  });
}

export async function fetchGoaForecast(): Promise<WeatherResult | null> {
  try {
    const res = await fetch(API_URL);
    if (!res.ok) throw new Error(`open-meteo ${res.status}`);
    const json = await res.json();
    const days = toForecast(json.daily as OpenMeteoDaily);
    if (days.length === 0) throw new Error('empty forecast');
    try {
      localStorage.setItem(CACHE_KEY, JSON.stringify(days));
    } catch {
      /* storage full or unavailable — live data still usable */
    }
    return {days, source: 'live'};
  } catch {
    try {
      const cached = localStorage.getItem(CACHE_KEY);
      if (cached) return {days: JSON.parse(cached), source: 'cached'};
    } catch {
      /* fall through to null */
    }
    return null;
  }
}
