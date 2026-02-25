import { createActions } from 'redux-actions';
export default createActions({
  MESSAGE: {
    READ: null,
    REQUEST: null,
    SUCCESS: null,
    FAILURE: null,
    SET: null
  },
  ROOM_JOIN: {
    REQUEST: null,
    SUCCESS: null,
    FAILURE: null,
    SET: null
  },
  ROOM_LEAVE: {
    REQUEST: null,
    SUCCESS: null,
    FAILURE: null,
    SET: null
  },
  ROSTER_UPDATE: {
    REQUEST: null,
    SUCCESS: null,
    FAILURE: null,
    SET: null
  },
  MUTE: {
    SET: null,
    TOGGLE: null
  }
});