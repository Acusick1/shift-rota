const minutes = (time) => {
  const [h, m] = time.split(':').map(Number);
  return h * 60 + m;
};

// A shift that ends "before" it starts runs past midnight.
export const shiftHours = ({ start, end }) => {
  const length = minutes(end) - minutes(start);
  return (length > 0 ? length : length + 24 * 60) / 60;
};

export const coverHours = (rota) =>
  rota.reduce((sum, slot) => sum + shiftHours(slot) * slot.people.length, 0);

// Everyone on the staff list, in staff order, including those with no shifts.
export const personHours = (people, rota) => {
  const totals = new Map(people.map((p) => [p.name, 0]));
  for (const slot of rota) {
    for (const name of slot.people) totals.set(name, totals.get(name) + shiftHours(slot));
  }
  return [...totals].map(([name, hours]) => ({ name, hours: Math.round(hours * 100) / 100 }));
};
