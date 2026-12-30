import test from 'node:test';
import assert from 'node:assert/strict';
import { shortRest } from '../src/rest.js';

const slot = (day, start, end) => ({ day, start, end, label: 'x', people: ['Asha'] });

test('flags a late followed by an early', () => {
  const [warning] = shortRest([slot('Tue', '07:00', '15:00'), slot('Mon', '14:00', '22:00')]);
  assert.equal(warning.rest, 9);
  assert.equal(warning.day, 'Tue');
});

test('a normal gap is fine', () => {
  assert.deepEqual(shortRest([slot('Mon', '07:00', '15:00'), slot('Tue', '07:00', '15:00')]), []);
});
