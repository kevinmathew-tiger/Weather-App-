/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { SmartRecommendation, RecommendationCategory } from '../types';
import { Shirt, Activity, Compass, ShieldAlert, Sparkles, AlertCircle, CheckCircle, Info } from 'lucide-react';

interface WeatherRecommendationsProps {
  recommendations: SmartRecommendation[];
}

export default function WeatherRecommendations({ recommendations }: WeatherRecommendationsProps) {
  const [activeCategory, setActiveCategory] = useState<RecommendationCategory | 'all'>('all');

  const categories = [
    { key: 'all', label: 'All Smart Alerts', icon: Sparkles },
    { key: 'clothing', label: 'Clothing & Attire', icon: Shirt },
    { key: 'activity', label: 'Outdoor Viability', icon: Activity },
    { key: 'travel', label: 'Transit & Travel', icon: Compass },
    { key: 'health', label: 'Health & UV Safety', icon: ShieldAlert },
  ] as const;

  const filteredRecs = activeCategory === 'all'
    ? recommendations
    : recommendations.filter((r) => r.category === activeCategory);

  const getLevelStyles = (level: string) => {
    switch (level) {
      case 'danger':
        return {
          bg: 'bg-red-50 border-red-200 text-red-800',
          badge: 'bg-red-100 text-red-700',
          icon: AlertCircle,
        };
      case 'warning':
        return {
          bg: 'bg-amber-50 border-amber-200 text-amber-800',
          badge: 'bg-amber-100 text-amber-700',
          icon: AlertCircle,
        };
      case 'success':
        return {
          bg: 'bg-emerald-50 border-emerald-200 text-emerald-800',
          badge: 'bg-emerald-100 text-emerald-700',
          icon: CheckCircle,
        };
      case 'info':
      default:
        return {
          bg: 'bg-blue-50 border-blue-200 text-blue-800',
          badge: 'bg-blue-100 text-blue-700',
          icon: Info,
        };
    }
  };

  const getCategoryIcon = (cat: string) => {
    switch (cat) {
      case 'clothing':
        return Shirt;
      case 'activity':
        return Activity;
      case 'travel':
        return Compass;
      case 'health':
      default:
        return ShieldAlert;
    }
  };

  return (
    <div id="smart-recommendations-panel" className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm space-y-6">
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 border-b border-slate-200 pb-4">
        <div>
          <h3 className="text-xl font-extrabold text-slate-800 tracking-tight flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-blue-600 fill-blue-50 animate-pulse" />
            <span>Weather Intelligence Engine</span>
          </h3>
          <p className="text-xs text-slate-400 mt-0.5">Custom planning recommendations computed from real-time indicators</p>
        </div>

        {/* Categories filters */}
        <div className="flex flex-wrap gap-1.5">
          {categories.map((cat) => {
            const Icon = cat.icon;
            const isSelected = activeCategory === cat.key;
            return (
              <button
                key={cat.key}
                id={`filter-rec-${cat.key}`}
                onClick={() => setActiveCategory(cat.key)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-slate-900 text-white shadow-xs'
                    : 'bg-slate-100 hover:bg-slate-200 text-slate-600'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {filteredRecs.length === 0 ? (
        <div id="no-recs-placeholder" className="py-8 text-center text-slate-400 text-sm">
          No advisories or recommendations active for this category.
        </div>
      ) : (
        <div id="recommendations-grid" className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredRecs.map((rec) => {
            const styles = getLevelStyles(rec.level);
            const StatusIcon = styles.icon;
            const CategoryIcon = getCategoryIcon(rec.category);

            return (
              <div
                key={rec.id}
                id={`rec-item-${rec.id}`}
                className={`flex gap-4 p-5 rounded-xl border transition-all duration-200 ${styles.bg}`}
              >
                <div className="flex flex-col items-center">
                  <div className={`p-3 rounded-xl bg-white border border-slate-200 shadow-xs`}>
                    <CategoryIcon className="h-5 w-5 text-slate-700" />
                  </div>
                </div>

                <div className="flex-1 space-y-1.5">
                  <div className="flex items-start justify-between gap-2">
                    <h4 className="font-bold text-slate-800 text-sm md:text-base leading-snug">
                      {rec.title}
                    </h4>
                    <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${styles.badge} flex items-center gap-1 shrink-0`}>
                      <StatusIcon className="h-3 w-3" />
                      <span>{rec.level}</span>
                    </span>
                  </div>
                  <p className="text-xs md:text-sm text-slate-600 leading-relaxed">
                    {rec.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
