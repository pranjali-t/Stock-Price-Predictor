// src/components/MainChart.jsx
import React, { useState, useMemo } from 'react'
import {
  ResponsiveContainer, ComposedChart, Line, Area, XAxis, YAxis,
  CartesianGrid, Tooltip, ReferenceLine,
} from 'recharts'
import {
  generatePriceSeries, generateAIForecast, generateLabels, TIMEFRAME_CONFIG,
} from '../data/marketData'
import { fmt } from '../utils/format'

const TIMEFRAMES = ['1D', '1W', '1M', '1Y']

const CustomTooltip = ({ active, payload, label, bullish }) => {
  if (!active || !payload || payload.length === 0) return null
  const actual = payload.find(p => p.dataKey === 'price')
  const ai = payload.find(p => p.dataKey === 'ai')
  const val = actual?.value ?? ai?.value
  if (val == null) return null

  return (
    <div
      style={{
        background: '#1F2937',
        border: '1px solid #3D4F6A',
        borderRadius: 8,
        padding: '8px 12px',
        fontSize: 11,
        boxShadow: '0 4px 20px rgba(0,0,0,0.5)',
      }}
    >
      <div style={{ color: '#6B7280', marginBottom: 4, fontSize: 10 }}>{label}</div>
      <div style={{ fontWeight: 700, fontSize: 14, color: bullish ? '#22C55E' : '#EF4444' }}>
        ₹ {fmt.price(val)}
      </div>
      {ai?.value && (
        <div style={{ color: '#FACC15', fontSize: 10, marginTop: 2 }}>
          ✦ AI Forecast
        </div>
      )}
    </div>
  )
}

