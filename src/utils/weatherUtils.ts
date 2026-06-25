/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { SmartRecommendation, WeatherData } from '../types';

export interface WeatherCondition {
  label: string;
  icon: string;
  bgGradient: string;
  textColor: string;
  cardBg: string;
}

export const WEATHER_CONDITIONS: Record<number, WeatherCondition> = {
  0: {
    label: 'Clear Sky',
    icon: 'Sun',
    bgGradient: 'from-amber-400 via-orange-400 to-amber-600',
    textColor: 'text-amber-800',
    cardBg: 'bg-amber-50 border-amber-200',
  },
  1: {
    label: 'Mainly Clear',
    icon: 'CloudSun',
    bgGradient: 'from-blue-400 via-amber-300 to-blue-500',
    textColor: 'text-blue-900',
    cardBg: 'bg-blue-50/70 border-blue-200/50',
  },
  2: {
    label: 'Partly Cloudy',
    icon: 'CloudSun',
    bgGradient: 'from-blue-400 to-slate-400',
    textColor: 'text-slate-800',
    cardBg: 'bg-slate-50 border-slate-200',
  },
  3: {
    label: 'Overcast',
    icon: 'Cloud',
    bgGradient: 'from-slate-400 to-slate-600',
    textColor: 'text-slate-900',
    cardBg: 'bg-slate-100 border-slate-300',
  },
  45: {
    label: 'Foggy',
    icon: 'CloudFog',
    bgGradient: 'from-zinc-300 to-slate-500',
    textColor: 'text-zinc-800',
    cardBg: 'bg-zinc-50 border-zinc-200',
  },
  48: {
    label: 'Depositing Rime Fog',
    icon: 'CloudFog',
    bgGradient: 'from-zinc-400 to-slate-600',
    textColor: 'text-zinc-900',
    cardBg: 'bg-zinc-100 border-zinc-300',
  },
  51: {
    label: 'Light Drizzle',
    icon: 'CloudDrizzle',
    bgGradient: 'from-teal-300 to-blue-500',
    textColor: 'text-teal-900',
    cardBg: 'bg-teal-50/50 border-teal-200/50',
  },
  53: {
    label: 'Moderate Drizzle',
    icon: 'CloudDrizzle',
    bgGradient: 'from-teal-400 to-blue-600',
    textColor: 'text-teal-950',
    cardBg: 'bg-teal-50 border-teal-200',
  },
  55: {
    label: 'Dense Drizzle',
    icon: 'CloudDrizzle',
    bgGradient: 'from-teal-500 to-blue-700',
    textColor: 'text-teal-950',
    cardBg: 'bg-teal-100 border-teal-300',
  },
  56: {
    label: 'Light Freezing Drizzle',
    icon: 'CloudSnow',
    bgGradient: 'from-cyan-300 to-blue-500',
    textColor: 'text-cyan-900',
    cardBg: 'bg-cyan-50/50 border-cyan-200/50',
  },
  57: {
    label: 'Dense Freezing Drizzle',
    icon: 'CloudSnow',
    bgGradient: 'from-cyan-400 to-blue-600',
    textColor: 'text-cyan-950',
    cardBg: 'bg-cyan-50 border-cyan-200',
  },
  61: {
    label: 'Slight Rain',
    icon: 'CloudRain',
    bgGradient: 'from-blue-400 to-indigo-600',
    textColor: 'text-indigo-900',
    cardBg: 'bg-indigo-50/50 border-indigo-200/50',
  },
  63: {
    label: 'Moderate Rain',
    icon: 'CloudRain',
    bgGradient: 'from-blue-500 to-indigo-700',
    textColor: 'text-indigo-950',
    cardBg: 'bg-indigo-50 border-indigo-200',
  },
  65: {
    label: 'Heavy Rain',
    icon: 'CloudRain',
    bgGradient: 'from-blue-600 via-indigo-700 to-slate-800',
    textColor: 'text-indigo-950',
    cardBg: 'bg-indigo-100 border-indigo-300',
  },
  66: {
    label: 'Light Freezing Rain',
    icon: 'CloudSnow',
    bgGradient: 'from-blue-300 to-slate-600',
    textColor: 'text-slate-900',
    cardBg: 'bg-slate-50 border-slate-200',
  },
  67: {
    label: 'Heavy Freezing Rain',
    icon: 'CloudSnow',
    bgGradient: 'from-blue-400 via-indigo-600 to-slate-900',
    textColor: 'text-slate-950',
    cardBg: 'bg-slate-100 border-slate-300',
  },
  71: {
    label: 'Slight Snowfall',
    icon: 'Snowflake',
    bgGradient: 'from-sky-300 via-cyan-200 to-blue-400',
    textColor: 'text-sky-900',
    cardBg: 'bg-sky-50/50 border-sky-200/50',
  },
  73: {
    label: 'Moderate Snowfall',
    icon: 'Snowflake',
    bgGradient: 'from-sky-400 via-cyan-300 to-blue-500',
    textColor: 'text-sky-950',
    cardBg: 'bg-sky-50 border-sky-200',
  },
  75: {
    label: 'Heavy Snowfall',
    icon: 'Snowflake',
    bgGradient: 'from-sky-500 via-cyan-400 to-blue-600',
    textColor: 'text-sky-950',
    cardBg: 'bg-sky-100 border-sky-300',
  },
  77: {
    label: 'Snow Grains',
    icon: 'Snowflake',
    bgGradient: 'from-sky-300 to-indigo-400',
    textColor: 'text-indigo-900',
    cardBg: 'bg-indigo-50/50 border-indigo-200/50',
  },
  80: {
    label: 'Slight Rain Showers',
    icon: 'CloudRain',
    bgGradient: 'from-sky-400 via-indigo-500 to-sky-600',
    textColor: 'text-indigo-900',
    cardBg: 'bg-indigo-50/50 border-indigo-200/50',
  },
  81: {
    label: 'Moderate Rain Showers',
    icon: 'CloudRain',
    bgGradient: 'from-sky-500 via-indigo-600 to-sky-700',
    textColor: 'text-indigo-950',
    cardBg: 'bg-indigo-50 border-indigo-200',
  },
  82: {
    label: 'Violent Rain Showers',
    icon: 'CloudRain',
    bgGradient: 'from-indigo-600 via-purple-700 to-slate-900',
    textColor: 'text-indigo-950',
    cardBg: 'bg-indigo-100 border-indigo-300',
  },
  85: {
    label: 'Slight Snow Showers',
    icon: 'CloudSnow',
    bgGradient: 'from-cyan-300 via-blue-300 to-slate-500',
    textColor: 'text-blue-900',
    cardBg: 'bg-blue-50/50 border-blue-200/50',
  },
  86: {
    label: 'Heavy Snow Showers',
    icon: 'CloudSnow',
    bgGradient: 'from-cyan-400 via-blue-400 to-slate-600',
    textColor: 'text-blue-950',
    cardBg: 'bg-blue-100 border-blue-300',
  },
  95: {
    label: 'Thunderstorm',
    icon: 'CloudLightning',
    bgGradient: 'from-yellow-500 via-slate-700 to-slate-900',
    textColor: 'text-yellow-950',
    cardBg: 'bg-yellow-50 border-yellow-200',
  },
  96: {
    label: 'Thunderstorm with Hail',
    icon: 'CloudLightning',
    bgGradient: 'from-yellow-500 via-zinc-600 to-slate-900',
    textColor: 'text-yellow-950',
    cardBg: 'bg-yellow-100 border-yellow-300',
  },
  99: {
    label: 'Severe Thunderstorm with Hail',
    icon: 'CloudLightning',
    bgGradient: 'from-red-500 via-slate-800 to-slate-950',
    textColor: 'text-red-950',
    cardBg: 'bg-red-50 border-red-300',
  },
};

