# AI Stock Predictor Dashboard

Premium AI-powered NSE & NSE Bank market dashboard built with React + Recharts + Tailwind CSS.

---

## Tech Stack

| Layer       | Library/Tool         | Version   |
|-------------|----------------------|-----------|
| UI          | React                | ^18.2.0   |
| Charts      | Recharts             | ^2.10.3   |
| Icons       | Lucide React         | ^0.383.0  |
| Styles      | Tailwind CSS         | ^3.4.1    |
| Build Tool  | Vite                 | ^5.0.12   |
| CSS Utils   | clsx                 | ^2.1.0    |
| PostCSS     | Autoprefixer         | ^10.4.17  |

---

## Folder Structure

```
ai-stock-dashboard/
│
├── index.html                  # HTML entry point
├── vite.config.js              # Vite configuration
├── tailwind.config.js          # Tailwind theme config
├── postcss.config.js           # PostCSS config
├── package.json                # Dependencies & scripts
│
└── src/
    ├── main.jsx                # React app entry
    ├── App.jsx                 # Root layout & state
    ├── index.css               # Global styles + animations
    │
    ├── components/
    │   ├── Sidebar.jsx         # Left navigation sidebar
    │   ├── TopBar.jsx          # Top header bar with index selector
    │   ├── MainChart.jsx       # Interactive Recharts price chart
    │   ├── AnalyticsCards.jsx  # 6-card analytics grid
    │   ├── RightPanel.jsx      # Gainers, losers, heatmap, ticker
    │   └── BottomTicker.jsx    # Scrolling bottom market ticker
    │
    ├── hooks/
    │   └── useMarketData.js    # Live price simulation + time hooks
    │
    ├── data/
    │   └── marketData.js       # Market constants, mock data, generators
    │
    └── utils/
        └── format.js           # Number formatting utilities
```

---

## How to Run

### Prerequisites
- Node.js >= 18.x  (check: `node -v`)
- npm >= 9.x       (check: `npm -v`)

### 1. Install dependencies

```bash
cd ai-stock-dashboard
npm install
```

### 2. Start development server

```bash
npm run dev
```

Opens automatically at: **http://localhost:3000**

### 3. Build for production

```bash
npm run build
```

Output goes to `dist/` folder.

### 4. Preview production build

```bash
npm run preview
```

---

## Features

### Dashboard
- NIFTY 50 and NIFTY BANK index switching
- Live price simulation (auto-updates every 6s)
- Toggle live/paused mode from the top bar

### Chart
- Line and Area chart types
- Time filters: 1D / 1W / 1M / 1Y
- Yellow dashed AI forecast line
- Custom tooltip on hover

### Analytics Cards
- Current Price
- AI Signal (Bullish / Bearish) with confidence bar
- Volume with progress bar
- RSI with needle indicator
- Moving Averages (MA20, MA50, MA200)
- Day Range + 52-week range

### Right Panel
- Top 5 Gainers
- Top 5 Losers
- AI Prediction Heatmap (12 stocks)
- Animated scrolling ticker

### Bottom Ticker
- Full market ticker scrolling continuously

---

## Customization

### Add Real API Data
Replace `generatePriceSeries()` in `src/data/marketData.js` with a real API call:

```js
// Example: NSE India API or Alpha Vantage
const response = await fetch('YOUR_API_URL')
const json = await response.json()
```

### Change Update Interval
In `src/hooks/useMarketData.js`, change:
```js
intervalRef.current = setInterval(tick, 6000) // ms
```

### Add More Indices
In `src/data/marketData.js`, add to the `INDICES` object and update the `<select>` options in `TopBar.jsx`.

---

## Browser Support

Chrome 90+, Firefox 88+, Safari 14+, Edge 90+

---

## License
MIT
