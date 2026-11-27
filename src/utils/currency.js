const currencyFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
})

/**
 * Formats a numeric price into a localized USD string.
 */
export function formatPrice(amount) {
  return currencyFormatter.format(amount)
}
