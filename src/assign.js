import { dayIndex } from './days.js';

const inOrder = (a, b) => dayIndex(a.day) - dayIndex(b.day) || a.start.localeCompare(b.start);

const canWork = (person, slot, worked) =>
  !person.off.includes(slot.day) &&
  worked.length < person.max &&
  !worked.some((w) => w.day === slot.day);

export const assign = (people, slots) => {
  const worked = new Map(people.map((p) => [p.name, []]));
  const gaps = [];

  const rota = [...slots].sort(inOrder).map((slot) => {
    const chosen = people
      .filter((p) => canWork(p, slot, worked.get(p.name)))
      // fewest shifts first, then by name so the result is stable
      .sort((a, b) => worked.get(a.name).length - worked.get(b.name).length || a.name.localeCompare(b.name))
      .slice(0, slot.need)
      .map((p) => p.name);

    chosen.forEach((name) => worked.get(name).push(slot));
    if (chosen.length < slot.need) gaps.push({ ...slot, short: slot.need - chosen.length });
    return { ...slot, people: chosen };
  });

  return { rota, gaps };
};
