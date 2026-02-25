import { selectors, actions, constants, } from '../../../../../tykhe/bootstrap';
import { PLACE_YOUR_BETS, LAST_BETS, } from '../../../../../tykhe/constants/es';
import {
  reduce, includes, clamp, last, map, evolve, all, prop, mapObjIndexed, compose, flatten, values,
} from 'ramda';
import { STATUS, } from '../constants';
import { BET_TYPES, } from '../../../../constants';
import { INITIAL_STATE, } from '../../../reducers/bets';

import { currentBetsSelector, lastBetsSelector, } from '../../../selectors/bets';
import { oppositeBetTypesMap, } from '.';

const { betActions, } = actions;

// eslint-disable-next-line
const { userBalanceSelector, totalBetSelector, generalConfigSelector, currentLimitsSelector, betsSelector, betsConfigSelector } = selectors;
const {
  dialogActions: { dialog, },
  notificationActions: { notification, },
} = actions;

const { DIALOG: { LOW_BALANCE_DIALOG, } = {}, } = constants;
const RESULT_SEED = { ok: true, valid: true, status: STATUS.VALID, };
const statusPriorityMap = {
  [STATUS.BETTING_NOT_ALLOWED]: 5,
  [STATUS.NOT_ALLOWED]: 4,
  [STATUS.INVALID_BALANCE]: 3,
  [STATUS.OVER_INDEX_LIMIT]: 2,
  [STATUS.OVER_TABLE_LIMIT]: 2,
  [STATUS.BELOW_INDEX_LIMIT]: 1,
  [STATUS.BELOW_TABLE_LIMIT]: 1,
  [STATUS.VALID]: 0,
};

const getSimpleNotificationPayload = ({ status, value, betAutoAdjust, maxTableLimit, maxBet, minBet, }) => {
  switch (status) {
  case STATUS.NOT_ALLOWED:
    return { message: 'notifications.bet_not_allowed', };
  case STATUS.INVALID_BALANCE:
    return { message: 'messages.low_balance_message', };
  case STATUS.OVER_TABLE_LIMIT:
    return value
      ? { message: 'notifications.bet_over_table_max_limit_adjusted', }
      : { message: 'notifications.bet_over_table_max_limit', variables: { maxTableLimit, }, };
  case STATUS.OVER_INDEX_LIMIT:
    return { message: 'notifications.bet_over_index_max_limit_adjusted', variables: { maxIndexLimit: maxBet, }, };
  case STATUS.BELOW_INDEX_LIMIT:
    return betAutoAdjust
      ? {
        autoAdjust: true,
        // eslint-disable-next-line
              event_name: STATUS.BELOW_INDEX_LIMIT,
        message: 'notifications.bet_below_index_min_limit_adjusted',
      }
      : { message: 'notifications.bet_below_index_min_limit', variables: { minIndexLimit: minBet, }, };
  default:
    return null;
  }
};

const getGroupNotificationPayload = ({ status, }) => {
  switch (status) {
  case STATUS.NOT_ALLOWED:
    return { message: 'notifications.bet_not_allowed', };
  case STATUS.INVALID_BALANCE:
    return { message: 'messages.low_balance_message', };
  case STATUS.OVER_INDEX_LIMIT:
  case STATUS.OVER_TABLE_LIMIT:
    return { message: 'notifications.group_bet_over_max_limits', };
  case STATUS.BELOW_INDEX_LIMIT:
  case STATUS.BELOW_TABLE_LIMIT:
    return { message: 'notifications.group_bet_below_min_limits', };
  default:
    return null;
  }
};

const pipeValidations = (validations) => (bet, state) => reduce(
  (res, fn) => (!res.valid ? res : fn(res.bet, state)),
  {
    ...RESULT_SEED,
    bet,
  },
  validations
);

