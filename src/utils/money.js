export function toCents(amount) {
  return Math.round(amount * 100)
}

export function formatUsd(cents) {
  return `$${(cents / 100).toFixed(2)}`
}
