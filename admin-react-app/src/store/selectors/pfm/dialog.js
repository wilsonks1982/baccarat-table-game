import { createSelector } from 'reselect';
export const dialogSelector = state => state.dialog;
export const dialogDataSelector = createSelector(dialogSelector, dialog => dialog === null || dialog === void 0 ? void 0 : dialog.data);
export const dialogNameSelector = createSelector(dialogSelector, dialog => dialog === null || dialog === void 0 ? void 0 : dialog.name);