import { createSelector } from 'reselect';
import { propOr } from 'ramda';
export const menuSelector = propOr({}, 'menu');
export const menuOpenSelector = createSelector(menuSelector, propOr(false, 'open'));
export const menuWidgetSelector = createSelector(menuSelector, propOr({}, 'widget'));