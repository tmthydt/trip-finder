const usd = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0,
});

export const formatUsd = (amount: number) => usd.format(amount);

// Dates in the data are plain "YYYY-MM-DD". new Date() reads those as UTC
// midnight, so format in UTC too or western time zones show the day before.
const date = new Intl.DateTimeFormat('en-US', { dateStyle: 'long', timeZone: 'UTC' });

export const formatDate = (iso: string) => date.format(new Date(iso));

export const capitalize = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);