export const getBetTypeLimits = (() => {
  const cache = {};
  let currentLimits;

  return (type, state) => {
    if (cache[type]) {
      return cache[type];
    }

    currentLimits = currentLimits || currentLimitsSelector(state);

    const limits = { min: 0, max: 0, };

    switch (type) {
    /* MainBets */
    case BET_TYPES.PLAYER:
    case BET_TYPES.BANKER:
    case BET_TYPES.DRAGON:
    case BET_TYPES.TIGER:
    case BET_TYPES.BOWLER:
    case BET_TYPES.BATSMAN: {
      limits.min = currentLimits.Min_Bet;
      limits.max = currentLimits.Max_Bet;
      break;
    }
    /* TieBet */
    case BET_TYPES.TIE: {
      limits.min = currentLimits.Min_Tie;
      limits.max = currentLimits.Max_Tie;
      break;
    }
    /* "SuitedTieBet" */
    case BET_TYPES.SUITED_TIE: {
      limits.min = currentLimits.Min_Combination;
      limits.max = currentLimits.Max_Combination;
      break;
    }
    /* SideBets */
    case BET_TYPES.PLAYER_PAIR:
    case BET_TYPES.BANKER_PAIR:
    case BET_TYPES.PERFECT_PAIR:
    case BET_TYPES.EITHER_PAIR:
    case BET_TYPES.BIG:
    case BET_TYPES.SMALL:
    case BET_TYPES.DRAGON_BONUS_PLAYER:
    case BET_TYPES.DRAGON_BONUS_BANKER:
    case BET_TYPES.SUPER_SIX:
    case BET_TYPES.NATURAL_PLAYER:
    case BET_TYPES.NATURAL_BANKER:
    case BET_TYPES.TOTALS_1_TO_4:
    case BET_TYPES.TOTALS_5_TO_6:
    case BET_TYPES.TOTALS_7:
    case BET_TYPES.TOTALS_8:
    case BET_TYPES.TOTALS_9: {
      limits.min = currentLimits.Min_SideBet;
      limits.max = currentLimits.Max_SideBet;
      break;
    }
    default:
      break;
    }

    return limits;
  };
})();

export const doubleBet = (state) => mapObjIndexed((b, key) => {
  const { min, max, } = getBetTypeLimits(key, state);
  const value = b.value * 2;
  const valid = value >= min && value <= max;
  return { ...b, value, valid, };
});

export const doubleBets = (state) => compose(
  evolve({
    current: doubleBet(state),
    totalBet: (t) => t * 2,
  }),
  betsSelector
)(state);

export const validateRoundStatus = (bet, { round: { roundStatus, }, }) => {
  const ok = includes(roundStatus, [ PLACE_YOUR_BETS, LAST_BETS, ]);
  return {
    ok,
    valid: ok,
    status: ok ? STATUS.VALID : STATUS.BETTING_NOT_ALLOWED,
    bet,
    actions: [],
  };
};


export const validateCoverage = (bet, state) => {
  const currentBets = currentBetsSelector(state);
  const { allowOpposite, } = betsConfigSelector(state) || {};
  const ok = allowOpposite || !(oppositeBetTypesMap[bet.type] in currentBets);

  return {
    ok,
    valid: ok,
    status: ok ? STATUS.VALID : STATUS.BETTING_NOT_ALLOWED,
    bet,
    actions: !ok ? [ notification.add({ message: 'notifications.bet_not_allowed', }), ] : [],
  };
};


export const validateBalance = (bet, state) => {
  const balance = userBalanceSelector(state);
  const totalBet = totalBetSelector(state);
  const { betAutoAdjust, } = generalConfigSelector(state);

  const ok = balance - totalBet >= (betAutoAdjust ? 0 : bet.value);
  const status = ok ? STATUS.VALID : STATUS.INVALID_BALANCE;

  return {
    ok,
    valid: ok,
    status,
    bet,
    actions: [ dialog.add({ name: LOW_BALANCE_DIALOG, }), ],
  };
};

