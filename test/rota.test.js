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
  const text = printRota(assign(people, slots), people);
  assert.match(text, /^Mon\n/);
  assert.match(text, /Hours covered: 16/);
});

test('rejects an unknown day', () => {
  assert.throws(() => readWeek({ staff: [{ name: 'Asha', off: ['Funday'] }] }), /unknown day/);
});

test('printout lists each person with their hours, after the hours covered', () => {
  const { people, slots } = readWeek({
    staff: [{ name: 'Asha' }, { name: 'Ben', max: 1 }, { name: 'Cleo', off: ['Mon', 'Tue', 'Wed'] }],
    shifts: [
      { day: 'Mon', label: 'Early', start: '07:00', end: '15:00' },
      { day: 'Tue', label: 'Early', start: '07:00', end: '15:00' },
      { day: 'Wed', label: 'Short', start: '09:00', end: '12:30' },
    ],
  });
  const text = printRota(assign(people, slots), people);
  assert.match(text, /Hours covered: 19\.5\n\nHours per person:\n  Asha +11\.5\n  Ben +8\n  Cleo +0(\n|$)/);
});

test("a night shift past midnight counts in full towards the person's hours", () => {
  const { people, slots } = readWeek({
    staff: [{ name: 'Asha' }],
    shifts: [{ day: 'Fri', label: 'Night', start: '22:00', end: '06:00' }],
  });
  assert.match(printRota(assign(people, slots), people), /\n {2}Asha +8$/);
});

test('per-person hours are rounded to two decimal places', () => {
  const { people, slots } = readWeek({
    staff: [{ name: 'Asha' }],
    shifts: [{ day: 'Mon', label: 'Handover', start: '09:00', end: '09:20' }],
  });
  assert.match(printRota(assign(people, slots), people), /\n {2}Asha +0\.33$/);
});

test('anyone over 40 hours is marked in the per-person lines, but exactly 40 is not', () => {
  const weekday = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
  const { people, slots } = readWeek({
    staff: [{ name: 'Asha', off: ['Sat', 'Sun'] }, { name: 'Ben', off: weekday }],
    shifts: [
      ...weekday.map((day) => ({ day, label: 'Long', start: '08:00', end: '17:00' })),
      { day: 'Sat', label: 'Double', start: '04:00', end: '00:00' },
      { day: 'Sun', label: 'Double', start: '04:00', end: '00:00' },
    ],
  });
  const text = printRota(assign(people, slots), people);
  assert.match(text, /\n {2}Asha +45 +\(over 40\)\n/);
  assert.match(text, /\n {2}Ben +40\n/);
});

test('a week that adds up to exactly 40 hours is not marked, despite floating-point drift', () => {
  // These lengths sum to 40.00000000000001 if the hours are added as floats.
  const ends = ['17:00', '16:20', '16:40', '10:20', '08:50', '11:20', '08:30'];
  const { people, slots } = readWeek({
    staff: [{ name: 'Asha', max: 7 }],
    shifts: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, i) => ({
      day, label: 'Day', start: '07:00', end: ends[i],
    })),
  });
  assert.match(printRota(assign(people, slots), people), /\n {2}Asha +40$/);
});
