import { createSelector } from 'reselect';
export const localeSelector = state => state.locale;
export const daysLocaleSelector = createSelector(localeSelector, locale => locale.days);
export const monthsLocaleSelector = createSelector(localeSelector, locale => locale.months);
export const gamesLocaleSelector = createSelector(localeSelector, locale => locale.games);
export const uiLocaleSelector = createSelector(localeSelector, locale => locale.roulette_ui);
export const tableNamesLocaleSelector = createSelector(localeSelector, locale => locale.tableNames);