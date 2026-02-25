import { createSelector, } from 'reselect';
import { prop, } from 'ramda';

const statisticsSelector = prop('statistics');

export const statisticsDataSelector = createSelector(
  statisticsSelector,
  (stats) => stats.poolData
);
