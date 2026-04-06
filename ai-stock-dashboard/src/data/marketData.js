// src/data/marketData.js

export const INDICES = {
  nse: {
    id: 'nse',
    label: 'NIFTY 50 (NSE)',
    shortName: 'NIFTY 50',
    basePrice: 22647.2,
    change: 183.5,
    changePct: 0.82,
    direction: 'up',
    volume: '12.4M',
    avgVolume: '10.1M',
    volumePct: 72,
    rsi: 58.4,
    aiSignal: 'BULLISH',
    aiConfidence: 78,
    ma20: 22410,
    ma50: 22185,
    ma200: 21840,
    dayLow: 22430,
    dayHigh: 22680,
    week52Low: 18838,
    week52High: 24198,
  },
  bank: {
    id: 'bank',
    label: 'NIFTY BANK (NSE)',
    shortName: 'NIFTY BANK',
    basePrice: 48312.5,
    change: -214.3,
    changePct: -0.44,
    direction: 'down',
    volume: '8.7M',
    avgVolume: '7.2M',
    volumePct: 58,
    rsi: 43.2,
    aiSignal: 'BEARISH',
    aiConfidence: 62,
    ma20: 48710,
    ma50: 47390,
    ma200: 45220,
    dayLow: 48120,
    dayHigh: 48650,
    week52Low: 42302,
    week52High: 53358,
  },
}

export const GAINERS = {
  nse: [
    { symbol: 'RELIANCE', name: 'Reliance Ind.', price: '2,941.30', change: '+2.14' },
    { symbol: 'TCS',      name: 'Tata Consult.', price: '3,872.10', change: '+1.87' },
    { symbol: 'INFOSYS',  name: 'Infosys Ltd.',  price: '1,456.85', change: '+1.53' },
    { symbol: 'HDFCBANK', name: 'HDFC Bank',     price: '1,612.40', change: '+1.22' },
    { symbol: 'ICICIBK',  name: 'ICICI Bank',    price: '1,073.60', change: '+1.18' },
  ],
  bank: [
    { symbol: 'AXISBK',   name: 'Axis Bank',     price: '1,041.20', change: '+1.14' },
    { symbol: 'FEDERALB', name: 'Federal Bank',  price: '162.45',   change: '+0.92' },
    { symbol: 'IDFCFB',   name: 'IDFC First',    price: '74.30',    change: '+0.65' },
    { symbol: 'BANDHAN',  name: 'Bandhan Bank',  price: '183.80',   change: '+0.43' },
    { symbol: 'RBLBANK',  name: 'RBL Bank',      price: '212.55',   change: '+0.31' },
  ],
}

export const LOSERS = {
  nse: [
    { symbol: 'AXISBK',   name: 'Axis Bank',     price: '1,041.20', change: '-1.45' },
    { symbol: 'KOTAK',    name: 'Kotak Mahindra', price: '1,731.00', change: '-1.12' },
    { symbol: 'INDUSIND', name: 'IndusInd Bank', price: '938.45',   change: '-0.95' },
    { symbol: 'SBIN',     name: 'State Bank',    price: '764.30',   change: '-0.82' },
    { symbol: 'PNB',      name: 'Punjab NB',     price: '102.15',   change: '-0.71' },
  ],
  bank: [
    { symbol: 'HDFCBANK', name: 'HDFC Bank',     price: '1,612.40', change: '-1.22' },
    { symbol: 'KOTAK',    name: 'Kotak Mahindra', price: '1,731.00', change: '-1.12' },
    { symbol: 'SBIN',     name: 'State Bank',    price: '764.30',   change: '-0.95' },
    { symbol: 'INDUSIND', name: 'IndusInd Bank', price: '938.45',   change: '-0.88' },
    { symbol: 'PNB',      name: 'Punjab NB',     price: '102.15',   change: '-0.62' },
  ],
}

