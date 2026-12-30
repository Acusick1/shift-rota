import { dayIndex } from './days.js';

const MIN_REST_HOURS = 11;

const at = (day, time) => {
  const [h, m] = time.split(':').map(Number);
  return dayIndex(day) * 24 + h + m / 60;
};

const span = ({ day, start, end }) => {
  const from = at(day, start);
  const to = at(day, end);
  return { from, to: to > from ? to : to + 24 };
};

/**
 * Someone finishing late and starting early the next day gets flagged so the
 * manager can swap them by hand. We warn rather than refuse.
 */
export const shortRest = (rota) => {
  const byPerson = new Map();
  for (const slot of rota) {
    for (const name of slot.people) {
      byPerson.set(name, [...(byPerson.get(name) ?? []), { slot, ...span(slot) }]);
    }
  }

  const warnings = [];
  for (const [name, worked] of byPerson) {
    worked.sort((a, b) => a.from - b.from);
    for (let i = 1; i < worked.length; i++) {
      const rest = worked[i].from - worked[i - 1].to;
      if (rest < MIN_REST_HOURS) {
        warnings.push({ name, day: worked[i].slot.day, label: worked[i].slot.label, rest });
      }
    }
  }
  return warnings;
};
