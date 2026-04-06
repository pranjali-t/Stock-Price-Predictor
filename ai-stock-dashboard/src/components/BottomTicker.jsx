// src/components/BottomTicker.jsx
import React from 'react'
import { TICKER_ITEMS } from '../data/marketData'

export default function BottomTicker() {
  const doubled = [...TICKER_ITEMS, ...TICKER_ITEMS]
  return (
    <div style={{
      background: '#0D1321',
      borderTop: '1px solid #1E2D3D',
      padding: '5px 0',
      overflow: 'hidden',
      flexShrink: 0,
    }}>
      <div
        className="ticker-track"
        style={{ display: 'flex', width: 'max-content' }}
      >
        {doubled.map((item, i) => (
          <div key={i} style={{
            display: 'inline-flex', gap: 8, padding: '2px 16px',
            borderRight: '1px solid #1E2D3D', alignItems: 'center',
            whiteSpace: 'nowrap',
          }}>
            <span style={{ fontSize: 10, color: '#9CA3AF', fontWeight: 600 }}>
              {item.symbol}
            </span>
            <span style={{ fontSize: 10, color: '#6B7280' }}>
              ₹{item.price}
            </span>
            <span style={{
              fontSize: 10, fontWeight: 600,
              color: item.up ? '#22C55E' : '#EF4444',
            }}>
              {item.change}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
