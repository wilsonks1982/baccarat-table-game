import { createSelector, } from 'reselect';
import { prop, pathOr, propOr, } from 'ramda';
import {
  DEFAULT_SCORES_CONFIG,
  DEFAULT_STATISTICS_CONFIG,
} from '../../constants/config';

const selectConfig = (state) => state.config;

export const baccaratConfigSelector = createSelector(
  selectConfig,
  (config) => config.baccarat || {}
);

/**
 * Configuration for disabling small & big sidebets
 * DVC2M-3
 */
export const disabledSmallAndBigSelector = createSelector(
  baccaratConfigSelector,
  (config) => config.disableSmallAndBig
);

export const disabledPerfectPairAndEitherPairSelector = createSelector(
  baccaratConfigSelector,
  propOr(false, 'disablePerfectPairAndEitherPair')
);

export const disabledPlayerPairAndBankerPairSelector = createSelector(
  baccaratConfigSelector,
  propOr(false, 'disablePlayerPairAndBankerPair')
);

export const scoresConfigSelector = createSelector(
  baccaratConfigSelector,
  ({ scoresConfig, }) => (scoresConfig ? JSON.parse(scoresConfig) : DEFAULT_SCORES_CONFIG)
);

export const statisticsConfigSelector = createSelector(
  baccaratConfigSelector,
  ({ statisticsConfig, }) => (statisticsConfig ? JSON.parse(statisticsConfig) : DEFAULT_STATISTICS_CONFIG)
);

export const showStatisticsSelector = createSelector(
  statisticsConfigSelector,
  prop('showStatistics')
);

export const zoomConfigSelector = createSelector(
  baccaratConfigSelector,
  ({ zoomConfig, }) => (zoomConfig ? JSON.parse(zoomConfig) : undefined)
);

export const suitedTieEnabledSelector = createSelector(
  selectConfig,
  pathOr(false, [ 'bets', 'suitedTieEnabled', ])
);
