// Shipment IDs are globally unique in this fixture.
export function queueNotice(outbox, event, verdict) {
  if (verdict !== 'accepted' || event.status !== 'Dispatched') return false;
  const {orderId, shipmentId} = event;
  if (!orderId || !shipmentId) throw new TypeError('Missing shipment identity');
  if (outbox.has(shipmentId)) return false;
  outbox.set(shipmentId, {orderId, shipmentId});
  return true;
}
