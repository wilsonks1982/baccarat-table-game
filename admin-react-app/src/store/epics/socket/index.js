import { combineEpics, ofType } from "redux-observable";
import { webSocket } from "rxjs/webSocket";
import { concat, EMPTY, interval, of, Subject, timer } from "rxjs";
import {
    catchError,
    flatMap,
    pluck,
    switchMap,
    takeUntil,
    filter,
    mergeMap,
    map
  } from "rxjs/operators";

import socketActions from "../../actions/pfm/socket";
import errorActions from "../../actions/pfm/error"
import videoActions from "../../actions/pfm/video"
import cardActions from '../../actions/cards';

import { socketSubject } from "../../../streams";
import { 
  INITIAL_DATA,
  CANCEL_LAST_CARD,
  CARD,
  CLEAR_ALL_CARDS,
  GAME_RESULT,
  PLACE_YOUR_BETS,
  WON_BETS,
  DATA_UPDATED,
  PLAYER_BET_LOST, 
  PLAYER_BET_PLACED, 
  PLAYER_BET_WON, 
  DEPOSIT_REQ, 
  DEPOSIT_SUCCESS, 
  WITHDRAW_REQ, 
  WITHDRAW_SUCCESS, 
  PLAYER_CREATED, 
  PLAYER_UPDATED,
  PLAYER_OFFLINE, PLAYER_ONLINE, PLAYER_LOCK, PLAYER_UNLOCK, PLAYER_LOCKED, PLAYER_UNLOCKED, SHUFFLE, NO_MORE_BETS, CARD_SQUEEZED 
} from "../../../constants/socketMessages";


import handleInitialData from "./baccarat/handleInitialData";
import handlePlaceYourBets from './baccarat/handlePlaceYourBets';
import handleGameResult from './baccarat/handleGameResult';
import handleCardMessage from './baccarat/handleCardMessage';
import handleCancelLastCard from './baccarat/handleCancelLastCard';
import handleStatisticsData from './baccarat/handleStatisticsData';
import handleWonBets from './baccarat/handleWonBets';
import handleRoundStatus from "./baccarat/handleRoundStatus";


import handleMoneyTransactionsHistory from "./handleMoneyTransactionsHistory";
import handleGameTransactions from "./handleGameTransactions";
import handlePlayerTransactions from "./handlePlayerTransactions";
import handlePlayerOperations from "./handlePlayerOperations";
import handleInitialConfig from "./baccarat/handleInitialConfig";
import handleConfigUpdate from "./baccarat/handleConfigUpdate";
import handleCardSqueezedMessage from "./baccarat/handleCardSqueezedMessage";



const {socket} = socketActions
const {video} = videoActions

const { cards, } = cardActions;

const openEvents = new Subject();
const closeEvents = new Subject();
const errorEvents = new Subject();
const SOCKET_PING_INTERVAL = 30000;

const socketEpic = (action$, state$) =>
  action$.pipe(
    ofType(socket.request),
    switchMap(() => {
        const {REACT_APP_WS_HOST = window.location.host} = window;
        const protocol = window.location.protocol === "https:" ? "wss:" : "ws:";
        const url = `${protocol}//${REACT_APP_WS_HOST}/baccarat/wsclient/admin`
        const initMessage = { MessageType: 'INITIALIZE_ADMIN', ClientIp: "192.168.1.200" }

        const ws = webSocket({
            url,
            openObserver: openEvents,
            closeObserver: closeEvents,
            errorObserver: errorEvents,
        });

        ws.subscribe({
            next: (v) => socketSubject.next(v),
        });

        let errorSub = null;
        let closeSub = null;
        closeSub = closeEvents.subscribe(() => {
          closeSub && closeSub.unsubscribe();
          errorSub && errorSub.unsubscribe();
        });
        errorSub = errorEvents.subscribe(() => {
          closeSub && closeSub.unsubscribe();
          errorSub && errorSub.unsubscribe();
        });

        openEvents.subscribe(() => ws.next(initMessage));

        action$.pipe(
          ofType(socket.send), 
          pluck("payload")).subscribe({
            next: (data) => ws.next(data),
        });

        action$.pipe(
            ofType(socket.send, socket.success),
            switchMap(
                () => interval(SOCKET_PING_INTERVAL).pipe(
                    takeUntil(action$.pipe(ofType(socket.request, socket.failure, socket.close)))
                )
            )).subscribe({
                next: () => ws.next && ws.next("PingMessage"),
            });

        return ws.pipe(
            flatMap((socketMessage) => 
                of(socket.message(socketMessage))
            ),
            takeUntil(
                action$.pipe(ofType(socket.request, socket.failure, socket.close))
            ),
            catchError((error) => {
                return of(
                  socket.failure({
                    error: {
                      message: error.message,
                    },
                  })
                );
            })
        )
    }),
    catchError((error) =>
    of(
      errorActions.error.set({
        code: 1,
        message: error.message,
        title: "errors.game_load_failure_title",
        description: "errors.game_load_failure_desc",
        actionLabel: "general.go_back",
      })
    )
  )
);  

