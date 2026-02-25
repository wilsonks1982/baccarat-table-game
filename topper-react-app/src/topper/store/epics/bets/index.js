import {
  map,
  pluck,
  filter,
  flatMap,
  distinctUntilChanged,
  skipUntil,
  take,
  takeUntil,
  switchMap,
} from 'rxjs/operators';
import { of, concat, } from 'rxjs';
import { ofType, combineEpics, } from 'redux-observable';
import {
  map as rMap, equals, length, isEmpty,
} from 'ramda';
import { actions as bootstrapActions, } from '../../../../tykhe/bootstrap';
import { GAME_RESULT, PLACE_YOUR_BETS, NO_MORE_BETS, } from '../../../../tykhe/constants/es';

import { getTotalBet, } from './utils';
import { currentBetsSelector, } from '../../selectors/bets';
import {
  createPlaceBetRequestPayload,
  createStatisticsRequestPayload,
} from './utils/request';
import {
  validateBet,
  validateBetUndo,
  validateDouble,
  validateRebet,
} from './utils/validations';

const { roundActions, betActions, } = bootstrapActions;
const { round, } = roundActions;
const { bet, totalBet, history, } = betActions;

const placeBetEpic = (action$, state$) => action$.pipe(
  ofType(bet.request),
  pluck('payload'),
  map((bets) => validateBet(bets, state$.value)),
  flatMap(({ valid, bet: _bet, ...result }) => {
    const actions = [
      ...(valid && _bet && !isEmpty(_bet) ? [ of(bet.set(_bet)), ] : []),
    ];

    actions.push(...rMap(of, result.actions));

    return concat(...actions);
  })
);

const betResetEpic = (action$) => action$.pipe(
  ofType(round.set),
  pluck('payload'),
  filter(
    ({ roundStatus, }) => roundStatus === GAME_RESULT || roundStatus === PLACE_YOUR_BETS
  ),
  flatMap(() => concat(of(bet.reset())), of(history.reset()))
);

const totalBetEpic = (action$, state$) => action$.pipe(
  ofType(bet.set),
  map(() => {
    const currentBets = currentBetsSelector(state$.value);

    return totalBet.set({ value: getTotalBet(currentBets), });
  })
);

const betRequestEpic = (action$, state$) => action$.pipe(
  ofType(round.set),
  pluck('payload', 'roundStatus'),
  distinctUntilChanged(),
  filter(equals(NO_MORE_BETS)),
  skipUntil(
    action$.pipe(
      ofType(round.set),
      pluck('payload', 'roundStatus'),
      distinctUntilChanged(),
      filter(equals(PLACE_YOUR_BETS)),
      take(1)
    )
  ),
  map(() => createPlaceBetRequestPayload(state$.value)),
  filter(length),
  flatMap((_actions) => concat(...rMap(of, _actions), of(betActions.bet.success())))
);

const statisticsRequestEpic = (action$, state$) => action$.pipe(
  ofType(round.set),
  pluck('payload', 'roundStatus'),
  distinctUntilChanged(),
  filter(equals(PLACE_YOUR_BETS)),
  switchMap(() => action$.pipe(
    ofType(bet.set, bet.rebet, bet.double, history.pop, bet.clear),
    takeUntil(
      action$.pipe(
        ofType(round.set),
        pluck('payload', 'roundStatus'),
        distinctUntilChanged(),
        filter(equals(NO_MORE_BETS))
      )
    ),
    map(() => createStatisticsRequestPayload(state$.value))
  ))
);

const betUndoEpic = (action$, state$) => action$.pipe(
  ofType(history.pop),
  map(() => validateBetUndo(null, state$.value)),
  flatMap((result) => {
    const actions = rMap(of, result.actions);
    return concat(...actions);
  })
);

const rebetEpic = (action$, state$) => action$.pipe(
  ofType(bet.rebet),
  map(() => validateRebet(null, state$.value)),
  flatMap((result) => {
    const actions = rMap(of, result.actions);
    return concat(...actions);
  })
);

const doubleEpic = (action$, state$) => action$.pipe(
  ofType(bet.double),
  map(() => validateDouble(null, state$.value)),
  flatMap((result) => {
    const actions = rMap(of, result.actions);
    return concat(...actions);
  })
);

export default combineEpics(
  placeBetEpic,
  totalBetEpic,
  betResetEpic,
  betRequestEpic,
  betUndoEpic,
  doubleEpic,
  rebetEpic,
  statisticsRequestEpic
);
