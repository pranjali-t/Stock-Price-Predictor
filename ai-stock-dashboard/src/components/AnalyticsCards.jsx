// src/components/AnalyticsCards.jsx
import React from 'react'
import { fmt } from '../utils/format'

function Card({ children, style = {} }) {
  return (
    <div
      style={{
        background: '#1F2937',
        border: '1px solid #2D3748',
        borderRadius: 10,
        padding: '12px 14px',
        transition: 'border-color 0.2s',
        ...style,
      }}
      onMouseEnter={e => (e.currentTarget.style.borderColor = '#3D4F6A')}
      onMouseLeave={e => (e.currentTarget.style.borderColor = '#2D3748')}
    >
      {children}
    </div>
  )
}

function Label({ children }) {
  return (
    <div style={{
      fontSize: 10, color: '#6B7280', textTransform: 'uppercase',
      letterSpacing: 0.5, marginBottom: 6,
    }}>
      {children}
    </div>
  )
}

function Value({ children, color = '#E2E8F0', size = 18 }) {
  return (
    <div style={{ fontSize: size, fontWeight: 700, color, letterSpacing: -0.5 }}>
      {children}
    </div>
  )
}

function Sub({ children, color = '#4B5563' }) {
  return (
    <div style={{ fontSize: 10, color, marginTop: 3 }}>{children}</div>
  )
}

function ProgressBar({ pct, color = '#3B82F6' }) {
  return (
    <div style={{ height: 5, background: '#2D3748', borderRadius: 3, marginTop: 8, overflow: 'hidden' }}>
      <div
        style={{
          height: '100%', width: `${pct}%`, background: color,
          borderRadius: 3, transition: 'width 1s ease',
        }}
      />
    </div>
  )
}

