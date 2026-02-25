export const COLOR = {
  RED: 'RED',
  BLACK: 'BLACK',
  GREEN: 'GREEN'
};
export const NUMBERS = {
  RED: [101, 103, 105, 107, 109, 112, 114, 116, 118, 119, 121, 123, 125, 127, 130, 132, 134, 136],
  BLACK: [102, 104, 106, 108, 110, 111, 113, 115, 117, 120, 122, 124, 126, 128, 129, 131, 133, 135],
  GREEN: [100, 137]
};
export const getColorByIndex = index => {
  const idx = index < 100 ? 100 + index : index;
  if (NUMBERS.RED.includes(idx)) return COLOR.RED;
  if (NUMBERS.BLACK.includes(idx)) return COLOR.BLACK;
  if (NUMBERS.GREEN.includes(idx)) return COLOR.GREEN;
  return null;
};