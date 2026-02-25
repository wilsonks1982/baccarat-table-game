import { createSelector } from 'reselect';
import { propOr } from 'ramda';
export var testSelector = propOr({}, 'test');
export var testOpenSelector = createSelector(testSelector, propOr(false, 'open'));
export var testPageSelector = createSelector(testSelector, propOr({}, 'page'));