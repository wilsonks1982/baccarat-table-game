import {
  catchError,
  delayWhen,
  first,
  flatMap,
  map,
  pluck,
  switchMap,
  takeUntil,
  distinctUntilChanged,
} from "rxjs/operators";
import { combineEpics, ofType } from "redux-observable";
import { webSocket } from "rxjs/webSocket";
import { concat, EMPTY, interval, of, Subject, timer } from "rxjs";
import { contains, is, equals, isNil } from "ramda";
import {
  DISCONNECTED,
  NO_MORE_BETS,
  INITIAL_DATA,
  PLACE_BET_INTENT_POOL,
} from "../../../../constants/es";
import config from "../../../config";
import socketActions from "../../actions/socket";
import errorActions from "../../actions/error";
import roundActions from "../../actions/round";
import tipsActions from "../../actions/tips";
import { videoDelaySelector } from "../../selectors/video";
import handleErrors from "./handleErrors";
import handleRoundStatus, {
  TIP_OUT_OF_LIMITS,
  TIP_PLACED,
} from "./handleRoundStatus";
import { pluckSocketParams } from "./utils";
import { socketSubject } from "../../../streams";
import dialogActions from "../../actions/dialog";
import { RECONNECTING_SOCKET_DIALOG } from "../../constants/dialog";
const { socket } = socketActions;
const { round } = roundActions;
const { tips } = tipsActions;
const { dialog } = dialogActions;
const openEvents = new Subject();
const closeEvents = new Subject();
const errorEvents = new Subject();
const SOCKET_PING_INTERVAL = 30000;
/**
 * Used to prevent unneeded store updates
 * Current usecase: PlaceBetIntentPool is received from the server every second
 * even if the data is exactly the same
 *
 * Using `distinctUntilChanged` without the compareFn would not work
 * because the server also sends a timestamp `RoundTripStartTime`
 * @param {*} previous
 * @param {*} current
 * @returns true if there are no changes
 */

function socketMessageComparer(previous, current) {
  // We check for `PoolData` and `MessageType` only on current message
  // If previous message does not have `PoolData` and/or has a different `MessageType`
  // The update should go through
  if (
    (current === null || current === void 0 ? void 0 : current.MessageType) ===
      PLACE_BET_INTENT_POOL &&
    !isNil(current === null || current === void 0 ? void 0 : current.PoolData)
  ) {
    return equals(
      previous === null || previous === void 0 ? void 0 : previous.PoolData,
      current.PoolData
    );
  }

  return false;
}

const updateStore = ({
  // newline
  socketMessage,
  state,
}) =>
  handleErrors(socketMessage, state) ||
  handleRoundStatus(socketMessage, state) ||
  EMPTY;

const socketEpic = (action$, state$) =>
  action$.pipe(
    ofType(socket.request),
    switchMap(() => {
      const { url, params } = pluckSocketParams(state$.value);
      const ws = webSocket({
        url,
        openObserver: openEvents,
        closeObserver: closeEvents,
        errorObserver: errorEvents,
      });
      ws.subscribe({
        next: (v) => {
          console.log(`%c Oh my heavens! `, 'background: #222; color: #bada55');
          const current = new Date()
          console.log(current.toLocaleString())
          socketSubject.next(v)
        },
      });


      let errorSub = null;
      let closeSub = null;
      openEvents.subscribe(() => ws.next(params));
      closeSub = closeEvents.subscribe(() => {
        closeSub && closeSub.unsubscribe();
        errorSub && errorSub.unsubscribe();
      });
      errorSub = errorEvents.subscribe(() => {
        closeSub && closeSub.unsubscribe();
        errorSub && errorSub.unsubscribe();
      });

      
      action$
        .pipe(
          ofType(socket.send, socket.success),
          switchMap(() =>
            interval(SOCKET_PING_INTERVAL).pipe(
              takeUntil(
                action$.pipe(
                  ofType(socket.request, socket.failure, socket.close)
                )
              )
            )
          )
        )
        .subscribe({
          next: () => ws.next && ws.next("PingMessage"),
        });
      action$
        .pipe(
          ofType(tips.send),
          pluck("payload"),
          takeUntil(
            action$.pipe(ofType(socket.request, socket.failure, socket.close))
          )
        )
        .subscribe({
          next: (data) => ws.next(data),
        });
      action$.pipe(ofType(socket.send), pluck("payload")).subscribe({
        next: (data) => ws.next(data),
      });
      action$
        .pipe(
          ofType(socket.close),
          takeUntil(
            action$.pipe(ofType(socket.request, socket.failure, socket.close))
          )
        )
        .subscribe({
          next: () => ws.complete(),
        });
      const videoDelay = videoDelaySelector(state$.value);


      return ws.pipe(
        // delayWhen(({ MessageType }) =>
        //   contains(MessageType, [
        //     // newline
        //     TIP_PLACED,
        //     TIP_OUT_OF_LIMITS, // INITIAL_DATA should not be delayed
        //     INITIAL_DATA, // NO_MORE_BETS state is handled as soon as the client receives it
        //     NO_MORE_BETS,
        //     ...(config.promptStates || []),
        //   ])
        //     ? of(undefined)
        //     : timer(+videoDelay * 1000)
        // ),
        distinctUntilChanged(socketMessageComparer),
        flatMap((socketMessage) =>
          concat(
            // newline
            updateStore({
              socketMessage,
              state: state$.value,
            }),
            of(socket.message(socketMessage))
          )
        ),
        takeUntil(
          action$.pipe(ofType(socket.request, socket.failure, socket.close))
        ),
        catchError((error) => {
          if (window.apm && is(Function, window.apm.captureError)) {
            window.apm.captureError(error);
          }

          return of(
            socket.failure({
              error: {
                message: error.message,
              },
            })
          );
        })
      );
    }),
    catchError(() =>
      of(
        errorActions.error.set({
          code: 1,
          message: "Game load failure",
          title: "errors.game_load_failure_title",
          description: "errors.game_load_failure_desc",
          actionLabel: "general.go_back",
        })
      )
    )
  );

const socketErrorEpic = (action$) =>
  action$.pipe(
    ofType(socket.success),
    switchMap(() => errorEvents.asObservable()),
    map(() =>
      round.set({
        roundStatus: DISCONNECTED,
      })
    )
  );

const socketDisconnectionDialogEpic = (action$) =>
  action$.pipe(
    ofType(socket.failure),
    map(() =>
      dialog.add({
        name: RECONNECTING_SOCKET_DIALOG,
      })
    )
  );

const socketReconnectedEpic = (action$) =>
  action$.pipe(
    ofType(socket.failure),
    switchMap(() => action$.pipe(ofType(socket.success), first())),
    map(dialog.remove)
  );

const socketReconnectEpic = (action$) =>
  action$.pipe(
    ofType(socket.failure),
    switchMap(() =>
      timer(5000).pipe(takeUntil(action$.pipe(ofType(socket.request), first())))
    ),
    map(socket.request)
  );

export default combineEpics(
  socketEpic,
  socketErrorEpic,
  socketDisconnectionDialogEpic,
  socketReconnectEpic,
  socketReconnectedEpic
);
