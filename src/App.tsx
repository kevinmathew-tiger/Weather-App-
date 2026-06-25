/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { GeocodingResult, WeatherData, SmartRecommendation } from './types';
import {
  getConditionDetails,
  generateSmartRecommendations,
  getRecentSearches,
  saveRecentSearch,
} from './utils/weatherUtils';
import WeatherDetails from './components/WeatherDetails';
import WeatherForecast from './components/WeatherForecast';
import WeatherRecommendations from './components/WeatherRecommendations';
import WeatherCharts from './components/WeatherCharts';
import {
  Search,
  MapPin,
  Clock,
  RotateCcw,
  AlertTriangle,
  History,
  CloudSun,
  Loader2,
  X,
  HelpCircle,
  FileCode,
  Globe,
  Sun,
  Moon,
  TrendingUp,
} from 'lucide-react';

export default function App() {
  // Navigation & Search State
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [suggestions, setSuggestions] = useState<GeocodingResult[]>([]);
  const [recentSearches, setRecentSearches] = useState<any[]>([]);
  
  // Selected City & Weather State
  const [selectedCity, setSelectedCity] = useState<GeocodingResult | null>(null);
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
  
  // App UI state
  const [selectedDayIdx, setSelectedDayIdx] = useState(0);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isHelpOpen, setIsHelpOpen] = useState(false);

  // Load history & Chennai as default city on load
  useEffect(() => {
    const recents = getRecentSearches();
    setRecentSearches(recents);

    // Initial search for Chennai
    handleCitySearch('Chennai', true);
  }, []);

  const handleCitySearch = async (query: string, autoSelectFirst = false) => {
    if (!query || query.trim().length < 2) return;
    
    setIsSearching(true);
    setErrorMsg(null);
    try {
      const response = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(
          query.trim()
        )}&count=8&language=en&format=json`
      );
      
      if (!response.ok) {
        throw new Error('Geocoding service returned an invalid response.');
      }
      
      const data = await response.json();
      
      if (!data.results || data.results.length === 0) {
        setSuggestions([]);
        setErrorMsg(
          `City "${query}" not found. Open-Meteo Geocoding was unable to locate it. Please verify spelling (e.g., "London", "Chennai") or try another region.`
        );
        setIsSearching(false);
        return;
      }

      const results: GeocodingResult[] = data.results;
      setSuggestions(results);

      if (autoSelectFirst && results.length > 0) {
        handleSelectCity(results[0]);
      }
    } catch (err: any) {
      console.error(err);
      setErrorMsg(err.message || 'An error occurred during city geocoding retrieval.');
    } finally {
      setIsSearching(false);
    }
  };

  const handleSelectCity = async (city: GeocodingResult) => {
    setSelectedCity(city);
    setSuggestions([]);
    setSearchQuery('');
    setErrorMsg(null);
    setSelectedDayIdx(0);

    // Fetch Weather Forecast
    setIsSearching(true);
    try {
      const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${city.latitude}&longitude=${city.longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,wind_speed_10m,wind_direction_10m&hourly=temperature_2m,relative_humidity_2m,precipitation_probability,weather_code&daily=weather_code,temperature_2m_max,temperature_2m_min,apparent_temperature_max,apparent_temperature_min,uv_index_max,precipitation_sum,precipitation_probability_max&timezone=auto`;
      
      const response = await fetch(weatherUrl);
      if (!response.ok) {
        throw new Error('Forecast service failed to load data.');
      }
      
      const weather: WeatherData = await response.json();
      setWeatherData(weather);
      
      // Save to search history
      saveRecentSearch({
        name: city.name,
        lat: city.latitude,
        lon: city.longitude,
        country: city.country,
      });
      setRecentSearches(getRecentSearches());
    } catch (err: any) {
      console.error(err);
      setErrorMsg(`Failed to retrieve weather intelligence for ${city.name}. Ensure you have an active network connection.`);
    } finally {
      setIsSearching(false);
    }
  };

  // Keyboard support for search submit
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleCitySearch(searchQuery);
    }
  };

  // Recommendations calculated from weather indicators
  const smartRecommendations: SmartRecommendation[] = weatherData
    ? generateSmartRecommendations(weatherData)
    : [];

  const activeCondition = weatherData
    ? getConditionDetails(weatherData.current.weather_code)
    : null;

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 font-sans antialiased pb-12 flex flex-col">
      
      {/* Header Bar */}
      <header id="app-header-bar" className="sticky top-0 z-40 bg-white border-b border-slate-200 backdrop-blur-md bg-white/90">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-3 h-3 bg-blue-600 rounded-sm shrink-0"></div>
            <div>
              <h1 className="text-lg font-bold text-slate-850 tracking-tight leading-none">
                Weather Intelligence
              </h1>
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mt-0.5">
                Stack AI Foundation • L2 Guide
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              id="help-toggle-btn"
              onClick={() => setIsHelpOpen(!isHelpOpen)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border border-slate-200 text-slate-600 hover:bg-slate-50 transition-colors cursor-pointer"
            >
              <HelpCircle className="h-4 w-4" />
              <span className="hidden sm:inline">Deployment Guide</span>
            </button>
            <div className="hidden md:flex items-center gap-1 text-[11px] font-mono text-slate-400 bg-slate-50 px-2.5 py-1 rounded-full border border-slate-200">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
              <span>L2 Assignment Ready</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        
        {/* Help Panel/Deployment Overlay */}
        {isHelpOpen && (
          <div
            id="deployment-guide-modal"
            className="bg-slate-900 text-slate-300 rounded-xl p-6 md:p-8 border border-slate-800 shadow-lg relative overflow-hidden"
          >
            {/* Visual background accents */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-900 rounded-full blur-3xl opacity-10 -mr-20 -mt-20"></div>
            
            <button
              id="close-help-btn"
              onClick={() => setIsHelpOpen(false)}
              className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white rounded-full bg-slate-850 cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="space-y-4 max-w-4xl relative z-10">
              <div className="flex items-center gap-2 text-blue-400">
                <FileCode className="h-5 w-5" />
                <span className="text-xs uppercase font-extrabold tracking-widest">Help Guide</span>
              </div>
              <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-white leading-none">
                Weather Intelligence Deployment Reference
              </h2>
              <p className="text-sm text-slate-400 leading-relaxed max-w-3xl">
                This guide describes the step-by-step verification pipeline from building inside <strong>Google AI Studio App Build</strong> to continuous deployment on <strong>Cloudflare Pages</strong>. Follow these instructions exactly for your assignment submissions.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4 border-t border-slate-800 text-xs text-slate-400">
                <div className="space-y-2">
                  <span className="font-bold text-blue-400 block text-sm">1. Sync Source to GitHub</span>
                  <p className="leading-relaxed">
                    Use Google AI Studio's direct GitHub connection to push files. Confirm that your target repository contains <code>package.json</code>, <code>src/</code>, <code>vite.config.ts</code>, and <code>README.md</code>.
                  </p>
                </div>
                <div className="space-y-2">
                  <span className="font-bold text-blue-400 block text-sm">2. Cloudflare Pages Setup</span>
                  <p className="leading-relaxed">
                    In Cloudflare, navigate to <strong>Workers & Pages</strong>, create a new Pages project, connect your GitHub repository, and select the correct production branch.
                  </p>
                </div>
                <div className="space-y-2">
                  <span className="font-bold text-blue-400 block text-sm">3. Configure Vite Build</span>
                  <p className="leading-relaxed">
                    Set <strong>Build Command</strong> to <code>npm run build</code> and <strong>Build Output Directory</strong> to <code>dist</code>. Add <code>_redirects</code> to prevent SPA routing 404 errors.
                  </p>
                </div>
              </div>

              <div className="bg-slate-850 p-4 rounded-xl border border-slate-800 flex items-start gap-3 mt-4 text-xs">
                <Globe className="h-5 w-5 text-blue-400 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <span className="font-bold text-white block">Infosec Notice</span>
                  <p className="text-slate-400 leading-relaxed">
                    "Use Cloudflare only for this assignment and not for any other activity. Using Cloudflare for any other activity constitutes Information Security (Infosec) non-compliance." Do not embed active Gemini or private secret API keys inside code screenshots.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Search & Suggestions Panel */}
        <div id="search-section" className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm space-y-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h2 className="text-lg font-bold text-slate-800 tracking-tight">Geographical Query</h2>
              <p className="text-xs text-slate-400 mt-0.5">Locate coordinates & fetch dynamic meteorological curves</p>
            </div>

            {/* Input & Action */}
            <div className="relative flex-1 max-w-md w-full">
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                  <input
                    id="city-search-input"
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder="Enter city (e.g. London, Chennai, Tokyo)..."
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-1 focus:ring-blue-100 outline-none text-sm font-medium text-slate-800 transition-all placeholder:text-slate-400"
                  />
                  {searchQuery && (
                    <button
                      id="clear-search-btn"
                      onClick={() => setSearchQuery('')}
                      className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-600 rounded-full cursor-pointer"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
                <button
                  id="search-action-btn"
                  onClick={() => handleCitySearch(searchQuery)}
                  disabled={isSearching}
                  className="bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs px-5 py-2.5 rounded-xl shadow-sm transition-colors cursor-pointer flex items-center gap-1.5 shrink-0 disabled:opacity-75"
                >
                  {isSearching ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Search className="h-3.5 w-3.5" />}
                  <span>Search</span>
                </button>
              </div>

              {/* Suggestions dropdown overlay */}
              {suggestions.length > 0 && (
                <div id="geocoding-suggestions-dropdown" className="absolute left-0 right-0 mt-2 bg-white border border-slate-200 rounded-xl shadow-lg z-50 overflow-hidden divide-y divide-slate-100 max-h-64 overflow-y-auto">
                  {suggestions.map((city) => (
                    <button
                      key={city.id}
                      id={`suggestion-city-${city.id}`}
                      onClick={() => handleSelectCity(city)}
                      className="w-full text-left px-4 py-3 hover:bg-slate-50 transition-colors flex items-center gap-3 text-xs md:text-sm font-medium text-slate-700 cursor-pointer"
                    >
                      <MapPin className="h-4 w-4 text-blue-500 shrink-0" />
                      <div className="flex-1 truncate">
                        <span className="font-bold text-slate-800">{city.name}</span>
                        {city.admin1 && <span className="text-slate-400 font-normal">, {city.admin1}</span>}
                        <span className="text-slate-400 font-normal">, {city.country}</span>
                      </div>
                      <span className="text-[10px] uppercase font-bold text-slate-400 bg-slate-100 px-1.5 py-0.5 rounded-sm">
                        {city.country_code}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Quick recents */}
          {recentSearches.length > 0 && (
            <div id="recent-searches-history" className="flex items-center flex-wrap gap-2 pt-2 border-t border-slate-100 text-xs">
              <span className="text-slate-400 font-semibold flex items-center gap-1 shrink-0 mr-1">
                <History className="h-3.5 w-3.5 text-slate-400" />
                <span>Recent Queries:</span>
              </span>
              <div className="flex flex-wrap gap-1.5">
                {recentSearches.map((city, idx) => (
                  <button
                    key={`${city.name}-${idx}`}
                    id={`recent-query-pill-${idx}`}
                    onClick={() => {
                      handleSelectCity({
                        id: idx,
                        name: city.name,
                        latitude: city.lat,
                        longitude: city.lon,
                        country: city.country,
                        country_code: '',
                      });
                    }}
                    className="flex items-center gap-1 px-3 py-1.5 rounded-full border border-slate-200 hover:border-slate-300 bg-slate-50 hover:bg-slate-100/80 text-slate-600 font-medium transition-colors cursor-pointer text-[11px]"
                  >
                    <MapPin className="h-3 w-3 text-slate-400" />
                    <span>{city.name}</span>
                    <span className="text-[9px] text-slate-400">({city.country})</span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Dynamic error visual */}
        {errorMsg && (
          <div id="error-alert-banner" className="bg-rose-50 border border-rose-200 text-rose-800 rounded-xl p-5 flex flex-col sm:flex-row items-start gap-4 shadow-sm">
            <div className="p-2.5 bg-rose-100 rounded-xl text-rose-600 shrink-0">
              <AlertTriangle className="h-6 w-6" />
            </div>
            <div className="space-y-3 flex-1">
              <div>
                <h4 className="font-extrabold text-rose-900 text-sm md:text-base tracking-tight leading-snug">
                  Meteorological Error Encountered
                </h4>
                <p className="text-xs md:text-sm text-rose-700/90 leading-relaxed mt-1">
                  {errorMsg}
                </p>
              </div>

              {/* Recovery tips */}
              <div className="text-xs text-rose-600 space-y-1 bg-white p-3 rounded-xl border border-rose-100 max-w-2xl">
                <p className="font-semibold text-rose-700">Verification Guidelines Check:</p>
                <ul className="list-disc pl-4 space-y-0.5">
                  <li>Verify the location is a valid geopolitical city name.</li>
                  <li>Verify Open-Meteo services are reachable.</li>
                  <li>Ensure your device remains connected to the Internet.</li>
                </ul>
              </div>

              <div className="flex gap-2">
                <button
                  id="retry-search-btn"
                  onClick={() => handleCitySearch('Chennai', true)}
                  className="bg-rose-600 hover:bg-rose-700 text-white font-bold text-[11px] px-4 py-2 rounded-xl transition-colors cursor-pointer"
                >
                  Reset with Chennai (Validation City)
                </button>
                <button
                  id="dismiss-error-btn"
                  onClick={() => setErrorMsg(null)}
                  className="bg-transparent hover:bg-rose-100 text-rose-800 font-semibold text-[11px] px-4 py-2 rounded-xl transition-colors cursor-pointer"
                >
                  Dismiss Alert
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Weather Intelligence Dashboard details */}
        {weatherData && selectedCity && activeCondition && (
          <div id="weather-intelligence-dashboard" className="grid grid-cols-1 gap-6">
            
            {/* Main condition & Summary banner */}
            <div
              id="current-weather-hero-panel"
              className={`rounded-xl p-6 md:p-8 border bg-gradient-to-r ${activeCondition.bgGradient} text-white shadow-sm relative overflow-hidden flex flex-col md:flex-row md:items-center md:justify-between gap-6`}
            >
              <div className="space-y-4 max-w-xl relative z-10">
                <div className="flex items-center gap-2">
                  <MapPin className="h-5 w-5 opacity-90" />
                  <span className="text-xs font-black tracking-widest uppercase opacity-90">
                    {selectedCity.admin1 ? `${selectedCity.admin1}, ` : ''}
                    {selectedCity.country}
                  </span>
                </div>

                <div>
                  <h2 className="text-4xl md:text-5xl font-black tracking-tight leading-none">
                    {selectedCity.name}
                  </h2>
                  <p className="text-sm font-semibold opacity-90 mt-1 flex items-center gap-1.5">
                    <span>Elevation: {weatherData.elevation}m</span>
                    <span>•</span>
                    <span>Timezone: {weatherData.timezone}</span>
                  </p>
                </div>

                <div className="flex items-baseline gap-3">
                  <span className="text-6xl md:text-7xl font-black tracking-tighter">
                    {weatherData.current.temperature_2m.toFixed(1)}°C
                  </span>
                  <div className="space-y-1">
                    <span className="text-sm font-bold bg-white/20 backdrop-blur-xs px-2.5 py-1 rounded-full block text-center leading-none">
                      {activeCondition.label}
                    </span>
                    <span className="text-xs opacity-80 font-medium block">
                      WMO Code {weatherData.current.weather_code}
                    </span>
                  </div>
                </div>
              </div>

              {/* Big condition indicator */}
              <div className="flex flex-col items-center md:items-end justify-center shrink-0 relative z-10 text-center md:text-right">
                <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-6 flex flex-col items-center gap-3 shadow-sm">
                  <div className="p-4 bg-white/10 rounded-full">
                    {weatherData.current.is_day === 1 ? (
                      <Sun className="h-12 w-12 text-yellow-100 animate-spin-slow" />
                    ) : (
                      <Moon className="h-12 w-12 text-indigo-100" />
                    )}
                  </div>
                  <div className="space-y-1 text-white">
                    <p className="text-xs opacity-75 font-bold uppercase tracking-wider flex items-center justify-center gap-1">
                      <Clock className="h-3.5 w-3.5" />
                      <span>Updated Live</span>
                    </p>
                    <p className="text-sm font-bold">
                      {new Date(weatherData.current.time).toLocaleTimeString('en-US', {
                        hour: 'numeric',
                        minute: '2-digit',
                        hour12: true,
                      })}
                    </p>
                    <p className="text-[10px] opacity-60">
                      Day: {weatherData.current.is_day === 1 ? 'Yes' : 'No'}
                    </p>
                  </div>
                </div>
              </div>

              {/* Background abstract art */}
              <div className="absolute inset-0 bg-radial-gradient from-transparent via-black/5 to-transparent pointer-events-none opacity-40"></div>
            </div>

            {/* Weather Metrics Details cards */}
            <WeatherDetails current={weatherData.current} />

            {/* Smart Recommendations cards */}
            <WeatherRecommendations recommendations={smartRecommendations} />

            {/* Interactive Trend Chart panel */}
            <WeatherCharts weather={weatherData} selectedDayIndex={selectedDayIdx} />

            {/* 7-Day Forecast card deck */}
            <WeatherForecast
              daily={weatherData.daily}
              selectedDayIndex={selectedDayIdx}
              onSelectDay={(idx) => setSelectedDayIdx(idx)}
            />

          </div>
        )}

        {/* Loading placeholder */}
        {isSearching && !weatherData && (
          <div id="loader-fallback-card" className="bg-white rounded-xl border border-slate-200 p-12 text-center shadow-sm flex flex-col items-center justify-center space-y-4">
            <Loader2 className="h-12 w-12 text-blue-600 animate-spin" />
            <p className="text-slate-500 font-semibold text-sm">
              Analyzing meteorological curves and mapping geocoding records...
            </p>
          </div>
        )}

      </main>

      {/* Deployment Rubric Steps in Page Footer */}
      <footer id="app-footer-steps" className="bg-white border-t border-slate-200 mt-auto py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          
          {/* Custom Info Blocks from Design HTML */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-blue-600 p-5 rounded-xl text-white flex items-center gap-4 shadow-sm">
              <div className="p-3 bg-blue-500 rounded-lg text-lg leading-none">📁</div>
              <div>
                <p className="text-[10px] font-bold opacity-80 uppercase tracking-wider">Naming Convention</p>
                <p className="text-sm font-semibold">empid_name_appbuilding_L2.zip</p>
              </div>
            </div>
            <div className="bg-white p-5 rounded-xl border border-slate-200 flex items-center gap-4 shadow-sm">
              <div className="p-3 bg-slate-100 rounded-lg text-lg leading-none">🔗</div>
              <div>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Direct Source</p>
                <p className="text-sm font-semibold text-slate-700">AI Studio → GitHub Connection</p>
              </div>
            </div>
            <div className="bg-white p-5 rounded-xl border border-slate-200 flex items-center gap-4 shadow-sm">
              <div className="p-3 bg-slate-100 rounded-lg text-lg leading-none">☁️</div>
              <div>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Cloud Target</p>
                <p className="text-sm font-semibold text-slate-700">Cloudflare Workers & Pages</p>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 pt-4 border-t border-slate-200 text-[11px] text-slate-400">
            <span>© 2026 Stack AI Foundation - Weather Intelligence App. All Rights Reserved.</span>
            <div className="flex gap-4">
              <a href="#" className="hover:text-blue-600 transition-colors">Privacy Policy</a>
              <span>•</span>
              <a href="#" className="hover:text-blue-600 transition-colors">Infosec Guidelines</a>
            </div>
          </div>
        </div>
      </footer>

    </div>
  );
}
