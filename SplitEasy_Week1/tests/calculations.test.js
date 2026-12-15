import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateSummary } from '../src/utils/calculations.js';

const members = [{ id: 'aman', name: 'Aman' }, { id: 'riya', name: 'Riya' }, { id: 'karan', name: 'Karan' }];
const expenses = [
  { amount: 900, paidBy: 'aman', participants: ['aman', 'riya', 'karan'] },
  { amount: 300, paidBy: 'riya', participants: ['aman', 'riya', 'karan'] }
];

test('CodGen sample data calculates the expected balances', () => {
  const result = calculateSummary(members, expenses);
  assert.equal(result.total, 1200);
  assert.equal(result.equalShare, 400);
  assert.deepEqual(result.balances.map((p) => p.balance), [500, -100, -400]);
});

test('custom participants split only among selected members', () => {
  const result = calculateSummary(members, [
    { amount: 600, paidBy: 'aman', participants: ['aman', 'riya'] }
  ]);
  assert.deepEqual(result.balances.map((p) => p.balance), [300, -300, 0]);
});