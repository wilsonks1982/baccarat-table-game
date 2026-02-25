import { THIRTY_TWO_CARDS_BET_TYPES } from '@ezugi/constants';
const {
  EIGHT,
  NINE,
  TEN,
  ELEVEN
} = THIRTY_TWO_CARDS_BET_TYPES;

function partition(bets) {
  return types => types.reduce((acc, b) => {
    b in bets && acc.push([bets[b].label, bets[b].bet, bets[b].win]);
    return acc;
  }, []);
}

export function getBetList(bets) {
  return [[EIGHT, NINE, TEN, ELEVEN], []].map(partition(bets));
}