function initialDataEpic(action$, state$) {
  return action$.pipe(
    ofType(socket.message),
    pluck('payload'),
    filter(({ MessageType, }) => MessageType === INITIAL_DATA),
    mergeMap((socketMessage) => handleInitialData(socketMessage, state$.value))
  );
}

// function updateDataEpic(action$, state$) {
//   return action$.pipe(
//     ofType(socket.message),
//     pluck('payload'),
//     filter(({ MessageType, }) => MessageType === DATA_UPDATED),
//     mergeMap((socketMessage) => handleUpdatedData(socketMessage, state$.value))
//   );
// }

function MoneyTransactionsHistoryEpic(action$, state$) {
  return action$.pipe(
    ofType(socket.message),
    pluck('payload'),
    filter(({ MessageType, }) => (MessageType === DEPOSIT_REQ) ||  (MessageType === DEPOSIT_SUCCESS) ||  (MessageType === WITHDRAW_REQ) ||  (MessageType === WITHDRAW_SUCCESS) ),
    mergeMap((socketMessage) => handleMoneyTransactionsHistory(socketMessage, state$.value))
  );
}

function GameTransactionsEpic(action$, state$) {
  return action$.pipe(
    ofType(socket.message),
    pluck('payload'),
    filter(({ MessageType, }) => (MessageType === PLAYER_BET_PLACED) ||  (MessageType === PLAYER_BET_WON) ||  (MessageType === PLAYER_BET_LOST) ),
    mergeMap((socketMessage) => handleGameTransactions(socketMessage, state$.value))
  );
}

function PlayerTransactionsEpic(action$, state$) {
  return action$.pipe(
    ofType(socket.message),
    pluck('payload'),
    filter(({ MessageType, }) => (MessageType === PLAYER_CREATED) ||  (MessageType === PLAYER_UPDATED) ),
    mergeMap((socketMessage) => handlePlayerTransactions(socketMessage, state$.value))
  );
}

function PlayerOperationsEpic(action$, state$) {
  return action$.pipe(
    ofType(socket.message),
    pluck('payload'),
    filter(({ MessageType, }) => (MessageType === PLAYER_OFFLINE) ||  (MessageType === PLAYER_ONLINE) || (MessageType === PLAYER_LOCK) ||  (MessageType === PLAYER_UNLOCK) ),
    mergeMap((socketMessage) => handlePlayerOperations(socketMessage, state$.value))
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

// function preloadCardEpic(action$) {
//   return action$.pipe(
//     ofType(video.set),
//     take(1),
//     pluck('payload', 'cdnList', 'videoDelay'),
//     switchMap((delay) => (+delay
//       ? socket$.pipe(
//         filter(({ MessageType, }) => MessageType === CARD),
//         pluck('CardName'),
//         tap(Card.preload)
//       )
//       : socket$.pipe(
//         take(1),
//         tap(() => {
//           Card.preloadAll();
//         })
//       ))),
//     ignoreElements()
//   );
// }

/**
 * This was added specifically for the Suffle state that is different for
 * Andar Bahar compared to the other games
 */
function roundStatusEpic(action$) {
  return action$.pipe(
    ofType(socket.message),
    pluck('payload'),
    filter(({ MessageType, }) => [ SHUFFLE, PLACE_YOUR_BETS, NO_MORE_BETS, ].includes(MessageType)),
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
    socketEpic,
    // updateDataEpic,
    MoneyTransactionsHistoryEpic,
    GameTransactionsEpic,
    PlayerTransactionsEpic,
    PlayerOperationsEpic,
    
    initialDataEpic,
    placeYourBetsEpic,
    gameResultEpic,
    cardMessageEpic,
    cardSqueezedMessageEpic,
    // preloadCardEpic,
    roundStatusEpic,
    cancelLastCardEpic,
    clearAllCardsMessageEpic,
    statisticDataEpic,
    wonBetsEpic,
    initialConfigEpic,
    configUpdateEpic,
    
);