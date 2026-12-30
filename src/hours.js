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
