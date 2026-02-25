import { createActions } from 'redux-actions';
export default createActions({
  CONFIG: {
    REQUEST: null,
    SUCCESS: null,
    FAILURE: null,
    SET: null,
    UPDATE: null
  },
  AUTH_PARAMS: {
    SET: null
  },
  DEFINITIONS: {
    SET: null
  },
  PRELOADER: {
    SET: null
  },
  SKIN: {
    SET: null
  },
  FORMAT: {
    SET: null
  },
  ERROR_CODE: {
    SET: null
  }
});