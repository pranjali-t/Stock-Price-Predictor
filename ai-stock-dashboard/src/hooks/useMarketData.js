// src/hooks/useMarketData.js
import { useState, useEffect, useCallback, useRef } from 'react'
import { INDICES } from '../data/marketData'

export function useMarketData(indexId) {
  const [data, setData] = useState(() => ({ ...INDICES[indexId] }))
  const [isLive, setIsLive] = useState(true)
  const intervalRef = useRef(null)

  const tick = useCallback(() => {
    setData(prev => {
      const volatility = prev.id === 'nse' ? 10 : 20
      const trend = prev.aiSignal === 'BULLISH' ? 0.3 : -0.3
      const noise = (Math.random() - 0.5) * volatility

      const delta = trend + noise
      const newPrice = Math.round((prev.basePrice + delta) * 100) / 100
      const newChange = Math.round((newPrice - INDICES[prev.id].basePrice + prev.change) * 100) / 100
      const newPct = Math.round((newChange / INDICES[prev.id].basePrice) * 10000) / 100
      return {
        ...prev,
        basePrice: newPrice,
        change: newChange,
        changePct: newPct,
        direction: newChange >= 0 ? 'up' : 'down',
      }
    })
  }, [])

  useEffect(() => {
    setData({ ...INDICES[indexId] })
  }, [indexId])

  useEffect(() => {
    if (isLive) {
      intervalRef.current = setInterval(tick, 6000)
    } else {
      clearInterval(intervalRef.current)
    }
    return () => clearInterval(intervalRef.current)
  }, [isLive, tick])

  return { data, isLive, setIsLive }
}

export function useCurrentTime() {
  const [time, setTime] = useState('')

  useEffect(() => {
    const format = () => {
      const now = new Date()
      return now.toLocaleTimeString('en-IN', {
        hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Kolkata'
      }) + ' IST'
    }
    setTime(format())
    const id = setInterval(() => setTime(format()), 1000)
    return () => clearInterval(id)
  }, [])

  return time
}
