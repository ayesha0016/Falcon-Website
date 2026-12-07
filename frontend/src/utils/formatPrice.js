export function formatPKR(amount) {
  const num = Number(amount);
  if (!num) return 'PKR 0';
  if (num >= 10000000) {
    return `PKR ${(num / 10000000).toFixed(2).replace(/\.00$/, '')} Crore`;
  }
  if (num >= 100000) {
    return `PKR ${(num / 100000).toFixed(2).replace(/\.00$/, '')} Lakh`;
  }
  return `PKR ${num.toLocaleString()}`;
}