import { createActions } from 'redux-actions';
export default createActions({
  PLAYER_HISTORY: {
    REQUEST: null,
    REQUEST_ROUNDS: null,
    FAILURE: null,
    SUCCESS: null,
    SET: null
  },
  ROUND_DETAILS: {
    REQUEST: null,
    FAILURE: null,
    SUCCESS: null
  }
});