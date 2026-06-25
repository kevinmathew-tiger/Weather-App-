/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { CurrentWeather } from '../types';
import { Droplets, Thermometer, Wind, Navigation, CloudRain } from 'lucide-react';

interface WeatherDetailsProps {
  current: CurrentWeather;
}

export default function WeatherDetails({ current }: WeatherDetailsProps) {
  const getWindDirectionLabel = (deg: number) => {
    const sectors = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'];
    const idx = Math.round(deg / 22.5) % 16;
    return sectors[idx];
  };

  const metrics = [
    {
      id: 'metric-feels-like',
      label: 'Feels Like',
      value: `${current.apparent_temperature.toFixed(1)}°C`,
      icon: Thermometer,
      color: 'text-rose-500',
      bgColor: 'bg-rose-50',
    },
    {
      id: 'metric-humidity',
      label: 'Humidity',
      value: `${current.relative_humidity_2m}%`,
      icon: Droplets,
      color: 'text-blue-500',
      bgColor: 'bg-blue-50',
    },
    {
      id: 'metric-precipitation',
      label: 'Precipitation',
      value: `${current.precipitation} mm`,
      icon: CloudRain,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
    },
    {
      id: 'metric-wind-speed',
      label: 'Wind Speed',
      value: `${current.wind_speed_10m.toFixed(1)} km/h`,
      icon: Wind,
      color: 'text-teal-600',
      bgColor: 'bg-teal-50',
    },
  ];

  return (
    <div id="weather-details-section" className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {metrics.map((metric) => {
        const IconComponent = metric.icon;
        return (
          <div
            key={metric.id}
            id={metric.id}
            className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm flex flex-col justify-between transition-all hover:shadow-md"
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-medium text-slate-500">{metric.label}</span>
              <div className={`p-2 rounded-xl ${metric.bgColor}`}>
                <IconComponent className={`h-5 w-5 ${metric.color}`} />
              </div>
            </div>
            <div>
              <p className="text-2xl font-bold text-slate-800 tracking-tight">{metric.value}</p>
              {metric.label === 'Wind Speed' && (
                <div className="flex items-center gap-1 mt-1 text-xs text-slate-400">
                  <Navigation
                    className="h-3 w-3"
                    style={{ transform: `rotate(${current.wind_direction_10m}deg)` }}
                  />
                  <span>
                    {current.wind_direction_10m}° {getWindDirectionLabel(current.wind_direction_10m)}
                  </span>
                </div>
              )}
              {metric.label === 'Humidity' && (
                <span className="text-xs text-slate-400 block mt-1">
                  {current.relative_humidity_2m > 60
                    ? 'Humid, moist air'
                    : current.relative_humidity_2m < 30
                    ? 'Dry, crisp air'
                    : 'Comfortable range'}
                </span>
              )}
              {metric.label === 'Feels Like' && (
                <span className="text-xs text-slate-400 block mt-1">
                  {Math.abs(current.apparent_temperature - current.temperature_2m) < 1.5
                    ? 'Matches physical temp'
                    : current.apparent_temperature < current.temperature_2m
                    ? 'Feels cooler due to wind'
                    : 'Feels warmer due to humidity'}
                </span>
              )}
              {metric.label === 'Precipitation' && (
                <span className="text-xs text-slate-400 block mt-1">
                  {current.precipitation > 0 ? 'Active rainfall' : 'No dry ground moisture'}
                </span>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
