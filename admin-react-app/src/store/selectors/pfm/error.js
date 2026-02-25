import { createSelector } from 'reselect';
export var errorSelector = function errorSelector(state) {return state.error;};
export var errorCodeSelector = createSelector(errorSelector, function (error) {return error.code;});
export var errorLabelSelector = createSelector(errorSelector, function (error) {return error.label;});