import { ofType, combineEpics, } from 'redux-observable';
import { pluck, filter, mergeMap, } from 'rxjs/operators';
import { actions, } from '../../../../tykhe/bootstrap';
import {
  INITIAL_DATA, 
  GAME_RESULT, 
  CARD, 
  SHUFFLE, 
  CANCEL_LAST_CARD, 
  PLACE_YOUR_BETS, 
  NO_MORE_BETS,
} from '../../../../tykhe/constants/es';

//For Tests
import sendInitialData from './sendInitialData';
import sendInitialBalance from './sendInitialBalance'


const {
  socketActions: { socket, },
  authActions: { auth, },
} = actions;


function initialDataSendEpic(action$) {
  return action$.pipe(
    ofType(auth.success),
    mergeMap(sendInitialData),
  );
}

function initialBalanceSendEpic(action$) {
  return action$.pipe(
    ofType(socket.message),
    pluck('payload'),
    filter(({ MessageType, }) => MessageType === INITIAL_DATA),
    mergeMap((initialDataMessage) => sendInitialBalance(initialDataMessage)),
  );
}

// function gameResultSendEpic(action$, state$) {
//   return action$.pipe(
//     ofType(cardActions.cards.set),
//     pluck('payload'),
//     mergeMap((cardMessage) => sendGameResult(cardMessage, state$.value)),
//   );
// }

// function gameResultEpic(action$, state$) {
//   return action$.pipe(
//     ofType(socket.message),
//     pluck('payload'),
//     filter(({ MessageType, }) => MessageType === GAME_RESULT),
//     mergeMap((socketMessage) => handleGameResult(socketMessage, state$.value)),
//   );
// }

// function cardMessageSendEpic(action$, state$) {
//   return action$.pipe(
//     ofType(cardActions.cards.request),
//     mergeMap(() => handleCardMessageSend(state$.value))

//   )
// }

// function cardMessageEpic(action$, state$) {
//   return action$.pipe(
//     ofType(socket.message),
//     pluck('payload'),
//     filter(({ MessageType, }) => MessageType === CARD),
//     mergeMap((socketMessage) => handleCardMessage(socketMessage, state$.value)),
//   );
// }

// function cancelLastCardMessageEpic(action$, state$) {
//   return action$.pipe(
//     ofType(socket.message),
//     pluck('payload'),
//     filter(({ MessageType, }) => MessageType === CANCEL_LAST_CARD),
//     mergeMap((socketMessage) => handleCancelLastCard(socketMessage, state$.value)),
//   );
// }

/**
 * This was added specifically for the Suffle state that is different for
 * Andar Bahar compared to the other games
 */
// function roundStatusEpic(action$) {
//   return action$.pipe(
//     ofType(socket.message),
//     pluck('payload'),
//     filter(({ MessageType, }) => [ SHUFFLE, PLACE_YOUR_BETS, NO_MORE_BETS, ].includes(MessageType)),
//     mergeMap((socketMessage) => handleRoundStatus(socketMessage)),
//   );
// }

export default combineEpics(
  // initialDataSendEpic,
  // initialBalanceSendEpic,
  // gameResultSendEpic,
  // cardMessageSendEpic,
  // cancelLastCardMessageEpic,
  // roundStatusEpic,
);
