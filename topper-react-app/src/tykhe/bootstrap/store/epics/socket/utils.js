import bowser from 'bowser';
import { DEVICE, NO_SPIN_REASON_LOW_BALL_SPIN_COUNT, NO_SPIN_REASON_ROTOR_AND_BALL_SAME_DIRECTION, NO_SPIN_REASON_UNKNOWN_OBJECT_IN_THE_WHEEL, NO_SPIN_REASON_BALL_NOT_IN_THE_WHEEL, NO_SPIN_REASON_UNKNOWN, AMOUNT_TYPES } from '../../../../constants/es';
import { formatAmount } from '../../../../utils';
import errorActions from '../../actions/error';
import notificationActions from '../../actions/notification';
import { formatSelector, minBalanceSelector, userCurrencySelector } from '../../selectors';
import { CODES, INSUFFICIENT_FUNDS_FOR_ENTRY, TABLE_IS_CLOSED, TABLE_OCCUPIED } from '../../constants/error';
const {
  TYPE: {
    TABLET,
    SMARTPHONE,
    HTML
  }
} = DEVICE;
export const getClientType = () => bowser.tablet && TABLET || bowser.mobile && SMARTPHONE || HTML;
export const pluckSocketParams = state => {
  const {
    config: {
      definitions,
      authParams
    },
    user,
    game: {
      limitId
    },

    /* eslint-disable no-shadow */
    game
  } = state;

  // const url = definitions.SERVER_URL_TOPPER;
  const {REACT_APP_WS_HOST = window.location.host} = window;

  const url = `ws://${REACT_APP_WS_HOST}/baccarat/wsclient/topper `;
  const ClientId = `${user.operatorId}|${user.uid}|${authParams.table_id}`;
  const params = {
    MessageType: 'INITIALIZE_TOPPER',
    TableId: authParams.table_id,
    LimitId: limitId,
    SessionCurrency: user.currency,
    CurrentPlayerToken: user.currentPlayerToken,
    destination: 'gameEngine',
    gameType: game.gameId,
    Language: 'ENGLISH',
    ClientIp: user.clientIp,
    ClientId,
    Nickname: user.nickname,
    OperatorID: user.operatorId,
    clientType: getClientType()
  };
  return {
    url,
    params
  };
};


const {
  error
} = errorActions;
const {
  notification
} = notificationActions;


export const getPayload = (code, state) => {
  switch (true) {
    case code === 30037:
      {
        return {
          code
        };
      }

    case code === 30055:
      {
        return {
          code: CODES[TABLE_IS_CLOSED],
          message: 'Table is closed'
        };
      }

    case code === 30083:
      {
        return {
          code: CODES[TABLE_OCCUPIED],
          title: 'errors.table_occupied_title',
          description: 'errors.table_occupied_description'
        };
      }

    case code === 30084:
      {
        let minBalance = 0;

        try {
          minBalance = formatAmount(minBalanceSelector(state), AMOUNT_TYPES.LIMIT, formatSelector(state), userCurrencySelector(state), false, true);
        } catch (_) {
          minBalance = minBalanceSelector(state);
        }

        return {
          code: CODES[INSUFFICIENT_FUNDS_FOR_ENTRY],
          title: 'errors.insufficient_funds_for_entry_title',
          description: 'errors.insufficient_funds_for_entry_description',
          variables: {
            minBalance
          }
        };
      }

    case code >= 30000 && code < 60000:
      {
        return {
          message: 'messages.bets_not_placed_message'
        };
      }

    default:
      {
        return {
          code,
          title: `errors.unknown_${code}`,
          description: `errors.unknown_${code}`
        };
      }
  }
};
export const getActions = (code, state) => {
  const fatal = [30037, 30055, 30083, 30084];
  if (fatal.includes(code)) return error.set(getPayload(code, state));
  if (code >= 30000 && code < 60000) return notification.add(getPayload(code, state));
  return error.set(getPayload(code, state));
};
const noSpinMessageMap = {
  [NO_SPIN_REASON_UNKNOWN]: 'roulette_ui.no_spin_unknown_reason',
  [NO_SPIN_REASON_LOW_BALL_SPIN_COUNT]: 'roulette_ui.no_spin_low_ball_spin_count_message',
  [NO_SPIN_REASON_BALL_NOT_IN_THE_WHEEL]: 'roulette_ui.no_spin_ball_not_in_the_wheel',
  [NO_SPIN_REASON_ROTOR_AND_BALL_SAME_DIRECTION]: 'roulette_ui.no_spin_rotor_and_ball_same_direction',
  [NO_SPIN_REASON_UNKNOWN_OBJECT_IN_THE_WHEEL]: 'roulette_ui.no_spin_unknown_object_in_wheel'
};
export const getNoSpinAction = ({
  NoSpinReason
}) => notification.add({
  message: noSpinMessageMap[NoSpinReason] || noSpinMessageMap[NO_SPIN_REASON_UNKNOWN]
});