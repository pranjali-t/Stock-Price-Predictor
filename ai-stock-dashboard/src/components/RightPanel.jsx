// src/components/RightPanel.jsx
import React, { useMemo } from 'react'
import { GAINERS, LOSERS, HEATMAP_STOCKS, TICKER_ITEMS } from '../data/marketData'

function SectionHead({ children }) {
  return (
    <div style={{
      padding: '10px 14px 8px',
      borderBottom: '1px solid #1E2D3D',
      fontSize: 10, fontWeight: 600,
      color: '#6B7280', letterSpacing: 0.5,
      textTransform: 'uppercase',
    }}>
      {children}
    </div>
  )
}

function MoverItem({ item, up }) {
  const abbr = item.symbol.slice(0, 3)
  return (
    <div
      style={{
        display: 'flex', alignItems: 'center', padding: '7px 14px',
        borderBottom: '1px solid #161E2E', gap: 10, transition: 'background 0.15s',
        cursor: 'default',
      }}
      onMouseEnter={e => (e.currentTarget.style.background = 'rgba(255,255,255,0.02)')}
      onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
    >
      <div style={{
        width: 26, height: 26, borderRadius: 6, flexShrink: 0,
        background: up ? 'rgba(34,197,94,0.1)' : 'rgba(239,68,68,0.1)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: 8, fontWeight: 700, color: up ? '#22C55E' : '#EF4444',
      }}>
        {abbr}
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{
          fontSize: 11, fontWeight: 600, color: '#D1D5DB',
          overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
        }}>
          {item.symbol}
        </div>
        <div style={{ fontSize: 9, color: '#4B5563' }}>₹{item.price}</div>
      </div>
      <div style={{
        fontSize: 11, fontWeight: 600, padding: '2px 6px', borderRadius: 5,
        minWidth: 48, textAlign: 'right',
        color: up ? '#22C55E' : '#EF4444',
        background: up ? 'rgba(34,197,94,0.1)' : 'rgba(239,68,68,0.1)',
      }}>
        {up ? '▲' : '▼'} {item.change.replace(/[+-]/, '')}%
      </div>
    </div>
  )
}

const SIGNAL_CONFIG = {
  bull:    { color: '#22C55E', bg: 'rgba(34,197,94,0.15)',   border: 'rgba(34,197,94,0.25)',  icon: '▲' },
  bear:    { color: '#EF4444', bg: 'rgba(239,68,68,0.15)',   border: 'rgba(239,68,68,0.25)',  icon: '▼' },
  neutral: { color: '#FACC15', bg: 'rgba(250,204,21,0.12)', border: 'rgba(250,204,21,0.2)', icon: '–' },
}

function HeatmapCell({ symbol, signal }) {
  const cfg = SIGNAL_CONFIG[signal]
  return (
    <div style={{
      background: cfg.bg,
      border: `1px solid ${cfg.border}`,
      borderRadius: 5, padding: '6px 4px', textAlign: 'center',
      cursor: 'pointer', transition: 'opacity 0.15s',
    }}
      onMouseEnter={e => (e.currentTarget.style.opacity = '0.7')}
      onMouseLeave={e => (e.currentTarget.style.opacity = '1')}
    >
      <div style={{ fontSize: 9, fontWeight: 700, color: cfg.color }}>{symbol}</div>
      <div style={{ fontSize: 8, color: cfg.color + '99', marginTop: 1 }}>{cfg.icon}</div>
    </div>
  )
}

function TickerBar() {
  const doubled = [...TICKER_ITEMS, ...TICKER_ITEMS]
  return (
    <div style={{ overflow: 'hidden', borderTop: '1px solid #1E2D3D', padding: '6px 0' }}>
      <div className="ticker-track" style={{ display: 'flex', width: 'max-content' }}>
        {doubled.map((item, i) => (
          <div key={i} style={{
            display: 'inline-flex', gap: 5, padding: '2px 12px',
            borderRight: '1px solid #1E2D3D', fontSize: 9,
            alignItems: 'center', whiteSpace: 'nowrap',
          }}>
            <span style={{ color: '#6B7280', fontWeight: 600 }}>{item.symbol}</span>
            <span style={{ color: item.up ? '#22C55E' : '#EF4444', fontWeight: 600 }}>
              {item.change}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

export default function RightPanel({ indexId }) {
  const gainers = GAINERS[indexId]
  const losers = LOSERS[indexId]

  return (
    <aside style={{
      width: 242, minWidth: 242,
      background: '#111827',
      borderLeft: '1px solid #1E2D3D',
      display: 'flex', flexDirection: 'column',
      overflow: 'hidden',
    }}>
      <SectionHead>Top Gainers · {indexId === 'nse' ? 'NSE' : 'NSE Bank'}</SectionHead>
      <div style={{ overflowY: 'auto', maxHeight: 190, flexShrink: 0 }}>
        {gainers.map(item => <MoverItem key={item.symbol} item={item} up={true} />)}
      </div>

      <SectionHead>Top Losers · {indexId === 'nse' ? 'NSE' : 'NSE Bank'}</SectionHead>
      <div style={{ overflowY: 'auto', maxHeight: 190, flexShrink: 0 }}>
        {losers.map(item => <MoverItem key={item.symbol} item={item} up={false} />)}
      </div>

      <SectionHead>AI Prediction Map</SectionHead>
      <div style={{ padding: '10px 14px', flex: 1 }}>
        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 4,
        }}>
          {HEATMAP_STOCKS.map(s => (
            <HeatmapCell key={s.symbol} symbol={s.symbol} signal={s.signal} />
          ))}
        </div>
        <div style={{ marginTop: 10, display: 'flex', gap: 10, alignItems: 'center' }}>
          {Object.entries({ Bullish: 'bull', Bearish: 'bear', Neutral: 'neutral' }).map(([label, sig]) => (
            <span key={sig} style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 9, color: '#4B5563' }}>
              <span style={{
                width: 8, height: 8, borderRadius: 2,
                background: SIGNAL_CONFIG[sig].color,
                display: 'inline-block',
              }} />
              {label}
            </span>
          ))}
        </div>
      </div>

      <TickerBar />
    </aside>
  )
}
