import test from 'node:test';
import assert from 'node:assert/strict';
import {applyScan} from '../src/scans.js';

const dispatch = {orderId:'W-8', sequence:42, status:'Dispatched'};
test('late picking and repeated events leave dispatch intact', () => {
  const orders = new Map();
  assert.equal(applyScan(orders, dispatch), 'accepted');
  for (const sequence of [41,42]) {
    assert.equal(applyScan(orders, {...dispatch, sequence, status:'Picking'}), 'ignored');
  }
  assert.deepEqual(orders.get('W-8'), {sequence:42,status:'Dispatched'});
});
test('sequence numbers belong to each order', () => {
  const orders = new Map();
  applyScan(orders, dispatch);
  assert.equal(applyScan(orders, {...dispatch,orderId:'W-9',sequence:1}), 'accepted');
});
test('ODIN-6 remains undecided for missing sequence numbers', () => {
  const orders = new Map();
  assert.equal(applyScan(orders, {...dispatch,sequence:null}), 'undecided');
  assert.equal(orders.size, 0);
});
