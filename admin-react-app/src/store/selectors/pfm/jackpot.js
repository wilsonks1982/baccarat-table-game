import { createSelector } from 'reselect';
import { prop, propSatisfies, compose, not, isNil, propOr, divide, flip, pathOr, ifElse, always } from 'ramda';
import { getSymbolByCurrencyCode } from '../../../utils';
export const jackpotSelector = state => state.jackpot;
export const shouldShowJackpotSelector = createSelector(jackpotSelector, propSatisfies(compose(not, isNil), 'id'));
export const tickerValueSelector = createSelector(jackpotSelector, prop('tickerValue'));
export const jackpotIdSelector = createSelector(jackpotSelector, prop('id'));
export const jackpotFrequencySelector = createSelector(jackpotSelector, compose(flip(divide)(1000), propOr(2000, 'frequency')));
export const jackpotSeedSelector = createSelector(jackpotSelector, prop('seed'));
export const jackpotBetValueSelector = createSelector(jackpotSelector, prop('betValue'));
export const jackpotPlacedSelector = createSelector(jackpotSelector, propOr(false, 'betPlaced'));
const jackpotCurrencySymbolSelector = createSelector(ifElse(compose(propOr(false, 'showCurrencySymbol'), pathOr({}, ['config', 'format'])), compose(getSymbolByCurrencyCode, pathOr('$', ['user', 'currency'])), always('')), getSymbolByCurrencyCode);
export const jackpotTickerPropsSelector = createSelector(jackpotCurrencySymbolSelector, tickerValueSelector, jackpotFrequencySelector, (currencySymbol, value, frequency) => ({
  currencySymbol,
  value,
  duration: frequency,
  useEasing: false,
  separator: '',
  decimals: 2,
  decimal: '.'
}));
export const jackpotWinnerSelector = createSelector(jackpotSelector, propOr({}, 'winner'));