import { createActions } from 'redux-actions';
export default createActions({
  VOLUME: {
    REQUEST: null,
    SUCCESS: null,
    FAILURE: null,
    SET: null
  },
  SOUND: {
    SET: null,
    TOGGLE: null
  },
  MUSIC: {
    SET: null,
    TOGGLE: null
  },
  AUTOPLAYMUTE: {
    SET: null
  }
});