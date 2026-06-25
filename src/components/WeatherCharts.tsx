/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { WeatherData } from '../types';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  BarChart,
  Bar,
} from 'recharts';
import { TrendingUp, Percent, Droplets, Clock } from 'lucide-react';

interface WeatherChartsProps {
  weather: WeatherData;
  selectedDayIndex: number;
}

type ChartType = 'temp' | 'precipitation' | 'humidity';

export default function WeatherCharts({ weather, selectedDayIndex }: WeatherChartsProps) {
  const [chartType, setChartType] = useState<ChartType>('temp');

  const formattedChartData = useMemo(() => {
    const startIdx = selectedDayIndex * 24;
    const hourly = weather.hourly;
    const data = [];

    // Safety bounds check
    if (!hourly || !hourly.time || hourly.time.length < startIdx + 24) {
      return [];
    }

    for (let i = 0; i < 24; i++) {
      const idx = startIdx + i;
      const timeStr = hourly.time[idx];
      
      // Parse ISO string like "2026-06-25T14:00" and get hour
      let displayHour = '';
      try {
        const parts = timeStr.split('T');
        if (parts[1]) {
          const hourNum = parseInt(parts[1].split(':')[0]);
          const ampm = hourNum >= 12 ? 'PM' : 'AM';
          const hr = hourNum % 12 === 0 ? 12 : hourNum % 12;
          displayHour = `${hr} ${ampm}`;
        } else {
          displayHour = `${i}:00`;
        }
      } catch {
        displayHour = `${i}:00`;
      }

      data.push({
        hour: displayHour,
        temperature: hourly.temperature_2m[idx],
        precipitation: hourly.precipitation_probability[idx],
        humidity: hourly.relative_humidity_2m[idx],
      });
    }

    return data;
  }, [weather, selectedDayIndex]);

  const chartMeta = {
    temp: {
      label: 'Hourly Temperature',
      color: '#f43f5e', // rose-500
      fillColor: 'url(#tempGrad)',
      unit: '°C',
      icon: TrendingUp,
    },
    precipitation: {
      label: 'Rain/Precipitation Prob.',
      color: '#0284c7', // sky-600
      fillColor: 'url(#rainGrad)',
      unit: '%',
      icon: Percent,
    },
    humidity: {
      label: 'Atmospheric Humidity',
      color: '#0d9488', // teal-600
      fillColor: 'url(#humidityGrad)',
      unit: '%',
      icon: Droplets,
    },
  };

  const currentMeta = chartMeta[chartType];
  const Icon = currentMeta.icon;

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-slate-900 border border-slate-800 text-white rounded-xl p-3 shadow-md text-xs space-y-1">
          <p className="font-semibold text-slate-300 flex items-center gap-1">
            <Clock className="h-3 w-3" />
            <span>{label}</span>
          </p>
          <p className="font-bold text-sm" style={{ color: currentMeta.color }}>
            {payload[0].value.toFixed(1)}
            {currentMeta.unit}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div id="weather-charts-card" className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm space-y-6">
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
        <div>
          <h3 className="text-lg font-bold text-slate-800 tracking-tight flex items-center gap-2">
            <Icon className="h-5 w-5" style={{ color: currentMeta.color }} />
            <span>Hourly Variations Trend</span>
          </h3>
          <p className="text-xs text-slate-400 mt-0.5">
            Displaying meteorological curves for {selectedDayIndex === 0 ? 'Today' : selectedDayIndex === 1 ? 'Tomorrow' : `Day ${selectedDayIndex + 1}`}
          </p>
        </div>

        {/* Tab triggers */}
        <div className="flex gap-1.5 bg-slate-100 p-1 rounded-xl self-start sm:self-auto">
          {(['temp', 'precipitation', 'humidity'] as ChartType[]).map((type) => (
            <button
              key={type}
              id={`chart-tab-${type}`}
              onClick={() => setChartType(type)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                chartType === type
                  ? 'bg-white text-slate-800 shadow-xs'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              {type === 'temp' ? 'Temperature' : type === 'precipitation' ? 'Precipitation %' : 'Humidity'}
            </button>
          ))}
        </div>
      </div>

      {formattedChartData.length === 0 ? (
        <div id="no-chart-data-placeholder" className="h-64 flex items-center justify-center text-slate-400 text-sm">
          No trend data found.
        </div>
      ) : (
        <div id="recharts-wrapper" className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            {chartType === 'precipitation' ? (
              <BarChart data={formattedChartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="rainGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.8} />
                    <stop offset="95%" stopColor="#0284c7" stopOpacity={0.1} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis
                  dataKey="hour"
                  tick={{ fontSize: 10, fill: '#94a3b8' }}
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis
                  tick={{ fontSize: 10, fill: '#94a3b8' }}
                  tickLine={false}
                  axisLine={false}
                  domain={[0, 100]}
                />
                <Tooltip content={<CustomTooltip />} />
                <Bar
                  dataKey="precipitation"
                  fill="url(#rainGrad)"
                  radius={[4, 4, 0, 0]}
                  maxBarSize={30}
                />
              </BarChart>
            ) : (
              <AreaChart data={formattedChartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="tempGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#f43f5e" stopOpacity={0.0} />
                  </linearGradient>
                  <linearGradient id="humidityGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#14b8a6" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#14b8a6" stopOpacity={0.0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis
                  dataKey="hour"
                  tick={{ fontSize: 10, fill: '#94a3b8' }}
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis
                  tick={{ fontSize: 10, fill: '#94a3b8' }}
                  tickLine={false}
                  axisLine={false}
                  domain={chartType === 'temp' ? ['auto', 'auto'] : [0, 100]}
                />
                <Tooltip content={<CustomTooltip />} />
                <Area
                  type="monotone"
                  dataKey={chartType === 'temp' ? 'temperature' : 'humidity'}
                  stroke={currentMeta.color}
                  strokeWidth={2}
                  fill={currentMeta.fillColor}
                />
              </AreaChart>
            )}
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
}
