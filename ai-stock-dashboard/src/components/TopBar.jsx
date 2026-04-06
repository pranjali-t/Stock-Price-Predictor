// src/components/TopBar.jsx
import React from 'react'
import { INDICES } from '../data/marketData'
import { fmt } from '../utils/format'
import { useCurrentTime } from '../hooks/useMarketData'

export default function TopBar({ indexId, onIndexChange, data, isLive, onToggleLive }) {
  const time = useCurrentTime()
  const isUp = data.changePct >= 0

  return (
    <header
      style={{
        height: 56,
        background: '#111827',
        borderBottom: '1px solid #1E2D3D',
        display: 'flex',
        alignItems: 'center+',
        padding: '0 20px',
        gap: 16,
        flexShrink: 0,
        zIndex: 9,
      }}
    >
      {/* Index selector */}
      <div style={{ position: 'relative' }}>
        <select
          value={indexId}
          onChange={e => onIndexChange(e.target.value)}
          style={{
            background: '#1F2937',
            border: '1px solid #2D3748',
            color: '#E2E8F0',
            padding: '6px 32px 6px 12px',
            borderRadius: 8,
            fontSize: 12,
            cursor: 'pointer',
            fontFamily: 'inherit',
            outline: 'none',
          }}
        >
          <option value="nse">NIFTY 50 (NSE)</option>
          <option value="bank">NIFTY BANK (NSE)</option>
        </select>
        <svg
          style={{ position: 'absolute', right: 8, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }}
          width="10" height="6" viewBox="0 0 10 6"
        >
          <path d="M0 0l5 6 5-6z" fill="#6B7280" />
        </svg>
      </div>

      {/* Index value */}
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
        <span style={{ fontSize: 11, color: '#6B7280' }}>{data.shortName}</span>
        <span style={{ fontSize: 20, fontWeight: 700, color: '#E2E8F0', letterSpacing: -0.5 }}>
          {fmt.price(data.basePrice)}
        </span>
        <span
          style={{
            fontSize: 12, fontWeight: 600, padding: '2px 8px', borderRadius: 20,
            color: isUp ? '#22C55E' : '#EF4444',
            background: isUp ? 'rgba(34,197,94,0.12)' : 'rgba(239,68,68,0.12)',
          }}
        >
          {isUp ? '▲' : '▼'} {fmt.change(data.change)} ({fmt.pct(data.changePct)})
        </span>
      </div>

      {/* Right side */}
      <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 12 }}>
        {/* Live toggle */}
        <button
          onClick={onToggleLive}
          style={{
            display: 'flex', alignItems: 'center', gap: 5,
            fontSize: 10, padding: '3px 10px', borderRadius: 20,
            cursor: 'pointer', fontFamily: 'inherit', fontWeight: 600,
            color: isLive ? '#22C55E' : '#6B7280',
            background: isLive ? 'rgba(34,197,94,0.1)' : 'rgba(107,114,128,0.1)',
            border: `1px solid ${isLive ? 'rgba(34,197,94,0.25)' : 'rgba(107,114,128,0.25)'}`,
            transition: 'all 0.2s',
          }}
        >
          {isLive && (
            <span
              className="pulse-dot"
              style={{
                width: 5, height: 5, borderRadius: '50%',
                background: '#22C55E', display: 'inline-block',
              }}
            />
          )}
          {isLive ? 'LIVE' : 'PAUSED'}
        </button>

        <span style={{ fontSize: 11, color: '#4B5563' }}>{time}</span>

        {/* Avatar */}
        <div
          style={{
            width: 32, height: 32, borderRadius: '50%',
            background: 'linear-gradient(135deg, #3B82F6, #8B5CF6)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 12, fontWeight: 600, color: 'white', cursor: 'pointer',
          }}
          title="Profile"
        >
          AK
        </div>
      </div>
    </header>
  )
}
