'use client';

import React, { useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';

export function RegistrationTrendsChart({ trends = [] }) {
  const { lang, bi } = useLanguage();
  const [hoveredIdx, setHoveredIdx] = useState(null);

  const safeData =
    trends.length > 0
      ? trends
      : Array.from({ length: 5 }, (_, idx) => ({
          date: `${idx}`,
          label: `Day ${idx + 1}`,
          dailyCount: 0,
          cumulativeCount: 0,
        }));

  const values = safeData.map((d) => Number(d.cumulativeCount ?? d.dailyCount ?? 0));
  const rawMax = Math.max(...values, 0);
  const niceMax = rawMax === 0 ? 10 : Math.ceil(rawMax / 5) * 5;
  const ticks = [0, 0.2, 0.4, 0.6, 0.8, 1].map((f) => Math.round(niceMax * f));

  const W = 540;
  const H = 220;
  const PAD = { top: 18, right: 16, bottom: 32, left: 42 };
  const plotW = W - PAD.left - PAD.right;
  const plotH = H - PAD.top - PAD.bottom;

  const coords = safeData.map((item, i) => {
    const x =
      safeData.length === 1
        ? PAD.left + plotW / 2
        : PAD.left + (i / (safeData.length - 1)) * plotW;
    const val = Number(item.cumulativeCount ?? item.dailyCount ?? 0);
    const y = PAD.top + plotH - (val / (niceMax || 1)) * plotH;
    return { x, y, val, item, idx: i };
  });

  const linePoints = coords.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
  const areaPath =
    coords.length > 0
      ? `M ${coords[0].x.toFixed(1)},${(PAD.top + plotH).toFixed(1)} ` +
        coords.map((p) => `L ${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ') +
        ` L ${coords[coords.length - 1].x.toFixed(1)},${(PAD.top + plotH).toFixed(1)} Z`
      : '';

  const labelStep = Math.max(1, Math.floor((coords.length - 1) / 4));
  const visibleXIndices = new Set(
    coords
      .map((_, idx) => idx)
      .filter((idx) => idx === 0 || idx === coords.length - 1 || idx % labelStep === 0)
  );

  // Highlight weekly/marker points cleanly so 30 days don't crowd markers
  const markerIndices = new Set(
    coords.length <= 12
      ? coords.map((_, idx) => idx)
      : coords.map((_, idx) => idx).filter((idx) => idx % 3 === 0 || idx === coords.length - 1)
  );

  const activePoint = hoveredIdx !== null ? coords[hoveredIdx] : null;

  return (
    <div className="bg-white rounded-xl border border-slate-200/90 shadow-sm p-4 sm:p-5 h-full flex flex-col">
      <div className="flex items-center justify-between mb-2">
        <h3 className={`text-sm sm:text-[15px] font-bold text-[#0B2C52] ${lang === 'hi' ? 'font-devanagari' : ''}`}>
          {bi('Registration Trends (Last 30 Days)', 'पंजीकरण रुझान (पिछले 30 दिन)')}
        </h3>
        {activePoint ? (
          <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
            {activePoint.item.label}: {activePoint.val.toLocaleString('en-IN')} (+{activePoint.item.dailyCount || 0})
          </span>
        ) : (
          <span className="text-[11px] font-medium text-slate-400">
            {bi('Cumulative Growth', 'कुल वृद्धि')}
          </span>
        )}
      </div>

      <div className="relative flex-1 min-h-[200px]">
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-full overflow-visible">
          <defs>
            <linearGradient id="trendAreaFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#22C55E" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#22C55E" stopOpacity="0.02" />
            </linearGradient>
          </defs>

          {ticks.map((t, i) => {
            const y = PAD.top + plotH - (t / (niceMax || 1)) * plotH;
            return (
              <g key={i}>
                <line
                  x1={PAD.left}
                  y1={y}
                  x2={W - PAD.right}
                  y2={y}
                  stroke="#E2E8F0"
                  strokeDasharray="3 3"
                  strokeWidth="1"
                  className="ff-chart-grid"
                />
                <text
                  x={PAD.left - 8}
                  y={y + 3.5}
                  textAnchor="end"
                  className="fill-slate-500 text-[10px] font-medium"
                >
                  {t.toLocaleString('en-IN')}
                </text>
              </g>
            );
          })}

          {areaPath && <path d={areaPath} fill="url(#trendAreaFill)" />}

          {linePoints && (
            <polyline
              fill="none"
              stroke="#16A34A"
              strokeWidth="2.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              points={linePoints}
            />
          )}

          {coords.map((p) => (
            <g key={p.idx}>
              {visibleXIndices.has(p.idx) && (
                <text
                  x={p.x}
                  y={H - 8}
                  textAnchor="middle"
                  className="fill-slate-500 text-[10px] font-medium"
                >
                  {p.item.label}
                </text>
              )}

              {(markerIndices.has(p.idx) || hoveredIdx === p.idx) && (
                <circle
                  cx={p.x}
                  cy={p.y}
                  r={hoveredIdx === p.idx ? 5 : 3.5}
                  fill="#16A34A"
                  stroke="#FFFFFF"
                  strokeWidth="1.5"
                  className="ff-chart-point"
                />
              )}

              <rect
                x={p.x - plotW / Math.max(coords.length * 2, 10)}
                y={PAD.top}
                width={Math.max(plotW / Math.max(coords.length, 5), 10)}
                height={plotH}
                fill="transparent"
                className="cursor-pointer"
                onMouseEnter={() => setHoveredIdx(p.idx)}
                onMouseLeave={() => setHoveredIdx(null)}
              />
            </g>
          ))}
        </svg>
      </div>
    </div>
  );
}

export function RegistrationsCategoryDonut({ breakdown = [], total = 0 }) {
  const { lang, bi } = useLanguage();
  const [activeKey, setActiveKey] = useState(null);

  const items =
    breakdown.length > 0
      ? breakdown
      : [
          { key: 'students', label: 'Students', labelHi: 'विद्यार्थी', count: 0, percentage: 0, color: '#2563EB' },
          { key: 'jobSeekers', label: 'Job Seekers', labelHi: 'रोजगार इच्छुक', count: 0, percentage: 0, color: '#F26522' },
          { key: 'women', label: 'Women', labelHi: 'महिलाएँ', count: 0, percentage: 0, color: '#EC4899' },
          { key: 'volunteers', label: 'Volunteers', labelHi: 'स्वयंसेवक', count: 0, percentage: 0, color: '#0B2C52' },
          { key: 'others', label: 'Others', labelHi: 'अन्य', count: 0, percentage: 0, color: '#16A34A' },
        ];

  const radius = 56;
  const circumference = 2 * Math.PI * radius;

  let cumulativeOffset = 0;
  const slices = items.map((item) => {
    const share = total > 0 ? item.count / total : 0;
    const len = share * circumference;
    const dashOffset = -cumulativeOffset;
    cumulativeOffset += len;
    return { ...item, len, dashOffset };
  });

  const activeSlice = activeKey ? slices.find((s) => s.key === activeKey) : null;

  return (
    <div className="bg-white rounded-xl border border-slate-200/90 shadow-sm p-4 sm:p-5 h-full flex flex-col">
      <h3 className={`text-sm sm:text-[15px] font-bold text-[#0B2C52] mb-3 ${lang === 'hi' ? 'font-devanagari' : ''}`}>
        {bi('Registrations by Category', 'श्रेणी के अनुसार पंजीकरण')}
      </h3>

      <div className="flex-1 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-5">
        <div className="relative w-40 h-40 shrink-0">
          <svg viewBox="0 0 160 160" className="w-full h-full -rotate-90">
            <circle
              cx="80"
              cy="80"
              r={radius}
              fill="none"
              stroke="#E2E8F0"
              strokeWidth="24"
              className="ff-chart-grid"
            />
            {total > 0 &&
              slices.map(
                (s) =>
                  s.len > 0 && (
                    <circle
                      key={s.key}
                      cx="80"
                      cy="80"
                      r={radius}
                      fill="none"
                      stroke={s.color}
                      strokeWidth={activeKey === s.key ? '27' : '24'}
                      strokeDasharray={`${s.len} ${circumference}`}
                      strokeDashoffset={s.dashOffset}
                      className="transition-all duration-200 cursor-pointer"
                      onMouseEnter={() => setActiveKey(s.key)}
                      onMouseLeave={() => setActiveKey(null)}
                    />
                  )
              )}
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none">
            <span className="text-xl font-black text-[#0B2C52] leading-none">
              {(activeSlice ? activeSlice.count : total).toLocaleString('en-IN')}
            </span>
            <span className={`text-[11px] font-semibold text-slate-500 mt-1 ${lang === 'hi' ? 'font-devanagari' : ''}`}>
              {activeSlice
                ? bi(activeSlice.label, activeSlice.labelHi)
                : bi('Total', 'कुल')}
            </span>
          </div>
        </div>

        <ul className="w-full space-y-2 text-xs">
          {slices.map((s) => (
            <li
              key={s.key}
              onMouseEnter={() => setActiveKey(s.key)}
              onMouseLeave={() => setActiveKey(null)}
              className={`flex items-center justify-between gap-2 px-2 py-1 rounded-md cursor-pointer transition ${
                activeKey === s.key ? 'bg-slate-100' : 'hover:bg-slate-50'
              }`}
            >
              <div className="flex items-center gap-2 min-w-0">
                <span
                  className="w-2.5 h-2.5 rounded-full shrink-0"
                  style={{ backgroundColor: s.color }}
                />
                <span className={`font-semibold text-slate-700 truncate ${lang === 'hi' ? 'font-devanagari' : ''}`}>
                  {bi(s.label, s.labelHi)}
                </span>
              </div>
              <span className="font-bold text-slate-800 whitespace-nowrap">
                ({s.percentage.toFixed(1)}%)
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
