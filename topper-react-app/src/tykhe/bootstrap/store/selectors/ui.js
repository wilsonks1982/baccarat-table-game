import { createSelector } from 'reselect';
import { pathOr } from 'ramda';
export const uiSelector = pathOr({}, ['ui']);
export const progressBarSelector = createSelector(uiSelector, pathOr({}, ['progressBar']));
const myBetsSelector = createSelector(uiSelector, pathOr({}, ['myBets']));
export const isHighlightedMyBetsSelector = createSelector(myBetsSelector, pathOr(false, ['highlighted']));