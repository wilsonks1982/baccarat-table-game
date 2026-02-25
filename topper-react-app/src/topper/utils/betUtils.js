import {
  compose,
  applySpec,
  filter,
  equals,
  keys,
  allPass,
  concat,
  of,
  contains,
  range,
  modulo,
  add,
  not,
  complement,
  __,
} from 'ramda';

import { BET_COLOURS, } from '../constants/betColors';

export const COLOR = {
  RED: 'RED',
  BLACK: 'BLACK',
  GREEN: 'GREEN',
};

export const NUMBERS = {
  REGULAR_WHEEL_ORDER: [
    100,
    132,
    115,
    119,
    104,
    121,
    102,
    125,
    117,
    134,
    106,
    127,
    113,
    136,
    111,
    130,
    108,
    123,
    110,
    105,
    124,
    116,
    133,
    101,
    120,
    114,
    131,
    109,
    122,
    118,
    129,
    107,
    128,
    112,
    135,
    103,
    126,
  ],
  AMERICAN_WHEEL_ORDER: [
    100,
    128,
    109,
    126,
    130,
    111,
    107,
    120,
    132,
    117,
    105,
    122,
    134,
    115,
    103,
    124,
    136,
    113,
    101,
    137,
    127,
    110,
    125,
    129,
    112,
    108,
    119,
    131,
    118,
    106,
    121,
    133,
    116,
    104,
    123,
    135,
    114,
    102,
  ],
  RED: [ 101, 103, 105, 107, 109, 112, 114, 116, 118, 119, 121, 123, 125, 127, 130, 132, 134, 136, ],
  BLACK: [ 102, 104, 106, 108, 110, 111, 113, 115, 117, 120, 122, 124, 126, 128, 129, 131, 133, 135, ],
  GREEN: [ 100, 137, ],
};

export const extractTableBetNumber = (number) => {
  const winningNumber = number - 100;
  return winningNumber === 37 ? '00' : winningNumber;
};

export const getColorByIndex = (index) => {
  const idx = index < 100 ? 100 + index : index;
  if (NUMBERS.RED.includes(idx)) return COLOR.RED;
  if (NUMBERS.BLACK.includes(idx)) return COLOR.BLACK;
  if (NUMBERS.GREEN.includes(idx)) return COLOR.GREEN;
  return null;
};

// return color by index
export const getNumberColor = (num) => {
  const color = getColorByIndex(num < 100 ? num + 100 : num);
  switch (color) {
  case COLOR.BLACK:
    return BET_COLOURS.BLACK;
  case COLOR.RED:
    return BET_COLOURS.RED;
  case COLOR.GREEN:
    return BET_COLOURS.GREEN;
  default:
    return null;
  }
};

// example : const neighbors = get_neighbour_bets(100, 2);
export const getNeighbourNumbers = ({ index, nrOfNeighbors = 1, american = false, }) => {
  const BETS = american ? NUMBERS.AMERICAN_WHEEL_ORDER : NUMBERS.REGULAR_WHEEL_ORDER;
  const middleIndex = BETS.indexOf(index);
  const numberOfBets = 2 * nrOfNeighbors + 1;
  const result = [];

  let startIndex = middleIndex - nrOfNeighbors;
  if (startIndex < 0) {
    startIndex = BETS.length + startIndex;
  }

  for (let i = 0; i < numberOfBets; i++) {
    if (startIndex === BETS.length) {
      startIndex = 0;
    }

    result.push(BETS[startIndex]);
    startIndex++;
  }
  return result;
};
