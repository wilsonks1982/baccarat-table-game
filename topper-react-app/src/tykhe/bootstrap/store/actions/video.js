import { createActions } from 'redux-actions';
import { identity } from 'ramda';
export default createActions({
  VIDEO: {
    REQUEST: null,
    FAILURE: null,
    SUCCESS: null,
    SET: null,
    SELECT_ANGLE: null,
    READY: null,
    INIT: null,
    PLAY: [identity, function (_, meta) {
      return meta;
    }],
    PAUSE: [identity, function (_, meta) {
      return meta;
    }],
    STOP: null,
    BUFFER: null,
    ERROR: null,
    DESTROY: null,
    RECONNECT: null,
    DISCONNECT: null
  }
});