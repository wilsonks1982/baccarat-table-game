import {
  compose, reduce, add, values, map, prop,
} from 'ramda';

import { MAIN_BETS, } from '../../../../constants/betTypes';

export const getTotalBet = compose(
  reduce(add, 0),
  map(prop('value')),
  values
);


export const oppositeBetTypesMap = {
  [MAIN_BETS.PLAYER]: MAIN_BETS.BANKER,
  [MAIN_BETS.BANKER]: MAIN_BETS.PLAYER,
  [MAIN_BETS.DRAGON]: MAIN_BETS.TIGER,
  [MAIN_BETS.TIGER]: MAIN_BETS.DRAGON,
  [MAIN_BETS.BOWLER]: MAIN_BETS.BATSMAN,
  [MAIN_BETS.BATSMAN]: MAIN_BETS.BOWLER,
};