export default function MainChart({ data }) {
  const [timeframe, setTimeframe] = useState('1W')
  const [chartType, setChartType] = useState('line')
  const bullish = data.aiSignal === 'BULLISH'
  const isUp = data.changePct >= 0

  const chartData = useMemo(() => {
    const { points, aiPoints } = TIMEFRAME_CONFIG[timeframe]
    const prices = generatePriceSeries(data.basePrice, points, timeframe)
    const ai = generateAIForecast(prices[prices.length - 1], aiPoints, data.aiSignal)
    const labels = generateLabels(points + aiPoints, timeframe)

    return [
      ...prices.map((p, i) => ({ label: labels[i], price: p, ai: null })),
      ...ai.map((p, i) => ({
        label: labels[points + i],
        price: i === 0 ? prices[prices.length - 1] : null,
        ai: p,
      })),
    ]
  }, [timeframe, data.basePrice, data.aiSignal])

  const priceColor = isUp ? '#22C55E' : '#EF4444'
  const gradientId = `grad-${data.id}`

  return (
    <div
      style={{
        background: '#1F2937',
        border: '1px solid #2D3748',
        borderRadius: 12,
        padding: '16px 16px 8px',
        marginBottom: 16,
      }}
    >
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 12 }}>
        <div>
          <div style={{ fontSize: 13, fontWeight: 600, color: '#9CA3AF', marginBottom: 4 }}>
            {data.shortName} — NSE
          </div>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 10 }}>
            <span style={{ fontSize: 28, fontWeight: 700, color: priceColor, letterSpacing: -1 }}>
              ₹{fmt.price(data.basePrice)}
            </span>
            <span
              style={{
                fontSize: 13, fontWeight: 600,
                color: isUp ? '#22C55E' : '#EF4444',
              }}
            >
              {isUp ? '▲' : '▼'} {Math.abs(data.changePct).toFixed(2)}%
            </span>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 8, alignItems: 'flex-end' }}>
          {/* Chart type */}
          <div style={{ display: 'flex', gap: 4 }}>
            {['line', 'area'].map(t => (
              <button
                key={t}
                onClick={() => setChartType(t)}
                style={{
                  padding: '4px 10px', borderRadius: 6, fontSize: 11, cursor: 'pointer',
                  fontFamily: 'inherit', transition: 'all 0.15s',
                  color: chartType === t ? '#3B82F6' : '#6B7280',
                  background: chartType === t ? 'rgba(59,130,246,0.1)' : 'transparent',
                  border: `1px solid ${chartType === t ? '#3B82F6' : '#2D3748'}`,
                }}
              >
                {t === 'line' ? 'Line' : 'Area'}
              </button>
            ))}
          </div>

          {/* Time filters */}
          <div style={{ display: 'flex', gap: 4 }}>
            {TIMEFRAMES.map(tf => (
              <button
                key={tf}
                onClick={() => setTimeframe(tf)}
                style={{
                  padding: '4px 10px', borderRadius: 6, fontSize: 11, cursor: 'pointer',
                  fontFamily: 'inherit', transition: 'all 0.15s',
                  color: timeframe === tf ? '#0B0F1A' : '#6B7280',
                  background: timeframe === tf ? '#FACC15' : 'transparent',
                  border: `1px solid ${timeframe === tf ? '#FACC15' : 'transparent'}`,
                  fontWeight: timeframe === tf ? 700 : 400,
                }}
              >
                {tf}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Legend */}
      <div style={{ display: 'flex', gap: 16, marginBottom: 8, fontSize: 10 }}>
        <span style={{ display: 'flex', alignItems: 'center', gap: 5, color: '#6B7280' }}>
          <span style={{ width: 20, height: 2, background: priceColor, display: 'inline-block', borderRadius: 1 }} />
          {data.shortName}
        </span>
        <span style={{ display: 'flex', alignItems: 'center', gap: 5, color: '#6B7280' }}>
          <span style={{
            width: 20, height: 2,
            background: 'repeating-linear-gradient(to right, #FACC15 0, #FACC15 4px, transparent 4px, transparent 8px)',
            display: 'inline-block',
          }} />
          AI Forecast
        </span>
      </div>

      {/* Chart */}
      <div style={{ height: 220 }}>
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={chartData} margin={{ top: 4, right: 4, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={priceColor} stopOpacity={0.25} />
                <stop offset="100%" stopColor={priceColor} stopOpacity={0} />
              </linearGradient>
              <linearGradient id="aiGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#FACC15" stopOpacity={0.12} />
                <stop offset="100%" stopColor="#FACC15" stopOpacity={0} />
              </linearGradient>
            </defs>

            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />

            <XAxis
              dataKey="label"
              tick={{ fill: '#4B5563', fontSize: 9 }}
              axisLine={false}
              tickLine={false}
              interval="preserveStartEnd"
            />
            <YAxis
              tick={{ fill: '#4B5563', fontSize: 9 }}
              axisLine={false}
              tickLine={false}
              width={56}
              tickFormatter={v => '₹' + (v >= 1000 ? (v / 1000).toFixed(0) + 'K' : v)}
              domain={['auto', 'auto']}
            />

            <Tooltip content={<CustomTooltip bullish={bullish} />} />

            {chartType === 'area' ? (
              <Area
                type="monotone"
                dataKey="price"
                stroke={priceColor}
                strokeWidth={2}
                fill={`url(#${gradientId})`}
                dot={false}
                activeDot={{ r: 4, fill: priceColor, strokeWidth: 0 }}
                connectNulls={false}
              />
            ) : (
              <Line
                type="monotone"
                dataKey="price"
                stroke={priceColor}
                strokeWidth={2}
                dot={false}
                activeDot={{ r: 4, fill: priceColor, strokeWidth: 0 }}
                connectNulls={false}
              />
            )}

            <Line
              type="monotone"
              dataKey="ai"
              stroke="#FACC15"
              strokeWidth={2}
              strokeDasharray="6 4"
              dot={false}
              activeDot={{ r: 4, fill: '#FACC15', strokeWidth: 0 }}
              connectNulls={false}
            />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
