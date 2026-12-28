import test from 'node:test';
import assert from 'node:assert/strict';
import {queueNotice} from '../src/outbox.js';

const first = {orderId:'W-8', shipmentId:'S-7', status:'Dispatched'};
test('two parcels generate two notices and replays generate none', () => {
  const box = new Map();
  assert.equal(queueNotice(box, first, 'accepted'), true);
  assert.equal(queueNotice(box, {...first,shipmentId:'S-8'}, 'accepted'), true);
  assert.equal(queueNotice(box, {...first,eventId:'retry'}, 'accepted'), false);
  assert.deepEqual([...box.keys()], ['S-7','S-8']);
});
test('stale, undecided and picking scans do not enqueue mail', () => {
  const box = new Map();
  for (const verdict of ['ignored','undecided']) queueNotice(box,first,verdict);
  queueNotice(box,{...first,status:'Picking'},'accepted');
  assert.equal(box.size,0);
});
test('missing shipment identity fails before writing', () => {
  const box = new Map();
  assert.throws(() => queueNotice(box,{...first,shipmentId:null},'accepted'),TypeError);
  assert.equal(box.size,0);
});
