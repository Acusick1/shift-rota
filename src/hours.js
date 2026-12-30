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

// Anyone over this many hours in the week is flagged on the printout. We warn rather than refuse.
export const LONG_WEEK_HOURS = 40;

const round = (hours) => Math.round(hours * 100) / 100;

// Everyone on the staff list, in staff order, including those with no shifts.
// The long-week check uses the rounded hours, so a float sum like 40.00000000000001 is not flagged.
export const personHours = (people, rota) => {
  const totals = new Map(people.map((p) => [p.name, 0]));
  for (const slot of rota) {
    for (const name of slot.people) totals.set(name, totals.get(name) + shiftHours(slot));
  }
  return [...totals].map(([name, raw]) => {
    const hours = round(raw);
    return { name, hours, long: hours > LONG_WEEK_HOURS };
  });
};
