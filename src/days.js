export const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

export const dayIndex = (day) => {
  const i = DAYS.indexOf(day);
  if (i === -1) throw new Error(`unknown day: ${day}`);
  return i;
};
