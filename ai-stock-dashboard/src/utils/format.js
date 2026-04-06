// src/utils/format.js

export const fmt = {
  price: (n) =>
    Number(n).toLocaleString('en-IN', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }),

  priceInt: (n) =>
    Math.round(n).toLocaleString('en-IN'),

  pct: (n, showSign = true) => {
    const sign = n >= 0 ? (showSign ? '+' : '') : ''
    return `${sign}${Number(n).toFixed(2)}%`
  },

  change: (n) => {
    const sign = n >= 0 ? '+' : ''
    return `${sign}${Number(n).toFixed(2)}`
  },
}

export function clsx(...args) {
  return args.filter(Boolean).join(' ')
}
