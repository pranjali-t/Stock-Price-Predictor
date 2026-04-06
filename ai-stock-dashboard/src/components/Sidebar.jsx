import { Link } from "react-router-dom";
import React from 'react'
import { useNavigate } from "react-router-dom";

const NAV_ITEMS = [
  { icon: '◉', label: 'Dashboard', section: 'main' },
  { icon: '◈', label: 'NSE', section: 'main' },
  { icon: '◆', label: 'NSE Bank', section: 'main' },
  { icon: '✦', label: 'AI Predictions', section: 'intel' },
  { icon: '◱', label: 'Portfolio', section: 'intel' },
  { icon: '◎', label: 'Settings', section: 'system' },
]

export default function Sidebar({ activeNav, onNavChange, indexId, onIndexChange }) {
  const navigate = useNavigate();

  return (
    <aside
      style={{
        width: 220,
        minWidth: 220,
        background: '#111827',
        borderRight: '1px solid #1E2D3D',
        display: 'flex',
        flexDirection: 'column',
        height: '100vh',
        position: 'sticky',
        top: 0,
        overflow: 'hidden',
        zIndex: 10,
      }}
    >
      {/* Logo */}
      <div style={{ padding: '20px 18px 16px', borderBottom: '1px solid #1E2D3D' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div
            style={{
              width: 28,
              height: 28,
              borderRadius: 7,
              background: 'linear-gradient(135deg, #FACC15, #F59E0B)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 14,
              fontWeight: 700,
              color: '#0B0F1A',
            }}
          >
            AI
          </div>

          <div>
            <div style={{ fontSize: 13, fontWeight: 700, color: '#FACC15' }}>
              AI Stock Predictor
            </div>
            <div style={{ fontSize: 9, color: '#374151' }}>
              NSE · NSE Bank · AI Insights
            </div>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav style={{ padding: '12px 10px', flex: 1, overflowY: 'auto' }}>
        {['main', 'intel', 'system'].map((section, si) => (
          <div key={section}>
            {si > 0 && <div style={{ height: 4 }} />}

            <div style={{
              fontSize: 9,
              color: '#374151',
              textTransform: 'uppercase',
              padding: '8px 8px 6px',
            }}>
              {section === 'main' ? 'Main' : section === 'intel' ? 'Intelligence' : 'System'}
            </div>

            {NAV_ITEMS.filter(n => n.section === section).map(item => {
              const isActive = activeNav === item.label;

              return (
                <button
                  key={item.label}
                  onClick={() => {
                    onNavChange(item.label);

                    if (item.label === "Dashboard") navigate("/dashboard");
                    if (item.label === "NSE") onIndexChange("nse");
                    if (item.label === "NSE Bank") onIndexChange("bank");
                  }}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 10,
                    width: '100%',
                    padding: '9px 10px',
                    borderRadius: 8,
                    cursor: 'pointer',
                    fontSize: 12,
                    color: isActive ? '#FACC15' : '#6B7280',
                    background: isActive ? '#1F2937' : 'transparent',
                    border: 'none',
                    marginBottom: 2,
                  }}
                >
                  <span>{item.icon}</span>
                  {item.label}
                </button>
              )
            })}
          </div>
        ))}
      </nav>

      {/* Market Status */}
      <div style={{ padding: '14px 18px', borderTop: '1px solid #1E2D3D' }}>
        <div style={{ fontSize: 10, color: '#374151', marginBottom: 4 }}>
          Market Status
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 11, color: '#22C55E' }}>
          <span
            style={{
              width: 7,
              height: 7,
              borderRadius: '50%',
              background: '#22C55E',
              boxShadow: '0 0 6px #22C55E',
            }}
          />
          Live · NSE Open
        </div>

        <div style={{ fontSize: 10, color: '#374151', marginTop: 4 }}>
          Mon–Fri · 09:15–15:30 IST
        </div>
      </div>
    </aside>
  )
}