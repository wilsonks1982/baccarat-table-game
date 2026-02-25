import { createActions } from 'redux-actions';
import { identity, applySpec, always } from 'ramda';
import { LOW_BALANCE_DIALOG, DISCONNECTED_SESSION_DIALOG, DISCONNECTED_FOR_INACTIVITY_DIALOG, TABLE_CLOSED_DIALOG } from '../constants/dialog';
var errorDialogs = [LOW_BALANCE_DIALOG, DISCONNECTED_SESSION_DIALOG, DISCONNECTED_FOR_INACTIVITY_DIALOG, TABLE_CLOSED_DIALOG];

var getSoundName = function getSoundName(_ref) {
  var name = _ref.name;
  return errorDialogs.includes(name) ? 'error' : null;
};

export default createActions({
  DIALOG: {
    ADD: [identity, applySpec({
      spriteName: always('base_sprite'),
      soundName: getSoundName
    })],
    REMOVE: null
  },
  LOGIN : {
    REQUEST: null
  }
});