export function getConditionDetails(code: number): WeatherCondition {
  return (
    WEATHER_CONDITIONS[code] || {
      label: 'Unknown Conditions',
      icon: 'Cloud',
      bgGradient: 'from-slate-400 to-slate-600',
      textColor: 'text-slate-800',
      cardBg: 'bg-slate-50 border-slate-200',
    }
  );
}

export function generateSmartRecommendations(weather: WeatherData): SmartRecommendation[] {
  const recommendations: SmartRecommendation[] = [];
  const current = weather.current;
  const daily = weather.daily;

  const temp = current.temperature_2m;
  const isRainy = [51, 53, 55, 56, 57, 61, 63, 65, 66, 67, 80, 81, 82, 95, 96, 99].includes(current.weather_code);
  const isSnowy = [71, 73, 75, 77, 85, 86].includes(current.weather_code);
  const isThunderstorm = [95, 96, 99].includes(current.weather_code);
  const wind = current.wind_speed_10m;
  const humidity = current.relative_humidity_2m;
  const uvMax = daily.uv_index_max?.[0] || 0;

  // 1. CLOTHING RECOMMENDATIONS
  if (temp < 0) {
    recommendations.push({
      id: 'clothing-1',
      category: 'clothing',
      title: 'Freezing Weather Attire',
      description: 'Extremely cold conditions. Wear multiple thermal layers, a heavy winter coat, gloves, a warm hat, and windproof boots.',
      level: 'danger',
    });
  } else if (temp < 12) {
    recommendations.push({
      id: 'clothing-2',
      category: 'clothing',
      title: 'Cold Weather Layers',
      description: 'Chilly conditions. A jacket or coat is necessary. Layering with a warm sweater underneath is highly recommended.',
      level: 'info',
    });
  } else if (temp >= 12 && temp < 21) {
    recommendations.push({
      id: 'clothing-3',
      category: 'clothing',
      title: 'Mild Weather Layers',
      description: 'Comfortable but brisk. A light jacket, fleece, or trench coat over lightweight apparel will be perfect.',
      level: 'success',
    });
  } else if (temp >= 21 && temp < 30) {
    recommendations.push({
      id: 'clothing-4',
      category: 'clothing',
      title: 'Warm Weather Apparel',
      description: 'Warm and sunny. Wear breathable, lightweight clothing such as cotton or linen shirts and shorts.',
      level: 'success',
    });
  } else {
    recommendations.push({
      id: 'clothing-5',
      category: 'clothing',
      title: 'Extreme Heat Protection',
      description: 'Very hot conditions! Keep attire loose-fitting, light-colored, and highly breathable to assist with cooling.',
      level: 'warning',
    });
  }

  // 2. OUTDOOR ACTIVITY RECOMMENDATIONS
  if (isThunderstorm) {
    recommendations.push({
      id: 'activity-1',
      category: 'activity',
      title: 'Thunderstorm Hazard',
      description: 'Stay indoors! Avoid all outdoor activities. Lightning, high winds, and heavy rainfall present substantial hazards.',
      level: 'danger',
    });
  } else if (isRainy && current.precipitation > 2) {
    recommendations.push({
      id: 'activity-2',
      category: 'activity',
      title: 'Indoor Activities Preferred',
      description: 'Rainy conditions outside. Great day to schedule museum visits, indoor shopping, dining, or movies.',
      level: 'info',
    });
  } else if (isSnowy) {
    recommendations.push({
      id: 'activity-3',
      category: 'activity',
      title: 'Winter Recreation',
      description: 'Active snowfall. Perfect for winter hobbies like building snowmen, skiing, or indoor cozy gatherings.',
      level: 'info',
    });
  } else if (temp > 35) {
    recommendations.push({
      id: 'activity-4',
      category: 'activity',
      title: 'Postpone Strenuous Activities',
      description: 'Intense heat can lead to heat exhaustion. Postpone vigorous workouts or heavy manual labor to early morning or late evening.',
      level: 'warning',
    });
  } else if (wind > 35) {
    recommendations.push({
      id: 'activity-5',
      category: 'activity',
      title: 'High Wind Caution',
      description: 'Strong gusts can affect cycling, jogging, or balance. Outdoor picnics are not recommended.',
      level: 'warning',
    });
  } else {
    recommendations.push({
      id: 'activity-6',
      category: 'activity',
      title: 'Great Day for Outdoors',
      description: 'Conditions are highly pleasant for walking, running, hiking, photography, or dining outdoors.',
      level: 'success',
    });
  }

  // 3. TRAVEL / COMMUTE ADVICE
  if (isThunderstorm || current.weather_code === 82 || current.weather_code === 99) {
    recommendations.push({
      id: 'travel-1',
      category: 'travel',
      title: 'Expect Transit Delays',
      description: 'Heavy storms may cause localized flooding, low visibility, and electrical disruptions. Check transport statuses before traveling.',
      level: 'danger',
    });
  } else if (isRainy) {
    recommendations.push({
      id: 'travel-2',
      category: 'travel',
      title: 'Slippery Roads',
      description: 'Rain can make streets hazardous. Reduce vehicle speed, increase follow distances, and carry a compact umbrella with you.',
      level: 'warning',
    });
  } else if (isSnowy) {
    recommendations.push({
      id: 'travel-3',
      category: 'travel',
      title: 'Hazardous Road Conditions',
      description: 'Icy roads and snow accumulation. Ensure snow tires are mounted, use traction controls, or opt for public rail systems.',
      level: 'danger',
    });
  } else if (current.weather_code === 45 || current.weather_code === 48) {
    recommendations.push({
      id: 'travel-4',
      category: 'travel',
      title: 'Extremely Low Visibility',
      description: 'Heavy fog. Drive slowly with low beams on, use fog lights, and remain alert for pedestrian signals.',
      level: 'warning',
    });
  } else {
    recommendations.push({
      id: 'travel-5',
      category: 'travel',
      title: 'Smooth Travel Operations',
      description: 'No major weather-related hazards expected. Perfect conditions for flights, highway drives, and public transit.',
      level: 'success',
    });
  }

  // 4. HEALTH & SUN PROTECTION
  if (uvMax > 7) {
    recommendations.push({
      id: 'health-1',
      category: 'health',
      title: 'Very High UV Exposure',
      description: 'UV Index is extremely high. Apply broad-spectrum SPF 30+ sunscreen, wear a wide-brimmed sun hat, and seek shade between 11 AM - 3 PM.',
      level: 'warning',
    });
  } else if (uvMax > 3) {
    recommendations.push({
      id: 'health-2',
      category: 'health',
      title: 'Moderate UV Shielding',
      description: 'Moderate sun exposure. Sunscreen and sunglasses are advised if spending more than 20 minutes outdoors.',
      level: 'info',
    });
  }

  if (temp > 32) {
    recommendations.push({
      id: 'health-3',
      category: 'health',
      title: 'Stay Fully Hydrated',
      description: 'High heat triggers fluid loss. Drink plenty of water (at least 2.5-3L) and consume electrolytes to avoid heat cramps.',
      level: 'warning',
    });
  }

  if (humidity < 30 && temp < 10) {
    recommendations.push({
      id: 'health-4',
      category: 'health',
      title: 'Dry Air Sensitivity',
      description: 'Very dry and cold environment. Apply moisturizing lip balms and skin creams to prevent skin cracking or irritation.',
      level: 'info',
    });
  }

  return recommendations;
}

// Recent search helpers
const RECENT_SEARCHES_KEY = 'weather_intelligence_recent_searches';

export function getRecentSearches(): { name: string; lat: number; lon: number; country: string }[] {
  try {
    const data = localStorage.getItem(RECENT_SEARCHES_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

export function saveRecentSearch(city: { name: string; lat: number; lon: number; country: string }) {
  try {
    const list = getRecentSearches();
    // Filter duplicates
    const filtered = list.filter((item) => !(item.name.toLowerCase() === city.name.toLowerCase() && item.country.toLowerCase() === city.country.toLowerCase()));
    const newList = [city, ...filtered].slice(0, 6); // Max 6 recents
    localStorage.setItem(RECENT_SEARCHES_KEY, JSON.stringify(newList));
  } catch (e) {
    console.error('Failed to save to history', e);
  }
}