export default function AnalyticsCards({ data }) {
  const bullish = data.aiSignal === 'BULLISH'
  const rsiColor = data.rsi > 70 ? '#EF4444' : data.rsi < 30 ? '#3B82F6' : '#22C55E'
  const rsiLabel = data.rsi > 70 ? 'Overbought' : data.rsi < 30 ? 'Oversold' : 'Neutral Zone'
  const rsiPct = Math.min(100, Math.max(0, data.rsi))
  const confGrad = bullish
    ? 'linear-gradient(90deg, #FACC15, #F59E0B)'
    : 'linear-gradient(90deg, #EF4444, #DC2626)'

  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
        gap: 10,
        marginBottom: 16,
      }}
    >
      {/* Current Price */}
      <Card>
        <Label>Current Price</Label>
        <Value>₹{fmt.priceInt(data.basePrice)}</Value>
        <Sub>NSE · Live Feed</Sub>
      </Card>

      {/* AI Prediction */}
      <Card style={{
        background: 'linear-gradient(135deg, #1a1f35, #1F2937)',
        borderColor: '#2D3D5A',
        boxShadow: bullish
          ? '0 0 20px rgba(250,204,21,0.06)'
          : '0 0 20px rgba(239,68,68,0.06)',
      }}>
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: 9,
          color: '#FACC15', background: 'rgba(250,204,21,0.1)',
          border: '1px solid rgba(250,204,21,0.2)', padding: '2px 8px',
          borderRadius: 20, marginBottom: 6,
        }}>
          ✦ AI Signal
        </div>
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: 5,
          padding: '4px 12px', borderRadius: 20, fontSize: 12, fontWeight: 700,
          color: bullish ? '#22C55E' : '#EF4444',
          background: bullish ? 'rgba(34,197,94,0.12)' : 'rgba(239,68,68,0.12)',
          border: `1px solid ${bullish ? 'rgba(34,197,94,0.2)' : 'rgba(239,68,68,0.2)'}`,
        }}>
          {bullish ? '▲ BULLISH' : '▼ BEARISH'}
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 6 }}>
          <Sub color="#9CA3AF">Confidence</Sub>
          <span style={{ fontSize: 13, fontWeight: 700, color: '#FACC15' }}>
            {data.aiConfidence}%
          </span>
        </div>
        <div style={{ height: 4, background: '#2D3748', borderRadius: 3, marginTop: 4, overflow: 'hidden' }}>
          <div style={{
            height: '100%', width: `${data.aiConfidence}%`,
            background: confGrad, borderRadius: 3, transition: 'width 1s ease',
          }} />
        </div>
      </Card>

      {/* Volume */}
      <Card>
        <Label>Volume</Label>
        <Value>{data.volume}</Value>
        <Sub>Avg: {data.avgVolume}</Sub>
        <ProgressBar pct={data.volumePct} color="#3B82F6" />
      </Card>

      {/* RSI */}
      <Card>
        <Label>RSI (14)</Label>
        <Value color={rsiColor}>{data.rsi.toFixed(1)}</Value>
        <Sub color={rsiColor}>{rsiLabel}</Sub>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 6 }}>
          <span style={{ fontSize: 9, color: '#EF4444' }}>30</span>
          <div style={{
            flex: 1, height: 5, borderRadius: 3,
            background: 'linear-gradient(to right, #EF4444 0%, #22C55E 50%, #EF4444 100%)',
            position: 'relative',
          }}>
            <div style={{
              position: 'absolute', top: '50%', transform: 'translate(-50%, -50%)',
              left: `${rsiPct}%`,
              width: 10, height: 10, borderRadius: '50%',
              background: '#E2E8F0', border: '2px solid #0B0F1A',
              transition: 'left 1s ease',
            }} />
          </div>
          <span style={{ fontSize: 9, color: '#EF4444' }}>70</span>
        </div>
      </Card>

      {/* Moving Averages */}
      <Card>
        <Label>Moving Averages</Label>
        <div style={{ display: 'flex', gap: 5, flexWrap: 'wrap', marginTop: 4 }}>
          {[
            { label: 'MA20', val: data.ma20, color: '#3B82F6' },
            { label: 'MA50', val: data.ma50, color: '#FACC15' },
            { label: 'MA200', val: data.ma200, color: '#A78BFA' },
          ].map(ma => (
            <div key={ma.label} style={{
              fontSize: 10, padding: '3px 8px', borderRadius: 5, fontWeight: 600,
              color: ma.color, background: `${ma.color}18`,
              border: `1px solid ${ma.color}30`,
            }}>
              <span style={{ opacity: 0.7, fontSize: 9 }}>{ma.label} </span>
              {fmt.priceInt(ma.val)}
            </div>
          ))}
        </div>
        <Sub style={{ marginTop: 6 }}>
          {fmt.priceInt(data.basePrice) > data.ma20
            ? '↑ Above all MAs — bullish structure'
            : '↓ Below MA20 — watch support'}
        </Sub>
      </Card>

      {/* Day Range */}
      <Card>
        <Label>Day Range</Label>
        <div style={{ fontSize: 13, fontWeight: 700, color: '#E2E8F0', letterSpacing: -0.3 }}>
          {fmt.priceInt(data.dayLow)} – {fmt.priceInt(data.dayHigh)}
        </div>
        <Sub>52W: {fmt.priceInt(data.week52Low)} – {fmt.priceInt(data.week52High)}</Sub>
        <div style={{ position: 'relative', marginTop: 8 }}>
          <div style={{ height: 4, background: '#2D3748', borderRadius: 3, overflow: 'hidden' }}>
            <div style={{
              height: '100%',
              background: 'linear-gradient(90deg, #22C55E, #FACC15)',
              borderRadius: 3,
              width: `${Math.round(
                ((data.basePrice - data.dayLow) / (data.dayHigh - data.dayLow)) * 100
              )}%`,
              transition: 'width 1s ease',
            }} />
          </div>
        </div>
      </Card>
    </div>
  )
}
