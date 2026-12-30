import test from 'node:test';
import assert from 'node:assert/strict';
import { assign } from '../src/assign.js';
import { readWeek } from '../src/input.js';
import { shiftHours } from '../src/hours.js';
import { printRota } from '../src/print.js';

const week = () =>
  readWeek({
    staff: [{ name: 'Asha' }, { name: 'Ben', off: ['Tue'] }],
    shifts: [
      { day: 'Tue', label: 'Early', start: '07:00', end: '15:00' },
      { day: 'Mon', label: 'Early', start: '07:00', end: '15:00' },
    ],
  });

test('shares shifts out and respects days off', () => {
  const { people, slots } = week();
  const { rota } = assign(people, slots);
  assert.deepEqual(rota.map((s) => [s.day, s.people]), [['Mon', ['Asha']], ['Tue', ['Asha']]]);
});

test('reports shifts it cannot fill', () => {
  const { gaps } = assign([], week().slots);
  assert.equal(gaps.length, 2);
});

test('overnight shifts count the hours past midnight', () => {
  assert.equal(shiftHours({ start: '22:00', end: '06:00' }), 8);
});

test('printout lists each day and the hours covered', () => {
  const { people, slots } = week();
  const text = printRota(assign(people, slots));
  assert.match(text, /^Mon\n/);
  assert.match(text, /Hours covered: 16/);
});

test('rejects an unknown day', () => {
  assert.throws(() => readWeek({ staff: [{ name: 'Asha', off: ['Funday'] }] }), /unknown day/);
});
