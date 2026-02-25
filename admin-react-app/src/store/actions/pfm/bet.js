import { createActions } from 'redux-actions';
export default createActions({
  BET: {
    REQUEST: null,
    SUCCESS: null,
    FAILURE: null,
    ADD: null,
    SET: null,
    RESET: null,
    CLEAR: null,
    CACHE: null,
    REBET: null,
    APPLY: null,
    DOUBLE: null,
    CALL: null,
    FOLD: null,
    REMOVE: null
  },
  TOTAL_BET: {
    SET: null
  },
  HISTORY: {
    POP: null,
    RESET: null,
    APPLY: null
  }
});