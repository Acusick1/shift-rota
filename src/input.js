import { dayIndex } from './days.js';

const TIME = /^([01]\d|2[0-3]):[0-5]\d$/;

export const readWeek = ({ staff = [], shifts = [] }) => {
  const names = new Set();
  const people = staff.map((s) => {
    if (!s.name) throw new Error('every person needs a name');
    if (names.has(s.name)) throw new Error(`duplicate name: ${s.name}`);
    names.add(s.name);
    const off = s.off ?? [];
    off.forEach(dayIndex);
    return { name: s.name, off, max: s.max ?? 5 };
  });

  const slots = shifts.map((s) => {
    dayIndex(s.day);
    if (!TIME.test(s.start) || !TIME.test(s.end)) {
      throw new Error(`bad time on ${s.day} ${s.label}`);
    }
    return { day: s.day, label: s.label, start: s.start, end: s.end, need: s.need ?? 1 };
  });

  return { people, slots };
};
