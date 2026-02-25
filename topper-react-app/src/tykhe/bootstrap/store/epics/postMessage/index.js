import { combineEpics, ofType } from "redux-observable";
import { pluck, filter, tap, ignoreElements } from "rxjs/operators";
import { PLACE_YOUR_BETS, NO_MORE_BETS } from "../../../../constants/es";
import { postMessage } from "../../../util/postMessage";
import { logDevelopmentError } from "../../../util/logDevelopmentError";
import { socketActions, gameActions } from "../../actions";
import { EVENTS } from "./constants";
const { socket } = socketActions;
const { game } = gameActions;

const roundNMBEpic = (action$) =>
  action$.pipe(
    ofType(socket.message),
    pluck("payload"),
    filter(({ MessageType }) => MessageType === NO_MORE_BETS),
    tap(() => {
      try {
        postMessage(
          {
            event: EVENTS.NO_MORE_BETS,
          },
          false
        );
      } catch (error) {
        logDevelopmentError(error.message);
      }
    }),
    ignoreElements()
  );

const roundPYBEpic = (action$) =>
  action$.pipe(
    ofType(socket.message),
    pluck("payload"),
    filter(({ MessageType }) => MessageType === PLACE_YOUR_BETS),
    tap(() => {
      try {
        postMessage(
          {
            event: EVENTS.PLACE_YOUR_BETS,
          },
          false
        );
      } catch (error) {
        logDevelopmentError(error.message);
      }
    }),
    ignoreElements()
  );

const gameStartEpic = (action$) =>
  action$.pipe(
    ofType(game.start),
    tap(() => {
      try {
        postMessage(
          {
            event: EVENTS.GAME_START,
          },
          false
        );
      } catch (error) {
        logDevelopmentError(error.message);
      }
    }),
    ignoreElements()
  );

export default combineEpics(roundNMBEpic, roundPYBEpic, gameStartEpic);
