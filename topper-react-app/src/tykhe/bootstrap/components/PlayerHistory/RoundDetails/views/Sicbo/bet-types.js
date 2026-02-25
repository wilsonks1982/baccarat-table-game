import { SICBO_BET_TYPES } from '@ezugi/constants';
import { pathOr } from 'ramda';
const COMBINATION_BET_INT = 'sicbo_ui.combination';
const SINGLE_BET_INT = 'sicbo_ui.single';
const DOUBLE_BET_INT = 'sicbo_ui.double';
const TRIPLE_BET_INT = 'sicbo_ui.triple';
const TOTAL_INT = 'general.total';

const getBetLocale = (key, locale) => pathOr(key, (key || '').split('.'))(locale);

export const getBetTypes = locale => ({
  [SICBO_BET_TYPES.SMALL]: getBetLocale('bets.small', locale),
  [SICBO_BET_TYPES.BIG]: getBetLocale('bets.big', locale),
  [SICBO_BET_TYPES.EVEN]: getBetLocale('bets.even', locale),
  [SICBO_BET_TYPES.ODD]: getBetLocale('bets.odd', locale),
  [SICBO_BET_TYPES.ANY_TRIPLE]: getBetLocale('sicbo_ui.any_triple', locale),
  [SICBO_BET_TYPES.COMBINATION_1_2]: `${getBetLocale(COMBINATION_BET_INT, locale)} - 1,2`,
  [SICBO_BET_TYPES.COMBINATION_1_3]: `${getBetLocale(COMBINATION_BET_INT, locale)} - 1,3`,
  [SICBO_BET_TYPES.COMBINATION_1_4]: `${getBetLocale(COMBINATION_BET_INT, locale)} - 1,4`,
  [SICBO_BET_TYPES.COMBINATION_1_5]: `${getBetLocale(COMBINATION_BET_INT, locale)} - 1,5`,
  [SICBO_BET_TYPES.COMBINATION_1_6]: `${getBetLocale(COMBINATION_BET_INT, locale)} - 1,6`,
  [SICBO_BET_TYPES.COMBINATION_2_3]: `${getBetLocale(COMBINATION_BET_INT, locale)} - 2,3`,
  [SICBO_BET_TYPES.COMBINATION_2_4]: `${getBetLocale(COMBINATION_BET_INT, locale)} - 2,4`,
  [SICBO_BET_TYPES.COMBINATION_2_5]: `${getBetLocale(COMBINATION_BET_INT, locale)} - 2,5`,
  [SICBO_BET_TYPES.COMBINATION_2_6]: `${getBetLocale(COMBINATION_BET_INT, locale)} - 2,6`,
  [SICBO_BET_TYPES.COMBINATION_3_4]: `${getBetLocale(COMBINATION_BET_INT, locale)} - 3,4`,
  [SICBO_BET_TYPES.COMBINATION_3_5]: `${getBetLocale(COMBINATION_BET_INT, locale)} - 3,5`,
  [SICBO_BET_TYPES.COMBINATION_3_6]: `${getBetLocale(COMBINATION_BET_INT, locale)} - 3,6`,
  [SICBO_BET_TYPES.COMBINATION_4_5]: `${getBetLocale(COMBINATION_BET_INT, locale)} - 4,5`,
  [SICBO_BET_TYPES.COMBINATION_4_6]: `${getBetLocale(COMBINATION_BET_INT, locale)} - 4,6`,
  [SICBO_BET_TYPES.COMBINATION_5_6]: `${getBetLocale(COMBINATION_BET_INT, locale)} - 5,6`,
  [SICBO_BET_TYPES.SINGLE_1]: `${getBetLocale(SINGLE_BET_INT, locale)} - 1`,
  [SICBO_BET_TYPES.SINGLE_2]: `${getBetLocale(SINGLE_BET_INT, locale)} - 2`,
  [SICBO_BET_TYPES.SINGLE_3]: `${getBetLocale(SINGLE_BET_INT, locale)} - 3`,
  [SICBO_BET_TYPES.SINGLE_4]: `${getBetLocale(SINGLE_BET_INT, locale)} - 4`,
  [SICBO_BET_TYPES.SINGLE_5]: `${getBetLocale(SINGLE_BET_INT, locale)} - 5`,
  [SICBO_BET_TYPES.SINGLE_6]: `${getBetLocale(SINGLE_BET_INT, locale)} - 6`,
  [SICBO_BET_TYPES.DOUBLE_1]: `${getBetLocale(DOUBLE_BET_INT, locale)} - 1`,
  [SICBO_BET_TYPES.DOUBLE_2]: `${getBetLocale(DOUBLE_BET_INT, locale)} - 2`,
  [SICBO_BET_TYPES.DOUBLE_3]: `${getBetLocale(DOUBLE_BET_INT, locale)} - 3`,
  [SICBO_BET_TYPES.DOUBLE_4]: `${getBetLocale(DOUBLE_BET_INT, locale)} - 4`,
  [SICBO_BET_TYPES.DOUBLE_5]: `${getBetLocale(DOUBLE_BET_INT, locale)} - 5`,
  [SICBO_BET_TYPES.DOUBLE_6]: `${getBetLocale(DOUBLE_BET_INT, locale)} - 6`,
  [SICBO_BET_TYPES.TRIPLE_1]: `${getBetLocale(TRIPLE_BET_INT, locale)} - 1`,
  [SICBO_BET_TYPES.TRIPLE_2]: `${getBetLocale(TRIPLE_BET_INT, locale)} - 2`,
  [SICBO_BET_TYPES.TRIPLE_3]: `${getBetLocale(TRIPLE_BET_INT, locale)} - 3`,
  [SICBO_BET_TYPES.TRIPLE_4]: `${getBetLocale(TRIPLE_BET_INT, locale)} - 4`,
  [SICBO_BET_TYPES.TRIPLE_5]: `${getBetLocale(TRIPLE_BET_INT, locale)} - 5`,
  [SICBO_BET_TYPES.TRIPLE_6]: `${getBetLocale(TRIPLE_BET_INT, locale)} - 6`,
  [SICBO_BET_TYPES.TOTAL_4]: `${getBetLocale(TOTAL_INT, locale)} - 4`,
  [SICBO_BET_TYPES.TOTAL_5]: `${getBetLocale(TOTAL_INT, locale)} - 5`,
  [SICBO_BET_TYPES.TOTAL_6]: `${getBetLocale(TOTAL_INT, locale)} - 6`,
  [SICBO_BET_TYPES.TOTAL_7]: `${getBetLocale(TOTAL_INT, locale)} - 7`,
  [SICBO_BET_TYPES.TOTAL_8]: `${getBetLocale(TOTAL_INT, locale)} - 8`,
  [SICBO_BET_TYPES.TOTAL_9]: `${getBetLocale(TOTAL_INT, locale)} - 9`,
  [SICBO_BET_TYPES.TOTAL_10]: `${getBetLocale(TOTAL_INT, locale)} - 10`,
  [SICBO_BET_TYPES.TOTAL_11]: `${getBetLocale(TOTAL_INT, locale)} - 11`,
  [SICBO_BET_TYPES.TOTAL_12]: `${getBetLocale(TOTAL_INT, locale)} - 12`,
  [SICBO_BET_TYPES.TOTAL_13]: `${getBetLocale(TOTAL_INT, locale)} - 13`,
  [SICBO_BET_TYPES.TOTAL_14]: `${getBetLocale(TOTAL_INT, locale)} - 14`,
  [SICBO_BET_TYPES.TOTAL_15]: `${getBetLocale(TOTAL_INT, locale)} - 15`,
  [SICBO_BET_TYPES.TOTAL_16]: `${getBetLocale(TOTAL_INT, locale)} - 16`,
  [SICBO_BET_TYPES.TOTAL_17]: `${getBetLocale(TOTAL_INT, locale)} - 17`
});