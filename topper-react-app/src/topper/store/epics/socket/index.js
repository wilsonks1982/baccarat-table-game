import { combineEpics, ofType, } from 'redux-observable';
import {
  filter, mergeMap, flatMap, ignoreElements, map, pluck, switchMap, take, tap,
} from 'rxjs/operators';
import { actions, socket$, } from '../../../../tykhe/bootstrap';
import {
  CANCEL_LAST_CARD,
  CARD,
  CARD_SQUEEZED,
  CLEAR_ALL_CARDS,
  GAME_RESULT,
  INITIAL_DATA,
  PLACE_YOUR_BETS,
  SHUFFLE,
  WON_BETS,
} from '../../../../tykhe/constants/es';
import { Card, } from '../../../../tykhe/primitives';

import cardActions from '../../actions/cards';

import handleInitialData from './handleInitialData';
import handlePlaceYourBets from './handlePlaceYourBets';
import handleGameResult from './handleGameResult';
import handleCardMessage from './handleCardMessage';
import handleCancelLastCard from './handleCancelLastCard';
import handleStatisticsData from './handleStatisticsData';
import handleWonBets from './handleWonBets';
import handleConfigUpdate from './handleConfigUpdate';
import handleInitialConfig from './handleInitialConfig';
import handleRoundStatus from './handleRoundStatus';
import handleCardSqueezedMessage from './handleCardSqueezedMessage';


const {
  socketActions: { socket, },
  videoActions: { video, },
} = actions;

const { cards, } = cardActions;
function initialDataEpic(action$, state$) {
  return action$.pipe(
    ofType(socket.message),
    pluck('payload'),
    filter(({ MessageType, }) => MessageType === INITIAL_DATA),
    flatMap((socketMessage) => handleInitialData(socketMessage, state$.value))
  );
}

function placeYourBetsEpic(action$, state$) {
  return action$.pipe(
    ofType(socket.message),
    pluck('payload'),
    filter(({ MessageType, }) => MessageType === PLACE_YOUR_BETS),
    flatMap((socketMessage) => handlePlaceYourBets(socketMessage, state$.value))
  );
}


function statisticDataEpic(action$, state$) {
  return action$.pipe(
    ofType(socket.message),
    pluck('payload'),
    filter(({ MessageType, }) => MessageType === 'PlaceBetIntentPool'),
    flatMap((socketMessage) => handleStatisticsData(socketMessage, state$.value))
  );
}

function wonBetsEpic(action$, state$) {
  return action$.pipe(
    ofType(socket.message),
    pluck('payload'),
    filter(({ MessageType, }) => MessageType === WON_BETS),
    flatMap((socketMessage) => handleWonBets(socketMessage, state$.value))
  );
}

function gameResultEpic(action$, state$) {
  return action$.pipe(
    ofType(socket.message),
    pluck('payload'),
    filter(({ MessageType, }) => MessageType === GAME_RESULT),
    flatMap((socketMessage) => handleGameResult(socketMessage, state$.value))
  );
}

function cardMessageEpic(action$, state$) {
  return action$.pipe(
    ofType(socket.message),
    pluck('payload'),
    filter(({ MessageType, }) => MessageType === CARD),
    flatMap((socketMessage) => handleCardMessage(socketMessage, state$.value))
  );
}


function cardSqueezedMessageEpic(action$, state$) {
  return action$.pipe(
    ofType(socket.message),
    pluck('payload'),
    filter(({ MessageType, }) => MessageType === CARD_SQUEEZED),
    flatMap((socketMessage) => handleCardSqueezedMessage(socketMessage, state$.value))
  );
}

function cancelLastCardEpic(action$, state$) {
  return action$.pipe(
    ofType(socket.message),
    pluck('payload'),
    filter(({ MessageType, }) => MessageType === CANCEL_LAST_CARD),
    flatMap((socketMessage) => handleCancelLastCard(socketMessage, state$.value))
  );
}

function clearAllCardsMessageEpic(action$) {
  return action$.pipe(
    ofType(socket.message),
    pluck('payload'),
    filter(({ MessageType, }) => MessageType === CLEAR_ALL_CARDS),
    map(cards.reset)
  );
}

function preloadCardEpic(action$) {
  return action$.pipe(
    ofType(video.set),
    take(1),
    pluck('payload', 'cdnList', 'videoDelay'),
    switchMap((delay) => (+delay
      ? socket$.pipe(
        filter(({ MessageType, }) => MessageType === CARD),
        pluck('CardName'),
        tap(Card.preload)
      )
      : socket$.pipe(
        take(1),
        tap(() => {
          Card.preloadAll();
        })
      ))),
    ignoreElements()
  );
}

function roundStatusEpic(action$) {
  return action$.pipe(
    ofType(socket.message),
    pluck('payload'),
    filter(({ MessageType, }) => [ SHUFFLE, ].includes(MessageType)),
    mergeMap((socketMessage) => handleRoundStatus(socketMessage)),
  );
}

function initialConfigEpic(action$, state$) {
  return action$.pipe(
    ofType(socket.message),
    pluck('payload'),
    filter(({ MessageType, }) => MessageType === "initialConfig"),
    flatMap((socketMessage) => handleInitialConfig(socketMessage, state$.value))
  );
}

function configUpdateEpic(action$, state$) {
  return action$.pipe(
    ofType(socket.message),
    pluck('payload'),
    filter(({ MessageType, }) => MessageType === "configUpdate"),
    flatMap((socketMessage) => handleConfigUpdate(socketMessage, state$.value))
  );
}

export default combineEpics(
  initialDataEpic,
  placeYourBetsEpic,
  gameResultEpic,
  cardMessageEpic,
  cardSqueezedMessageEpic,
  preloadCardEpic,
  cancelLastCardEpic,
  clearAllCardsMessageEpic,
  statisticDataEpic,
  wonBetsEpic,
  roundStatusEpic, //This is game specific, do not confuse with platform epic
  initialConfigEpic,
  configUpdateEpic,
);
