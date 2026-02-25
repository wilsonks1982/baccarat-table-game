import { LUCKY_7_BET_TYPES } from '@ezugi/constants';
const {
  SEVEN_UP,
  SEVEN,
  SEVEN_DOWN,
  RED,
  BLACK,
  ODD,
  EVEN
} = LUCKY_7_BET_TYPES;

function partition(bets) {
  return types => types.reduce((acc, b) => {
    b in bets && acc.push([bets[b].label, bets[b].bet, bets[b].win]);
    return acc;
  }, []);
}

export function getBetList(bets) {
  return [[SEVEN_UP, SEVEN, SEVEN_DOWN], [RED, BLACK, ODD, EVEN]].map(partition(bets));
}