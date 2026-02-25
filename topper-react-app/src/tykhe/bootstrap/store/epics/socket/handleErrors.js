/* eslint-disable camelcase, eqeqeq */
import { of, concat } from 'rxjs';
import { is } from 'ramda';
import { DISCONNECTED, SERVER_DISCONNECTED_INACTIVITY, DISCONNECTED_SESSION, BLOCKED_PLAYER, ERROR, TABLE_CANCELLED, TABLE_CLOSED, CANCEL_ROUND, FATAL_ERROR, NO_SPIN, OPERATOR_ERROR, BET_NOT_PLACED } from '../../../../constants/es';
import config from '../../../config';
import { DISCONNECTED_SESSION_DIALOG, DISCONNECTED_FOR_INACTIVITY_DIALOG, TABLE_CLOSED_DIALOG, DAILY_LIMIT_EXCEEDED_DIALOG, LOW_REAL_BALANCE_DIALOG, OPERATOR_ERROR_DIALOG } from '../../constants/dialog';
import { CODES, PLAYER_BLOCKED, FAILED_TO_CALL_GAME_ENGINE } from '../../constants/error';
import { getActions, getNoSpinAction } from './utils';
import roundActions from '../../actions/round';
import betActions from '../../actions/bet';
import dialogActions from '../../actions/dialog';
import notificationActions from '../../actions/notification';
import errorActions from '../../actions/error';
import socketActions from '../../actions/socket';
import analyticsActions from '../../actions/analytics';
import videoActions from '../../actions/video';
import { ERROR_SHOW, DISCONNECT_SHOW } from '../../constants/analytics';
const {
  round
} = roundActions;
const {
  bet
} = betActions;
const {
  dialog
} = dialogActions;
const {
  notification
} = notificationActions;
const {
  error
} = errorActions;
const {
  socket
} = socketActions;
const {
  analytics
} = analyticsActions;
const {
  video
} = videoActions;

const handleSocketErrors = ({
  MessageType,
  MessageID,
  Code,
  ErrorCode,
  requiredAction,
  ...payload
}, state) => {
  if (MessageType === OPERATOR_ERROR && requiredAction != null) {
    return of(dialog.add({ ...requiredAction,
      name: OPERATOR_ERROR_DIALOG
    }));
  }

  if (ErrorCode == 4 || ErrorCode == 5
  /* daily limit */
  ) {
    return of(dialog.add({
      name: DAILY_LIMIT_EXCEEDED_DIALOG
    }), bet.reset());
  }

  if (ErrorCode == 11
  /* low real balance */
  ) {
    return of(dialog.add({
      name: LOW_REAL_BALANCE_DIALOG
    }));
  }
  /* handle other relevant operator errors */


  const maybeOperatorCode = [1, 3, 6, 7, 8].find(code => ErrorCode == code);

  if (maybeOperatorCode) {
    return of(bet.reset(), notification.add({
      message: `notifications.operator_error_code_${maybeOperatorCode}`
    }));
  }

  switch (MessageType) {
    case FATAL_ERROR:
      {
        return of(socket.error({
          error: FATAL_ERROR
        }), error.set({
          code: CODES[FAILED_TO_CALL_GAME_ENGINE],
          message: 'FAILED_TO_CALL_GAME_ENGINE'
        }), socket.close());
      }

    case OPERATOR_ERROR:
      {
        if (is(Function)(config.handleOperatorError)) {
          return config.handleOperatorError(payload);
        }

        return of(bet.reset(), notification.add({
          message: 'messages.bet_too_late'
        }));
      }

    case BET_NOT_PLACED:
      {
        return of(bet.reset(), notification.add({
          message: 'messages.bet_not_placed'
        }));
      }

    case DISCONNECTED_SESSION:
      {
        return concat(of(socket.error({
          error: DISCONNECTED_SESSION
        })), of(video.stop()), of(round.set({
          roundStatus: DISCONNECTED
        })), of(dialog.add({
          name: DISCONNECTED_SESSION_DIALOG
        })), of(analytics.push({
          event: DISCONNECT_SHOW,
          event_name: DISCONNECTED_SESSION,
          error_code: ErrorCode || Code
        })), of(socket.close()));
      }

    case SERVER_DISCONNECTED_INACTIVITY:
      {
        return concat(of(socket.error({
          error: SERVER_DISCONNECTED_INACTIVITY
        })), of(video.stop()), of(round.set({
          roundStatus: DISCONNECTED
        })), of(dialog.add({
          name: DISCONNECTED_FOR_INACTIVITY_DIALOG
        })), of(analytics.push({
          event: DISCONNECT_SHOW,
          event_name: SERVER_DISCONNECTED_INACTIVITY,
          error_code: ErrorCode || Code
        })), of(socket.close()));
      }

    case BLOCKED_PLAYER:
      {
        return of( // newline hack
        socket.error({
          error: BLOCKED_PLAYER
        }), error.set({
          code: CODES[PLAYER_BLOCKED],
          message: 'PLAYER_BLOCKED'
        }), socket.close());
      }

    case TABLE_CANCELLED:
      {
        return concat(of(socket.error({
          error: TABLE_CANCELLED
        })), of(video.stop()), of(bet.reset()), of(round.set({
          roundStatus: TABLE_CLOSED
        })), of(dialog.add({
          name: TABLE_CLOSED_DIALOG
        })), of(analytics.push({
          event: ERROR_SHOW,
          error_name: MessageType || TABLE_CANCELLED,
          error_id: Code || ErrorCode || MessageID
        })), of(socket.close()));
      }

    case CANCEL_ROUND:
      {
        return concat(of(socket.error({
          error: CANCEL_ROUND
        })), // of(notification.add({ message: 'messages.round_cancelled_message', })), // replaced with a dialog message (erd-2754)
        of(bet.reset()), of(analytics.push({
          event: ERROR_SHOW,
          error_name: MessageType || CANCEL_ROUND,
          error_id: Code || ErrorCode || MessageID
        })));
      }

    case NO_SPIN:
      {
        return concat(of(socket.error({
          error: NO_SPIN
        })), of(getNoSpinAction(payload)), of(analytics.push({
          event: ERROR_SHOW,
          error_name: MessageType || payload.NoSpinReason,
          error_id: Code || ErrorCode || MessageID
        })));
      }

    case ERROR:
      {
        const _errorAction = getActions(+Code || +ErrorCode, state);

        if (is(Function)(config.handleError)) {
          return concat(config.handleError(payload), of(_errorAction));
        }

        return concat( // newline hack
        of(bet.reset()), of(socket.error({
          error: ERROR
        })), of(_errorAction));
      }

    default:
      {
        return null;
      }
  }
};

export default handleSocketErrors;