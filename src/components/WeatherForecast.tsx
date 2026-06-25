/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { DailyForecast } from '../types';
import { getConditionDetails } from '../utils/weatherUtils';
import * as Icons from 'lucide-react';

interface WeatherForecastProps {
  daily: DailyForecast;
  selectedDayIndex: number;
  onSelectDay: (index: number) => void;
}

export default function WeatherForecast({ daily, selectedDayIndex, onSelectDay }: WeatherForecastProps) {
  const formatDate = (dateStr: string, index: number) => {
    if (index === 0) return 'Today';
    
    try {
      const parts = dateStr.split('-');
      const d = new Date(parseInt(parts[0]), parseInt(parts[1]) - 1, parseInt(parts[2]));
      
      if (index === 1) return 'Tomorrow';
      
      return d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
    } catch {
      return dateStr;
    }
  };

  // Helper to dynamically render Lucide icons
  const renderWeatherIcon = (iconName: string, className: string) => {
    const IconComponent = (Icons as any)[iconName] || Icons.Cloud;
    return <IconComponent className={className} />;
  };

  return (
    <div id="weather-forecast-container" className="space-y-4">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-bold text-slate-800 tracking-tight flex items-center gap-2">
          <Icons.Calendar className="h-5 w-5 text-blue-600" />
          <span>7-Day Meteorological Forecast</span>
        </h3>
        <span className="text-xs text-slate-400">Click a card to inspect daily trends</span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-3">
        {daily.time.map((time, idx) => {
          const code = daily.weather_code[idx];
          const condition = getConditionDetails(code);
          const maxTemp = daily.temperature_2m_max[idx];
          const minTemp = daily.temperature_2m_min[idx];
          const rainProb = daily.precipitation_probability_max?.[idx] ?? 0;
          const isSelected = selectedDayIndex === idx;

          return (
            <button
              key={time}
              id={`forecast-card-${idx}`}
              onClick={() => onSelectDay(idx)}
              className={`rounded-xl p-4 flex flex-col justify-between items-center text-center cursor-pointer border transition-all duration-200 ${
                isSelected
                  ? 'bg-blue-50/30 border-blue-500 shadow-sm ring-1 ring-blue-500/30'
                  : 'bg-white border-slate-200 hover:border-slate-300'
              }`}
            >
              <span className={`text-xs font-semibold uppercase tracking-wider ${isSelected ? 'text-blue-600' : 'text-slate-400'}`}>
                {formatDate(time, idx)}
              </span>

              <div className="my-3 flex flex-col items-center">
                <div className={`p-2.5 rounded-xl ${isSelected ? 'bg-blue-100/40' : 'bg-slate-50'} mb-1`}>
                  {renderWeatherIcon(condition.icon, `h-6 w-6 ${isSelected ? 'text-blue-600' : 'text-slate-600'}`)}
                </div>
                <span className="text-[11px] text-slate-500 font-medium leading-tight line-clamp-1">
                  {condition.label}
                </span>
              </div>

              <div className="space-y-1 w-full">
                <div className="flex justify-center items-baseline gap-1.5">
                  <span className="text-sm font-bold text-slate-800">{Math.round(maxTemp)}°</span>
                  <span className="text-xs text-slate-400 font-medium">{Math.round(minTemp)}°</span>
                </div>

                <div className="flex justify-center items-center gap-1">
                  <Icons.Droplets className="h-3 w-3 text-sky-500" />
                  <span className="text-[10px] text-sky-600 font-semibold">{rainProb}%</span>
                </div>
                
                {daily.uv_index_max && (
                  <div className="pt-1.5 border-t border-slate-100/80 mt-1 flex justify-center items-center gap-1">
                    <span className="text-[9px] text-slate-400 uppercase font-bold">UV</span>
                    <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-sm leading-none ${
                      daily.uv_index_max[idx] > 7
                        ? 'bg-red-50 text-red-600'
                        : daily.uv_index_max[idx] > 3
                        ? 'bg-amber-50 text-amber-600'
                        : 'bg-emerald-50 text-emerald-600'
                    }`}>
                      {daily.uv_index_max[idx].toFixed(0)}
                    </span>
                  </div>
                )}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