export const validateLimits = (bet, state) => {
  const balance = userBalanceSelector(state);
  // bet limits
  const currentBets = currentBetsSelector(state);
  const { min: minBet, max: maxBet, } = getBetTypeLimits(bet.type, state);
  const existingBet = (currentBets[bet.type] || {}).value || 0;

  const { betAutoAdjust, } = generalConfigSelector(state);

  let status = STATUS.BELOW_INDEX_LIMIT;
  if (bet.value + existingBet >= minBet) {
    if (bet.value + existingBet > maxBet) {
      status = STATUS.OVER_INDEX_LIMIT;
    } else {
      status = STATUS.VALID;
    }
  }

  let ok = status === STATUS.VALID;
  const diff = maxBet - existingBet;

  let adjustedBet = bet.value;
  if (betAutoAdjust) {
    adjustedBet = minBet - existingBet;
  } else if (bet.value > diff) {
    adjustedBet = diff;
  }

  let value = clamp(adjustedBet, diff, bet.value);

  // table limits
  const { Max_Bet: maxTableLimit, } = currentLimitsSelector(state);

  const totalBet = totalBetSelector(state);

  if (totalBet + value > maxTableLimit) {
    status = STATUS.OVER_TABLE_LIMIT;
    ok = false;
    value = maxTableLimit - totalBet;
  }

  if (value > balance - totalBet) {
    status = STATUS.INVALID_BALANCE;
    ok = false;
    value = 0;
  }

  const valid = !includes(status, [ STATUS.INVALID_BALANCE, STATUS.BETTING_NOT_ALLOWED, ]);

  const _actions = [
    ...(status === STATUS.INVALID_BALANCE
      ? [ dialog.add({ name: LOW_BALANCE_DIALOG, }), ]
      : [
        notification.add(
          getSimpleNotificationPayload({
            status,
            value,
            betAutoAdjust,
            minBet,
            maxBet,
            maxTableLimit,
          })
        ),
      ]),
  ];

  return {
    ok,
    valid,
    status,
    bet: {
      ...(value && {
        ...bet,
        value,
        valid: !(status === STATUS.BELOW_INDEX_LIMIT && !betAutoAdjust && value + existingBet < minBet),
      }),
    },
    actions: _actions,
  };
};

export function validateBetUndo(_, state) {
  const h = [ ...state.bets.history, ];
  h.pop();
  const s = last(h) || INITIAL_STATE;
  const b = userBalanceSelector(state);

  const ok = s.totalBet <= b;

  return ok
    ? { ok, actions: [ betActions.history.apply({ ...s, history: h, }), ], }
    : { ok, actions: [ dialog.add({ name: LOW_BALANCE_DIALOG, }), ], };
}

export const validateBet = pipeValidations([ validateRoundStatus, validateCoverage, validateBalance, validateLimits, ]);
const isOk = prop('ok');

export function validateBets(_bets, state) {
  const bets = mapObjIndexed((value, key) => ({
    type: key,
    ...value,
  }))(_bets);

  const results = map((bet) => validateBet(bet, state))(bets);
  const ok = all(isOk, values(results));

  const status = compose(
    reduce((prev, next) => {
      const prevPriority = statusPriorityMap[prev];
      const nextPriority = statusPriorityMap[next];

      return nextPriority > prevPriority ? next : prev;
    }, STATUS.VALID),
    map(prop('status'))
  )(values(results));

  return {
    ok,
    status,
    actions: compose(
      flatten,
      map(({ actions: _actions, }) => _actions),
      values
    )(results),
  };
}

export function validateRebet(_, state) {
  const lb = lastBetsSelector(state);
  const b = userBalanceSelector(state);

  const ok = lb.totalBet <= b;

  return ok
    ? {
      ok,
      actions: [ betActions.bet.apply(lb), ],
    }
    : {
      ok,
      actions: [ dialog.add({ name: LOW_BALANCE_DIALOG, }), ],
    };
}

export function validateDouble(_, state) {
  const current = currentBetsSelector(state);
  const tb = totalBetSelector(state);
  const b = userBalanceSelector(state);
  const { Max_Bet: maxTableLimit, } = currentLimitsSelector(state);
  const doubledTotalBet = tb * 2;

  let status = STATUS.INVALID_BALANCE;
  if (doubledTotalBet <= b) {
    if (doubledTotalBet > maxTableLimit) status = STATUS.OVER_TABLE_LIMIT;
    else status = STATUS.VALID;
  }

  const ok = status === STATUS.VALID;
  const _actions = [];
  if (status === STATUS.INVALID_BALANCE) {
    _actions.push(dialog.add({ name: LOW_BALANCE_DIALOG, }),);
  } else if (status === STATUS.OVER_TABLE_LIMIT) {
    _actions.push(notification.add(getGroupNotificationPayload({ status, })),);
  }

  let result = {
    status,
    ok,
    valid: ok,
    actions: _actions,
  };

  if (status === STATUS.VALID) {
    result = validateBets(current, state);
    result.actions = result.ok
      ? [ betActions.bet.apply(doubleBets(state)), ]
      : [
        notification.add(
          getGroupNotificationPayload({
            status: result.status,
          })
        ),
      ];
    result.valid = result.ok;
  }

  return result;
}