export const HEATMAP_STOCKS = [
  { symbol: 'REL',    signal: 'bull' },
  { symbol: 'TCS',    signal: 'bull' },
  { symbol: 'INFY',   signal: 'bull' },
  { symbol: 'HCL',    signal: 'neutral' },
  { symbol: 'HDFC',   signal: 'bear' },
  { symbol: 'ICICI',  signal: 'bull' },
  { symbol: 'KOTAK',  signal: 'bear' },
  { symbol: 'AXIS',   signal: 'bear' },
  { symbol: 'WIPRO',  signal: 'bull' },
  { symbol: 'LT',     signal: 'bull' },
  { symbol: 'ITC',    signal: 'neutral' },
  { symbol: 'ONGC',   signal: 'bear' },
]

export const TICKER_ITEMS = [
  { symbol: 'NIFTY 50',   price: '22,647',  change: '+0.82%', up: true  },
  { symbol: 'NIFTY BANK', price: '48,312',  change: '-0.44%', up: false },
  { symbol: 'SENSEX',     price: '74,861',  change: '+0.71%', up: true  },
  { symbol: 'NIFTY IT',   price: '33,241',  change: '+1.12%', up: true  },
  { symbol: 'NIFTY AUTO', price: '22,108',  change: '+0.35%', up: true  },
  { symbol: 'NIFTY MET',  price: '8,724',   change: '-0.58%', up: false },
  { symbol: 'RELIANCE',   price: '2,941',   change: '+2.14%', up: true  },
  { symbol: 'TCS',        price: '3,872',   change: '+1.87%', up: true  },
  { symbol: 'HDFCBK',     price: '1,612',   change: '+1.22%', up: true  },
  { symbol: 'INFOSYS',    price: '1,456',   change: '+1.53%', up: true  },
  { symbol: 'WIPRO',      price: '486',     change: '+0.92%', up: true  },
  { symbol: 'AXISBK',     price: '1,041',   change: '-1.45%', up: false },
]

/** Generate realistic OHLC-style price series */
export function generatePriceSeries(basePrice, count, timeframe) {
  const volatility = {
    '1D': 0.0008,
    '1W': 0.0015,
    '1M': 0.003,
    '1Y': 0.007,
  }[timeframe] || 0.002

  const startMultiplier = {
    '1D': 0.997,
    '1W': 0.988,
    '1M': 0.95,
    '1Y': 0.78,
  }[timeframe] || 0.99

  const prices = []
  let p = basePrice * startMultiplier

  for (let i = 0; i < count; i++) {
    const drift = 0.0002
    const rand = (Math.random() - 0.48) * volatility
    p = p * (1 + drift + rand)
    prices.push(Math.round(p * 100) / 100)
  }
  return prices
}

/** Generate AI forecast extension */
export function generateAIForecast(lastPrice, count, signal) {
  const trend = signal === 'BULLISH' ? 0.0004 : -0.0003
  const prices = []
  let p = lastPrice
  for (let i = 0; i < count; i++) {
    p = p * (1 + trend + (Math.random() - 0.45) * 0.0008)
    prices.push(Math.round(p * 100) / 100)
  }
  return prices
}

/** Generate time labels */
export function generateLabels(count, timeframe) {
  const labels = []
  const now = new Date()
  for (let i = count - 1; i >= 0; i--) {
    const d = new Date(now)
    if (timeframe === '1D') {
      d.setMinutes(d.getMinutes() - i * 15)
      labels.push(
        d.getHours().toString().padStart(2, '0') + ':' +
        d.getMinutes().toString().padStart(2, '0')
      )
    } else if (timeframe === '1W') {
      d.setDate(d.getDate() - Math.floor(i * 0.25))
      d.setHours(9 + (i % 8))
      labels.push(d.toLocaleDateString('en-IN', { month: 'short', day: 'numeric' }))
    } else if (timeframe === '1M') {
      d.setDate(d.getDate() - i)
      labels.push(d.toLocaleDateString('en-IN', { month: 'short', day: 'numeric' }))
    } else {
      d.setDate(d.getDate() - i * 7)
      labels.push(d.toLocaleDateString('en-IN', { month: 'short', day: 'numeric' }))
    }
  }
  return labels
}

export const TIMEFRAME_CONFIG = {
  '1D': { points: 28,  aiPoints: 6 },
  '1W': { points: 42,  aiPoints: 8 },
  '1M': { points: 30,  aiPoints: 6 },
  '1Y': { points: 52,  aiPoints: 8 },
}
