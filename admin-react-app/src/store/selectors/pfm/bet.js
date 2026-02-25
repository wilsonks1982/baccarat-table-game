import { createSelector } from 'reselect';
const defaultValue = {};
export const selectBets = state => state.bets || defaultValue;
export const currentBetsSelector = createSelector(selectBets, bets => bets.current || defaultValue);
export const lastBetsSelector = createSelector(selectBets, bets => bets.last || defaultValue);
export const betsHistorySelector = createSelector(selectBets, bets => bets.history || defaultValue);