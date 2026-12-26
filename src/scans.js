// Compare scanner sequences per order. Wall clocks drift across devices.
export function applyScan(orders, event) {
  const {orderId, sequence, status} = event;
  if (!orderId || !status) throw new TypeError('Missing order or status');
  if (!Number.isSafeInteger(sequence) || sequence < 0) return 'undecided';
  const previous = orders.get(orderId);
  if (previous && previous.sequence >= sequence) return 'ignored';
  orders.set(orderId, {sequence, status});
  return 'accepted';
}
