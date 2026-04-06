import { useLocation } from "react-router-dom";
import React, { useState } from 'react'
import Sidebar from '../components/Sidebar'
import TopBar from '../components/TopBar'
import MainChart from '../components/MainChart'
import AnalyticsCards from '../components/AnalyticsCards'
import RightPanel from '../components/RightPanel'
import BottomTicker from '../components/BottomTicker'
import { useMarketData } from '../hooks/useMarketData'

export default function Dashboard() {
  const stockMap = {
  NIFTY: "nse",
  BANKNIFTY: "banknse"};
  const location = useLocation();
  const stock = location.state?.stock || "NIFTY";
  const [indexId, setIndexId] = useState(stockMap[stock] || 'nse')
  const [activeNav, setActiveNav] = useState('Dashboard')
  const { data, isLive, setIsLive } = useMarketData(indexId)

  const handleIndexChange = (id) => {
    setIndexId(id)
  }

  return (
    <div
      className="fade-in"
      style={{
        display: 'flex',
        height: '100vh',
        background: '#0B0F1A',
        color: '#E2E8F0',
        overflow: 'hidden',
      }}
    >
      {/* Sidebar */}
      <Sidebar
        activeNav={activeNav}
        onNavChange={setActiveNav}
        indexId={indexId}
        onIndexChange={handleIndexChange}
      />

      {/* Main */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden', minWidth: 0 }}>
        <TopBar
          indexId={indexId}
          onIndexChange={handleIndexChange}
          data={data}
          isLive={isLive}
          onToggleLive={() => setIsLive(v => !v)}
        />

        <div style={{ flex: 1, display: 'flex', overflow: 'hidden' }}>
          {/* Center */}
          <main
            style={{
              flex: 1, padding: '18px', overflowY: 'auto', minWidth: 0,
            }}
          >
            <MainChart data={data} key={indexId} />
            <AnalyticsCards data={data} />
          </main>

          {/* Right Panel */}
          <RightPanel indexId={indexId} />
        </div>

        <BottomTicker />
      </div>
    </div>
  )
}
