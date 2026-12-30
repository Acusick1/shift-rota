import { DAYS } from './days.js';
import { coverHours, personHours } from './hours.js';
import { shortRest } from './rest.js';

const MAX_WEEK_HOURS = 40;

const line = (slot) =>
  `  ${slot.label.padEnd(8)} ${slot.start}-${slot.end}  ${slot.people.join(', ') || '(nobody)'}`;

export const printRota = ({ rota, gaps }, people) => {
  const out = [];

  for (const day of DAYS) {
    const today = rota.filter((s) => s.day === day);
    if (today.length === 0) continue;
    out.push(day, ...today.map(line));
  }

  out.push('', `Hours covered: ${coverHours(rota)}`);

  const totals = personHours(people, rota);
  if (totals.length > 0) {
    const width = Math.max(...totals.map((t) => t.name.length));
    out.push('', 'Hours per person:');
    out.push(
      ...totals.map((t) =>
        `  ${t.name.padEnd(width)}  ${t.hours}${t.hours > MAX_WEEK_HOURS ? `  (over ${MAX_WEEK_HOURS})` : ''}`,
      ),
    );
  }

  if (gaps.length > 0) {
    out.push('', 'Unfilled:');
    out.push(...gaps.map((g) => `  ${g.day} ${g.label}: ${g.short} short`));
  }

  const tired = shortRest(rota);
  if (tired.length > 0) {
    out.push('', 'Short rest:');
    out.push(...tired.map((t) => `  ${t.name} before ${t.day} ${t.label} (${t.rest}h)`));
  }

  return out.join('\n');
};
